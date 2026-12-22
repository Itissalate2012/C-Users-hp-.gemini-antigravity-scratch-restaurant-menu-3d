import { renderBarcodeSVG } from './codes.js';

let styleInjected = false;

function ensureReceiptStyles() {
  if (styleInjected) return;
  styleInjected = true;
  const style = document.createElement('style');
  style.textContent = `
    .receipt-modal {
      position: fixed;
      inset: 0;
      z-index: 90;
      display: grid;
      place-items: center;
      padding: 16px;
      background: rgba(8, 7, 6, 0.82);
      backdrop-filter: blur(8px);
    }
    .receipt-modal.hidden { display: none !important; }
    .receipt-wrapper {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      max-height: 94vh;
      overflow-y: auto;
    }
    .receipt-paper {
      width: min(360px, 92vw);
      background: #ffffff;
      color: #141414;
      padding: 24px 20px;
      border-radius: 8px;
      font-family: 'Courier New', Courier, monospace;
      font-size: 13px;
      line-height: 1.45;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
    }
    .receipt-center { text-align: center; }
    .receipt-title {
      font-size: 18px;
      font-weight: 800;
      letter-spacing: 0.06em;
    }
    .receipt-divider {
      border-top: 1px dashed #999;
      margin: 10px 0;
    }
    .receipt-row {
      display: flex;
      justify-content: space-between;
      gap: 8px;
    }
    .receipt-items {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .receipt-total {
      font-size: 16px;
      font-weight: 800;
      margin-top: 4px;
    }
    .receipt-barcode {
      margin-top: 12px;
      text-align: center;
    }
    .receipt-barcode svg {
      width: 100%;
      max-width: 240px;
      height: auto;
    }
    .receipt-actions {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      justify-content: center;
    }
    .receipt-btn {
      border: none;
      border-radius: 999px;
      padding: 10px 18px;
      font-weight: 700;
      font-size: 13px;
      cursor: pointer;
      font-family: inherit;
    }
    .receipt-btn-print {
      background: #d4af37;
      color: #12100d;
    }
    .receipt-btn-close {
      background: #2b2722;
      color: #f5efe6;
      border: 1px solid rgba(255,255,255,0.2);
    }
    .receipt-pay-select {
      font-family: inherit;
      font-size: 12px;
      padding: 2px 6px;
      border: 1px solid #ccc;
      border-radius: 4px;
      background: #f9f9f9;
    }
    @media print {
      body > *:not(#receipt-modal-root) { display: none !important; }
      #receipt-modal-root {
        position: static !important;
        background: #ffffff !important;
        padding: 0 !important;
      }
      .receipt-actions { display: none !important; }
      .receipt-paper {
        box-shadow: none !important;
        width: 80mm !important;
        padding: 4mm !important;
      }
    }
  `;
  document.head.appendChild(style);
}

export function buildConsolidatedTableOrder(tableName, tableOrders) {
  const mergedItems = new Map();
  let grandTotal = 0;

  for (const order of tableOrders) {
    grandTotal += Number(order.total || 0);
    for (const item of order.items || []) {
      const key = `${item.id || item.name}-${item.price}`;
      const existing = mergedItems.get(key);
      if (existing) {
        existing.qty += Number(item.qty || 1);
      } else {
        mergedItems.set(key, {
          id: item.id,
          name: item.name,
          price: Number(item.price || 0),
          qty: Number(item.qty || 1)
        });
      }
    }
  }

  return {
    id: `ADD-T${String(tableName).toUpperCase()}`,
    table: tableName,
    customerName: `${tableOrders.length} commande(s) cumulée(s)`,
    items: Array.from(mergedItems.values()),
    total: grandTotal,
    createdAt: Date.now()
  };
}

export function openReceiptModal(order) {
  ensureReceiptStyles();

  let modal = document.getElementById('receipt-modal-root');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'receipt-modal-root';
    modal.className = 'receipt-modal hidden';
    document.body.appendChild(modal);
  }

  const totalTTC = Number(order.total || 0);
  const totalHT = totalTTC / 1.1;
  const tva = totalTTC - totalHT;
  const dateStr = new Date(order.createdAt || Date.now()).toLocaleString('fr-FR', {
    dateStyle: 'short',
    timeStyle: 'short'
  });
  const barcodeSvg = renderBarcodeSVG(order.id, { height: 44, barWidth: 2, showText: true });

  modal.innerHTML = `
    <div class="receipt-wrapper">
      <div class="receipt-paper">
        <div class="receipt-center">
          <div class="receipt-title">L'ATELIER 3D</div>
          <div>Bistronomie Interactive</div>
          <div>14 Rue de la Gastronomie, Paris</div>
          <div>SIRET : 842 190 431 00018</div>
        </div>

        <div class="receipt-divider"></div>

        <div class="receipt-row"><span>Ticket :</span><strong>${order.id}</strong></div>
        <div class="receipt-row"><span>Date :</span><span>${dateStr}</span></div>
        <div class="receipt-row"><span>Table :</span><strong>${order.table}</strong></div>
        ${order.customerName ? `<div class="receipt-row"><span>Client :</span><span>${order.customerName}</span></div>` : ''}

        <div class="receipt-divider"></div>

        <div class="receipt-items">
          ${order.items
            .map((item) => {
              const lineTotal = (Number(item.price || 0) * Number(item.qty || 1)).toFixed(2);
              return `<div class="receipt-row"><span>${item.qty}x ${item.name}</span><span>${lineTotal} DH</span></div>`;
            })
            .join('')}
        </div>

        <div class="receipt-divider"></div>

        <div class="receipt-row"><span>Sous-total HT</span><span>${totalHT.toFixed(2)} DH</span></div>
        <div class="receipt-row"><span>TVA (10%)</span><span>${tva.toFixed(2)} DH</span></div>
        <div class="receipt-row receipt-total"><span>TOTAL TTC</span><span>${totalTTC.toFixed(2)} DH</span></div>

        <div class="receipt-divider"></div>

        <div class="receipt-row" style="align-items:center">
          <span>Règlement :</span>
          <select class="receipt-pay-select" aria-label="Mode de paiement">
            <option value="CB">Carte Bancaire</option>
            <option value="ESP">Espèces</option>
            <option value="APPLE">Apple Pay</option>
          </select>
        </div>

        <div class="receipt-barcode">${barcodeSvg}</div>
        <div class="receipt-center" style="margin-top:8px;font-size:11px;">
          Merci de votre visite !
        </div>
      </div>

      <div class="receipt-actions">
        <button id="receipt-print-btn" class="receipt-btn receipt-btn-print" type="button">
          🖨️ Imprimer le ticket
        </button>
        <button id="receipt-close-btn" class="receipt-btn receipt-btn-close" type="button">
          Fermer
        </button>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');

  modal.querySelector('#receipt-print-btn').addEventListener('click', () => window.print());
  modal.querySelector('#receipt-close-btn').addEventListener('click', () => {
    modal.classList.add('hidden');
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
  });
}
