import React, { useState } from 'react';
import {
  DollarSign, TrendingUp, Clock, FileText, Download,
  CheckCircle2, Send, Calendar, User
} from 'lucide-react';
import Card from '../components/shared/Card';
import Badge from '../components/shared/Badge';
import {
  mockTimeEntries,
  mockBillingRates,
  mockInvoices,
  getTotalHours,
  getTotalBillable,
  formatDuration,
  type TimeEntry,
  type Invoice
} from '../data/timeTrackingMockData';

const Billing: React.FC = () => {
  const [entries] = useState<TimeEntry[]>(mockTimeEntries);
  const [invoices] = useState<Invoice[]>(mockInvoices);
  const [selectedPeriod, setSelectedPeriod] = useState<'month' | 'quarter' | 'year'>('month');

  // Filter entries for billing
  const billableEntries = entries.filter(e => e.isBillable && !e.invoiceId);
  const approvedBillableEntries = billableEntries.filter(e => e.isApproved);

  // Calculate statistics
  const totalBillable = getTotalBillable(billableEntries);
  const approvedBillable = getTotalBillable(approvedBillableEntries);
  const billableHours = getTotalHours(billableEntries);
  const readyToInvoice = approvedBillableEntries.length;

  // Invoice statistics
  const paidInvoices = invoices.filter(i => i.status === 'paid');
  const pendingInvoices = invoices.filter(i => i.status === 'sent');
  const totalPaid = paidInvoices.reduce((sum, inv) => sum + inv.totalAmount, 0);
  const totalPending = pendingInvoices.reduce((sum, inv) => sum + inv.totalAmount, 0);

  // Group entries by user for billing
  const entriesByUser = approvedBillableEntries.reduce((acc, entry) => {
    const key = entry.userId;
    if (!acc[key]) {
      acc[key] = {
        userName: entry.userName,
        entries: [],
        totalHours: 0,
        totalAmount: 0
      };
    }
    acc[key].entries.push(entry);
    acc[key].totalHours += entry.duration / 60;
    acc[key].totalAmount += (entry.duration / 60) * (entry.billableRate || 0);
    return acc;
  }, {} as Record<string, { userName: string; entries: TimeEntry[]; totalHours: number; totalAmount: number }>);

  const getInvoiceStatusVariant = (status: Invoice['status']): 'success' | 'warning' | 'error' | 'info' | 'neutral' => {
    switch (status) {
      case 'paid':
        return 'success';
      case 'sent':
        return 'info';
      case 'overdue':
        return 'error';
      default:
        return 'neutral';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Billing & Invoicing</h1>
          <p className="text-gray-600 mt-1">
            Manage billable hours and generate invoices
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <FileText className="w-4 h-4" />
            <span>Generate Invoice</span>
          </button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Unbilled Revenue</p>
              <p className="text-2xl font-bold text-blue-600 mt-1">
                ${approvedBillable.toFixed(0)}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {billableHours.toFixed(1)} hours
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Paid Invoices</p>
              <p className="text-2xl font-bold text-green-600 mt-1">
                ${totalPaid.toFixed(0)}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {paidInvoices.length} invoices
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Pending Payment</p>
              <p className="text-2xl font-bold text-orange-600 mt-1">
                ${totalPending.toFixed(0)}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {pendingInvoices.length} invoices
              </p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Send className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Ready to Invoice</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {readyToInvoice}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                approved entries
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Billing Rates */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Team Billing Rates</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Team Member</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Role</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Standard Rate</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Overtime Rate</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Hours (Unbilled)</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700">Amount (Unbilled)</th>
              </tr>
            </thead>
            <tbody>
              {mockBillingRates.map((rate) => {
                const userBilling = entriesByUser[rate.userId];
                return (
                  <tr key={rate.userId} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                          {rate.userName.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-sm font-medium text-gray-900">{rate.userName}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">{rate.role}</td>
                    <td className="py-3 px-4 text-sm text-right text-gray-900">
                      ${rate.standardRate}/hr
                    </td>
                    <td className="py-3 px-4 text-sm text-right text-gray-600">
                      ${rate.overtimeRate}/hr
                    </td>
                    <td className="py-3 px-4 text-sm text-right font-medium text-gray-900">
                      {userBilling ? userBilling.totalHours.toFixed(1) : '0.0'}h
                    </td>
                    <td className="py-3 px-4 text-sm text-right font-semibold text-green-600">
                      ${userBilling ? userBilling.totalAmount.toFixed(2) : '0.00'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="border-t-2 border-gray-300">
              <tr>
                <td colSpan={4} className="py-3 px-4 text-sm font-semibold text-gray-900">
                  Total Unbilled
                </td>
                <td className="py-3 px-4 text-sm text-right font-bold text-gray-900">
                  {billableHours.toFixed(1)}h
                </td>
                <td className="py-3 px-4 text-sm text-right font-bold text-green-600">
                  ${approvedBillable.toFixed(2)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>

      {/* Recent Invoices */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Recent Invoices</h2>
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            View All
          </button>
        </div>
        <div className="space-y-3">
          {invoices.map((invoice) => (
            <div
              key={invoice.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-base font-semibold text-gray-900">
                      {invoice.invoiceNumber}
                    </h3>
                    <Badge variant={getInvoiceStatusVariant(invoice.status)}>
                      {invoice.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">
                    {invoice.clientName} • {invoice.projectName}
                  </p>
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>Issued: {new Date(invoice.issueDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>Due: {new Date(invoice.dueDate).toLocaleDateString()}</span>
                    </div>
                    {invoice.paidDate && (
                      <div className="flex items-center space-x-1 text-green-600">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Paid: {new Date(invoice.paidDate).toLocaleDateString()}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="text-right ml-4">
                  <p className="text-lg font-bold text-gray-900 mb-1">
                    ${invoice.totalAmount.toFixed(2)}
                  </p>
                  <p className="text-xs text-gray-600">
                    {invoice.totalHours}h • {invoice.timeEntries.length} entries
                  </p>
                  <div className="flex items-center space-x-2 mt-2">
                    <button className="px-3 py-1 text-xs text-blue-600 hover:bg-blue-50 rounded transition-colors">
                      View
                    </button>
                    <button className="px-3 py-1 text-xs text-gray-600 hover:bg-gray-100 rounded transition-colors">
                      <Download className="w-3 h-3 inline" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Unbilled Entries Preview */}
      {approvedBillableEntries.length > 0 && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Unbilled Entries ({approvedBillableEntries.length})
            </h2>
            <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors">
              Create Invoice
            </button>
          </div>
          <div className="space-y-2">
            {approvedBillableEntries.slice(0, 5).map((entry) => (
              <div
                key={entry.id}
                className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center space-x-3 flex-1 min-w-0">
                  <User className="w-4 h-4 text-gray-400 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {entry.taskName || entry.description}
                    </p>
                    <p className="text-xs text-gray-600">
                      {entry.userName} • {new Date(entry.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 ml-4">
                  <span className="text-sm text-gray-600">
                    {formatDuration(entry.duration)}
                  </span>
                  <span className="text-sm font-semibold text-green-600">
                    ${((entry.duration / 60) * (entry.billableRate || 0)).toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
            {approvedBillableEntries.length > 5 && (
              <p className="text-center text-sm text-gray-600 pt-2">
                +{approvedBillableEntries.length - 5} more entries
              </p>
            )}
          </div>
        </Card>
      )}
    </div>
  );
};

export default Billing;
