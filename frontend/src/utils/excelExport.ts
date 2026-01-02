import { ClientDataRequest } from '../../types/clientRequest';

export const exportRequestsToExcel = (requests: ClientDataRequest[]) => {
  // Create CSV content
  const headers = [
    'Request Number',
    'Client Name',
    'Title',
    'Status',
    'Priority',
    'Due Date',
    'Created Date',
    'Total Items',
    'Received Items',
    'Pending Items',
    'Progress %',
    'Days Until Due',
    'Reminders Sent',
    'Extensions Requested'
  ];

  const rows = requests.map(request => {
    const daysUntilDue = request.dueDate 
      ? Math.ceil((new Date(request.dueDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
      : 0;

    return [
      request.requestNumber,
      request.clientName,
      request.title,
      request.status,
      request.priority,
      request.dueDate ? new Date(request.dueDate).toLocaleDateString() : '',
      new Date(request.createdDate).toLocaleDateString(),
      request.items.length,
      request.analytics?.receivedItems || 0,
      request.analytics?.pendingItems || 0,
      request.analytics?.progressPercentage || 0,
      daysUntilDue,
      request.reminderSettings?.reminderCount || 0,
      request.extensionRequests?.length || 0
    ];
  });

  // Convert to CSV
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n');

  // Create and download file
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', `client_requests_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportRequestDetailToExcel = (request: ClientDataRequest) => {
  const headers = [
    'Item #',
    'Title',
    'Description',
    'Format',
    'Required',
    'Status',
    'Received Date',
    'Notes'
  ];

  const rows = request.items.map((item, index) => [
    index + 1,
    item.title,
    item.description,
    item.format.join(', '),
    item.required ? 'Yes' : 'No',
    item.status,
    item.receivedDate ? new Date(item.receivedDate).toLocaleDateString() : '',
    item.notes || ''
  ]);

  // Add request summary at the top
  const summary = [
    ['Client Data Request Summary'],
    [''],
    ['Request Number:', request.requestNumber],
    ['Client:', request.clientName],
    ['Title:', request.title],
    ['Status:', request.status],
    ['Priority:', request.priority],
    ['Due Date:', new Date(request.dueDate).toLocaleDateString()],
    ['Created:', new Date(request.createdDate).toLocaleDateString()],
    ['Progress:', `${request.analytics?.progressPercentage || 0}%`],
    [''],
    ['Request Items:'],
    headers
  ];

  const csvContent = [
    ...summary.map(row => row.map(cell => `"${cell}"`).join(',')),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', `request_${request.requestNumber}_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportAnalyticsToExcel = (requests: ClientDataRequest[]) => {
  // Client-wise summary
  const clientSummary: Record<string, {
    totalRequests: number;
    completed: number;
    inProgress: number;
    overdue: number;
    totalItems: number;
    receivedItems: number;
    avgResponseTime: number;
    extensionCount: number;
  }> = {};

  requests.forEach(request => {
    const key = request.clientName;
    if (!clientSummary[key]) {
      clientSummary[key] = {
        totalRequests: 0,
        completed: 0,
        inProgress: 0,
        overdue: 0,
        totalItems: 0,
        receivedItems: 0,
        avgResponseTime: 0,
        extensionCount: 0
      };
    }

    clientSummary[key].totalRequests++;
    if (request.status === 'completed') clientSummary[key].completed++;
    if (request.status === 'in-progress') clientSummary[key].inProgress++;
    if (request.status === 'overdue') clientSummary[key].overdue++;
    clientSummary[key].totalItems += request.items.length;
    clientSummary[key].receivedItems += request.analytics?.receivedItems || 0;
    clientSummary[key].extensionCount += request.extensionRequests?.length || 0;
  });

  const headers = [
    'Client Name',
    'Total Requests',
    'Completed',
    'In Progress',
    'Overdue',
    'Total Items',
    'Received Items',
    'Completion Rate %',
    'Extensions Requested'
  ];

  const rows = Object.entries(clientSummary).map(([client, stats]) => [
    client,
    stats.totalRequests,
    stats.completed,
    stats.inProgress,
    stats.overdue,
    stats.totalItems,
    stats.receivedItems,
    stats.totalItems > 0 ? Math.round((stats.receivedItems / stats.totalItems) * 100) : 0,
    stats.extensionCount
  ]);

  const csvContent = [
    ['Client Data Request Analytics'],
    ['Generated:', new Date().toLocaleString()],
    [''],
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', `request_analytics_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
