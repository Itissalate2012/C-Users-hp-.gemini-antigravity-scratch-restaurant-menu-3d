import { FIREBASE_CONFIG } from '../config/firebase.js';

const LOCAL_KEY = 'atelier3d_orders_fallback';

function isFirebaseEnabled() {
  return Boolean(FIREBASE_CONFIG.projectId && FIREBASE_CONFIG.apiKey);
}

function isLocalServer() {
  const h = window.location.hostname;
  return h === 'localhost' || h === '127.0.0.1' || h.startsWith('192.168.') || h.endsWith('.lhr.life');
}

function firestoreBaseUrl() {
  return `https://firestore.googleapis.com/v1/projects/${FIREBASE_CONFIG.projectId}/databases/(default)/documents/orders`;
}

function toFirestoreFields(order) {
  return {
    fields: {
      id: { stringValue: String(order.id) },
      table: { stringValue: String(order.table) },
      customerName: { stringValue: String(order.customerName || '') },
      sessionId: { stringValue: String(order.sessionId || '') },
      itemsJson: { stringValue: JSON.stringify(order.items || []) },
      total: { doubleValue: Number(order.total || 0) },
      notes: { stringValue: String(order.notes || '') },
      status: { stringValue: String(order.status || 'nouvelle') },
      createdAt: { integerValue: String(order.createdAt || Date.now()) }
    }
  };
}

function fromFirestoreDoc(doc) {
  const f = doc.fields || {};
  return {
    id: f.id?.stringValue || doc.name.split('/').pop(),
    table: f.table?.stringValue || 'Comptoir',
    customerName: f.customerName?.stringValue || '',
    sessionId: f.sessionId?.stringValue || '',
    items: JSON.parse(f.itemsJson?.stringValue || '[]'),
    total: Number(f.total?.doubleValue ?? f.total?.integerValue ?? 0),
    notes: f.notes?.stringValue || '',
    status: f.status?.stringValue || 'nouvelle',
    createdAt: Number(f.createdAt?.integerValue || Date.now())
  };
}

function loadLocalOrders() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveLocalOrders(orders) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(orders));
}

export async function createOrder(payload) {
  if (isFirebaseEnabled()) {
    const order = {
      id: `CMD-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      table: payload.table || 'Comptoir',
      customerName: payload.customerName || '',
      sessionId: payload.sessionId || '',
      items: payload.items || [],
      total: Number(payload.total || 0),
      notes: payload.notes || '',
      status: 'nouvelle',
      createdAt: Date.now()
    };
    const res = await fetch(`${firestoreBaseUrl()}/${order.id}?key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(toFirestoreFields(order))
    });
    if (!res.ok) throw new Error('Erreur Firestore lors de l’envoi');
    return order;
  }

  if (isLocalServer()) {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Erreur serveur');
    return data.order;
  }

  // Fallback localStorage (mode démo statique)
  const order = {
    id: `CMD-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    table: payload.table || 'Comptoir',
    customerName: payload.customerName || '',
    sessionId: payload.sessionId || '',
    items: payload.items || [],
    total: Number(payload.total || 0),
    notes: payload.notes || '',
    status: 'nouvelle',
    createdAt: Date.now()
  };
  const all = loadLocalOrders();
  all.unshift(order);
  saveLocalOrders(all);
  return order;
}

export async function fetchOrders({ table, sessionId } = {}) {
  let orders = [];

  if (isFirebaseEnabled()) {
    const res = await fetch(`${firestoreBaseUrl()}?pageSize=100&key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`);
    if (!res.ok) return [];
    const data = await res.json();
    orders = (data.documents || []).map(fromFirestoreDoc).sort((a, b) => b.createdAt - a.createdAt);
  } else if (isLocalServer()) {
    const params = new URLSearchParams();
    if (table) params.set('table', table);
    else if (sessionId) params.set('sessionId', sessionId);
    const res = await fetch(`/api/orders?${params.toString()}`);
    if (!res.ok) return [];
    const data = await res.json();
    return data.orders || [];
  } else {
    orders = loadLocalOrders();
  }

  orders = orders.filter((o) => o.status !== 'payee');
  if (table) {
    return orders.filter((o) => String(o.table || '').toLowerCase() === String(table).trim().toLowerCase());
  }
  if (sessionId) {
    return orders.filter((o) => o.sessionId === sessionId);
  }
  return orders;
}

export async function updateOrderStatus(orderId, status) {
  if (isFirebaseEnabled()) {
    const url = `${firestoreBaseUrl()}/${encodeURIComponent(orderId)}?updateMask.fieldPaths=status&key=${encodeURIComponent(FIREBASE_CONFIG.apiKey)}`;
    await fetch(url, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fields: { status: { stringValue: status } } })
    });
    return;
  }

  if (isLocalServer()) {
    await fetch(`/api/orders/${encodeURIComponent(orderId)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    return;
  }

  const all = loadLocalOrders();
  const target = all.find((o) => o.id === orderId);
  if (target) target.status = status;
  saveLocalOrders(all);
}

export async function settleTable(tableName) {
  if (isFirebaseEnabled()) {
    const orders = await fetchOrders({ table: tableName });
    await Promise.all(orders.map((o) => updateOrderStatus(o.id, 'payee')));
    return;
  }

  if (isLocalServer()) {
    await fetch('/api/tables/settle', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ table: tableName })
    });
    return;
  }

  const all = loadLocalOrders();
  for (const o of all) {
    if (String(o.table || '').toLowerCase() === String(tableName).trim().toLowerCase()) {
      o.status = 'payee';
    }
  }
  saveLocalOrders(all);
}
