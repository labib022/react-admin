import React from 'react';
import { Link } from 'react-router-dom';

const InvoiceDetails: React.FC = () => {
  const invoiceItems = [
    { description: 'Web Design', hours: 40, rate: 50, amount: 2000 },
    { description: 'Development', hours: 80, rate: 75, amount: 6000 },
    { description: 'Testing & QA', hours: 20, rate: 40, amount: 800 },
    { description: 'Deployment', hours: 10, rate: 60, amount: 600 },
  ];

  const subtotal = invoiceItems.reduce((sum, item) => sum + item.amount, 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <>
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-body">
              {/* Header */}
              <div className="row">
                <div className="col-sm-6">
                  <img src="/images/logo-dark.svg" alt="logo" height="40" />
                  <h5 className="mt-3">Adminto Technologies</h5>
                  <p className="text-muted mb-0">
                    123 Business Avenue<br />
                    New York, NY 10001<br />
                    United States<br />
                    Phone: +1 234 567 890
                  </p>
                </div>
                <div className="col-sm-6 text-sm-end mt-3 mt-sm-0">
                  <h3 className="text-primary mb-1">INVOICE</h3>
                  <h4 className="mb-2">#INV-001</h4>
                  <p className="text-muted mb-0">
                    Date: December 01, 2024<br />
                    Due Date: December 15, 2024
                  </p>
                </div>
              </div>

              <hr className="my-4" />

              {/* Bill To */}
              <div className="row">
                <div className="col-sm-6">
                  <h5>Bill To:</h5>
                  <p className="text-muted mb-0">
                    <strong>John Smith</strong><br />
                    john@example.com<br />
                    456 Client Street<br />
                    Los Angeles, CA 90001<br />
                    United States
                  </p>
                </div>
                <div className="col-sm-6 text-sm-end mt-3 mt-sm-0">
                  <h5>Payment Info:</h5>
                  <p className="text-muted mb-0">
                    Bank: First National Bank<br />
                    Account: 1234567890<br />
                    Routing: 987654321
                  </p>
                </div>
              </div>

              {/* Invoice Items */}
              <div className="table-responsive mt-4">
                <table className="table table-bordered mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>#</th>
                      <th>Description</th>
                      <th className="text-end">Hours</th>
                      <th className="text-end">Rate</th>
                      <th className="text-end">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoiceItems.map((item, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{item.description}</td>
                        <td className="text-end">{item.hours}</td>
                        <td className="text-end">${item.rate.toFixed(2)}</td>
                        <td className="text-end">${item.amount.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan={4} className="text-end"><strong>Subtotal</strong></td>
                      <td className="text-end">${subtotal.toFixed(2)}</td>
                    </tr>
                    <tr>
                      <td colSpan={4} className="text-end"><strong>Tax (10%)</strong></td>
                      <td className="text-end">${tax.toFixed(2)}</td>
                    </tr>
                    <tr>
                      <td colSpan={4} className="text-end"><strong>Total</strong></td>
                      <td className="text-end"><strong>${total.toFixed(2)}</strong></td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Notes */}
              <div className="mt-4">
                <h5>Notes:</h5>
                <p className="text-muted">
                  Thank you for your business. Payment is due within 14 days of the invoice date.
                  Please make checks payable to Adminto Technologies or use the bank details above for wire transfer.
                </p>
              </div>

              {/* Signature */}
              <div className="row mt-4">
                <div className="col-sm-6">
                  <div className="mt-3">
                    <img src="/images/signature.svg" alt="signature" height="60" />
                    <p className="mb-0 mt-2 border-top pt-2" style={{ maxWidth: '200px' }}>
                      Authorized Signature
                    </p>
                  </div>
                </div>
                <div className="col-sm-6 text-sm-end">
                  <div className="mt-3">
                    <img src="/images/qr-code.svg" alt="QR Code" height="80" />
                    <p className="text-muted mb-0">Scan to pay</p>
                  </div>
                </div>
              </div>

              <hr className="my-4" />

              {/* Action Buttons */}
              <div className="d-flex gap-2">
                <button className="btn btn-primary" onClick={() => window.print()}>
                  <i className="ri-printer-line me-1"></i> Print
                </button>
                <button className="btn btn-success">
                  <i className="ri-download-line me-1"></i> Download PDF
                </button>
                <button className="btn btn-info">
                  <i className="ri-mail-send-line me-1"></i> Send Invoice
                </button>
                <Link to="/apps/invoices" className="btn btn-secondary">
                  <i className="ri-arrow-left-line me-1"></i> Back to List
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default InvoiceDetails;
