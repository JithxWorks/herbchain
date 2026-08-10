import React from 'react';
import { ReceiverSidebar } from '../../components/layout/ReceiverSidebar';
import { useOrderStore } from '../../stores/orderStore';
import { ShoppingBag, ShieldCheck, Download, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import jsPDF from 'jspdf';

export const ReceiverOrders: React.FC = () => {
  const { orders } = useOrderStore();

  const handleDownloadInvoice = (order: any) => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text('HerbChain Official Order Receipt', 14, 20);
    doc.setFontSize(12);
    doc.text(`Order ID: ${order.orderId}`, 14, 30);
    doc.text(`Date: ${order.date}`, 14, 38);
    doc.text(`Status: ${order.status}`, 14, 46);
    doc.text(`Total Amount: $${order.totalPrice}`, 14, 54);

    doc.setFontSize(14);
    doc.text('Items Purchased:', 14, 68);
    let y = 78;
    order.items.forEach((item: any, idx: number) => {
      doc.setFontSize(11);
      doc.text(`${idx + 1}. ${item.productName} (Qty: ${item.quantity}) - Batch: ${item.batchId}`, 14, y);
      y += 10;
    });

    doc.setFontSize(10);
    doc.text('Cryptographic Verification Hash: 0x9a8f7b...3c12', 14, y + 15);
    doc.text('Thank you for choosing verified evidence-backed botanicals.', 14, y + 25);

    doc.save(`HerbChain_Invoice_${order.orderId}.pdf`);
  };

  return (
    <div className="min-h-screen bg-[#fef9f2] text-[#1d1c18] flex flex-col md:flex-row font-body-sm">
      <ReceiverSidebar />

      <main className="flex-1 p-4 sm:p-6 md:p-8 space-y-6 min-w-0 w-full overflow-x-hidden">
        <div className="border-b border-[#e6e2db] pb-4">
          <h1 className="font-display-lg font-bold text-2xl text-[#002d1c]">Your Orders</h1>
          <p className="text-xs text-[#414944]">View purchase history, download invoices, and inspect batch digital passports</p>
        </div>

        <div className="space-y-4">
          {orders.map((o) => (
            <div key={o.orderId} className="bg-[#ffffff] p-6 rounded-3xl border border-[#e6e2db] shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#e6e2db] pb-3">
                <div>
                  <span className="font-data-mono font-bold text-xs text-[#002d1c]">{o.orderId}</span>
                  <span className="text-xs text-[#717973] block">{o.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#c0edd3] text-[#002114] text-xs font-bold font-data-mono">
                    {o.status}
                  </span>
                  <button
                    onClick={() => handleDownloadInvoice(o)}
                    className="px-3 py-1 rounded-xl bg-[#f2ede6] hover:bg-[#e6e2db] text-[#002d1c] text-xs font-bold flex items-center gap-1 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Invoice PDF</span>
                  </button>
                </div>
              </div>

              {o.items.map((item, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-2 border-b border-[#f2ede6] last:border-0">
                  <div className="flex items-center gap-3">
                    <img src={item.image} alt={item.productName} className="w-12 h-12 rounded-xl object-cover bg-[#e6e2db]" />
                    <div>
                      <h4 className="font-display-lg font-bold text-sm text-[#1d1c18]">{item.productName}</h4>
                      <p className="text-xs font-data-mono text-[#717973]">Batch ID: {item.batchId} • Qty: {item.quantity}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      to="/receiver/deliveries"
                      className="px-3 py-2 rounded-xl bg-[#f2ede6] hover:bg-[#e6e2db] text-[#002d1c] text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <Truck className="w-3.5 h-3.5 text-[#002d1c]" />
                      <span>Live Delivery Status</span>
                    </Link>

                    <Link
                      to={`/verify/${item.batchId}`}
                      className="px-4 py-2 rounded-xl bg-[#002d1c] text-[#fef9f2] text-xs font-bold flex items-center gap-1.5 hover:bg-[#1a4331] transition-colors shrink-0"
                    >
                      <ShieldCheck className="w-4 h-4 text-[#c0edd3]" />
                      <span>Trace Passport</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

