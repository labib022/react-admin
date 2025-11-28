import React from 'react';
import { Link } from 'react-router-dom';

interface Invoice {
  id: string;
  invoiceNumber: string;
  customer: string;
  email: string;
  date: string;
  dueDate: string;
  amount: string;
  status: 'Paid' | 'Pending' | 'Overdue' | 'Draft';
}

const Invoices: React.FC = () => {
  const invoices: Invoice[] = [
    { id: '1', invoiceNumber: 'INV-001', customer: 'John Smith', email: 'john@example.com', date: '01 Dec 2024', dueDate: '15 Dec 2024', amount: '$1,250.00', status: 'Paid' },
    { id: '2', invoiceNumber: 'INV-002', customer: 'Emma Wilson', email: 'emma@example.com', date: '02 Dec 2024', dueDate: '16 Dec 2024', amount: '$3,500.00', status: 'Pending' },
    { id: '3', invoiceNumber: 'INV-003', customer: 'Michael Brown', email: 'michael@example.com', date: '03 Dec 2024', dueDate: '17 Dec 2024', amount: '$890.00', status: 'Overdue' },
    { id: '4', invoiceNumber: 'INV-004', customer: 'Sarah Davis', email: 'sarah@example.com', date: '04 Dec 2024', dueDate: '18 Dec 2024', amount: '$2,100.00', status: 'Draft' },
    { id: '5', invoiceNumber: 'INV-005', customer: 'James Johnson', email: 'james@example.com', date: '05 Dec 2024', dueDate: '19 Dec 2024', amount: '$4,750.00', status: 'Paid' },
    { id: '6', invoiceNumber: 'INV-006', customer: 'Lisa Anderson', email: 'lisa@example.com', date: '06 Dec 2024', dueDate: '20 Dec 2024', amount: '$1,890.00', status: 'Pending' },
    { id: '7', invoiceNumber: 'INV-007', customer: 'David Martinez', email: 'david@example.com', date: '07 Dec 2024', dueDate: '21 Dec 2024', amount: '$3,200.00', status: 'Paid' },
    { id: '8', invoiceNumber: 'INV-008', customer: 'Jennifer Taylor', email: 'jennifer@example.com', date: '08 Dec 2024', dueDate: '22 Dec 2024', amount: '$5,100.00', status: 'Overdue' },
  ];

  const statusColors = {
    Paid: 'success',
    Pending: 'warning',
    Overdue: 'danger',
    Draft: 'secondary',
  };

  return (
    <>
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h4 className="header-title mb-0">Invoices</h4>
              <Link to="/apps/invoice-create" className="btn btn-primary">
                <i className="ri-add-line me-1"></i> Create Invoice
              </Link>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover table-centered mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>
                        <div className="form-check">
                          <input type="checkbox" className="form-check-input" id="selectAll" />
                        </div>
                      </th>
                      <th>Invoice #</th>
                      <th>Customer</th>
                      <th>Date</th>
                      <th>Due Date</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoices.map((invoice) => (
                      <tr key={invoice.id}>
                        <td>
                          <div className="form-check">
                            <input type="checkbox" className="form-check-input" />
                          </div>
                        </td>
                        <td>
                          <Link to="/apps/invoice-details" className="fw-medium">
                            {invoice.invoiceNumber}
                          </Link>
                        </td>
                        <td>
                          <div>
                            <h6 className="mb-0">{invoice.customer}</h6>
                            <small className="text-muted">{invoice.email}</small>
                          </div>
                        </td>
                        <td>{invoice.date}</td>
                        <td>{invoice.dueDate}</td>
                        <td className="fw-semibold">{invoice.amount}</td>
                        <td>
                          <span className={`badge bg-${statusColors[invoice.status]}-subtle text-${statusColors[invoice.status]}`}>
                            {invoice.status}
                          </span>
                        </td>
                        <td>
                          <div className="d-flex gap-1">
                            <Link to="/apps/invoice-details" className="btn btn-sm btn-soft-primary">
                              <i className="ri-eye-line"></i>
                            </Link>
                            <button className="btn btn-sm btn-soft-info">
                              <i className="ri-download-line"></i>
                            </button>
                            <button className="btn btn-sm btn-soft-success">
                              <i className="ri-mail-send-line"></i>
                            </button>
                            <button className="btn btn-sm btn-soft-danger">
                              <i className="ri-delete-bin-line"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="card-footer">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  Showing 1 to 8 of 25 entries
                </div>
                <nav>
                  <ul className="pagination pagination-sm mb-0">
                    <li className="page-item disabled">
                      <a className="page-link" href="#">Previous</a>
                    </li>
                    <li className="page-item active"><a className="page-link" href="#">1</a></li>
                    <li className="page-item"><a className="page-link" href="#">2</a></li>
                    <li className="page-item"><a className="page-link" href="#">3</a></li>
                    <li className="page-item">
                      <a className="page-link" href="#">Next</a>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Invoices;
