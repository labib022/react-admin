import React, { useState } from 'react';
import { Link } from 'react-router-dom';

interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

const InvoiceCreate: React.FC = () => {
  const [items, setItems] = useState<InvoiceItem[]>([
    { description: '', quantity: 1, unitPrice: 0 },
  ]);

  const addItem = () => {
    setItems([...items, { description: '', quantity: 1, unitPrice: 0 }]);
  };

  const removeItem = (index: number) => {
    if (items.length > 1) {
      setItems(items.filter((_, i) => i !== index));
    }
  };

  const updateItem = (index: number, field: keyof InvoiceItem, value: string | number) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    setItems(newItems);
  };

  const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <>
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title mb-0">Create Invoice</h4>
            </div>
            <div className="card-body">
              <form>
                <div className="row">
                  <div className="col-lg-6">
                    <h5 className="mb-3">From</h5>
                    <div className="mb-3">
                      <label className="form-label">Company Name</label>
                      <input type="text" className="form-control" defaultValue="Adminto Technologies" />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Address</label>
                      <textarea className="form-control" rows={3} defaultValue="123 Business Avenue, New York, NY 10001"></textarea>
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Email</label>
                      <input type="email" className="form-control" defaultValue="billing@adminto.com" />
                    </div>
                  </div>

                  <div className="col-lg-6">
                    <h5 className="mb-3">Bill To</h5>
                    <div className="mb-3">
                      <label className="form-label">Customer Name</label>
                      <input type="text" className="form-control" placeholder="Enter customer name" />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Address</label>
                      <textarea className="form-control" rows={3} placeholder="Enter customer address"></textarea>
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Email</label>
                      <input type="email" className="form-control" placeholder="Enter customer email" />
                    </div>
                  </div>
                </div>

                <div className="row mb-4">
                  <div className="col-md-4">
                    <label className="form-label">Invoice Number</label>
                    <input type="text" className="form-control" defaultValue="INV-001" />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Invoice Date</label>
                    <input type="date" className="form-control" />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Due Date</label>
                    <input type="date" className="form-control" />
                  </div>
                </div>

                <h5 className="mb-3">Invoice Items</h5>
                <div className="table-responsive">
                  <table className="table table-bordered">
                    <thead className="table-light">
                      <tr>
                        <th style={{ width: '50%' }}>Description</th>
                        <th>Quantity</th>
                        <th>Unit Price</th>
                        <th>Amount</th>
                        <th style={{ width: '50px' }}></th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((item, index) => (
                        <tr key={index}>
                          <td>
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Item description"
                              value={item.description}
                              onChange={(e) => updateItem(index, 'description', e.target.value)}
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              className="form-control"
                              min="1"
                              value={item.quantity}
                              onChange={(e) => updateItem(index, 'quantity', parseInt(e.target.value) || 0)}
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              className="form-control"
                              min="0"
                              step="0.01"
                              value={item.unitPrice}
                              onChange={(e) => updateItem(index, 'unitPrice', parseFloat(e.target.value) || 0)}
                            />
                          </td>
                          <td className="text-end align-middle">
                            ${(item.quantity * item.unitPrice).toFixed(2)}
                          </td>
                          <td className="text-center align-middle">
                            <button
                              type="button"
                              className="btn btn-sm btn-soft-danger"
                              onClick={() => removeItem(index)}
                            >
                              <i className="ri-delete-bin-line"></i>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <button type="button" className="btn btn-soft-primary mb-4" onClick={addItem}>
                  <i className="ri-add-line me-1"></i> Add Item
                </button>

                <div className="row">
                  <div className="col-lg-4 offset-lg-8">
                    <table className="table table-sm mb-0">
                      <tbody>
                        <tr>
                          <td><strong>Subtotal:</strong></td>
                          <td className="text-end">${subtotal.toFixed(2)}</td>
                        </tr>
                        <tr>
                          <td><strong>Tax (10%):</strong></td>
                          <td className="text-end">${tax.toFixed(2)}</td>
                        </tr>
                        <tr className="border-top">
                          <td><strong>Total:</strong></td>
                          <td className="text-end"><strong>${total.toFixed(2)}</strong></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Notes</label>
                  <textarea className="form-control" rows={3} placeholder="Add any notes or payment terms..."></textarea>
                </div>

                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary">
                    <i className="ri-save-line me-1"></i> Create Invoice
                  </button>
                  <button type="button" className="btn btn-secondary">
                    <i className="ri-draft-line me-1"></i> Save as Draft
                  </button>
                  <Link to="/apps/invoices" className="btn btn-light">
                    Cancel
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default InvoiceCreate;
