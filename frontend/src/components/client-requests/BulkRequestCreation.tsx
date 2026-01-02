import React, { useState } from 'react';
import { Send, CheckSquare, Calendar, AlertCircle, X, CheckCircle } from 'lucide-react';
import { ClientDataRequest, RequestTemplate } from '../../types/clientRequest';

interface BulkRequestCreationProps {
  templates: RequestTemplate[];
  clients: Array<{ id: string; name: string; email: string }>;
  onBulkCreate: (requests: Partial<ClientDataRequest>[]) => void;
  onClose: () => void;
}

const BulkRequestCreation: React.FC<BulkRequestCreationProps> = ({
  templates,
  clients,
  onBulkCreate,
  onClose
}) => {
  const [selectedTemplate, setSelectedTemplate] = useState<RequestTemplate | null>(null);
  const [selectedClients, setSelectedClients] = useState<string[]>([]);
  const [commonDueDate, setCommonDueDate] = useState('');
  const [commonPriority, setCommonPriority] = useState<'low' | 'medium' | 'high' | 'urgent'>('medium');
  const [customizePerClient, setCustomizePerClient] = useState(false);
  const [clientCustomizations, setClientCustomizations] = useState<Record<string, { dueDate: string; priority: string }>>({});

  const handleClientToggle = (clientId: string) => {
    if (selectedClients.includes(clientId)) {
      setSelectedClients(selectedClients.filter(id => id !== clientId));
      const newCustomizations = { ...clientCustomizations };
      delete newCustomizations[clientId];
      setClientCustomizations(newCustomizations);
    } else {
      setSelectedClients([...selectedClients, clientId]);
      if (customizePerClient) {
        setClientCustomizations({
          ...clientCustomizations,
          [clientId]: { dueDate: commonDueDate, priority: commonPriority }
        });
      }
    }
  };

  const handleSelectAll = () => {
    if (selectedClients.length === clients.length) {
      setSelectedClients([]);
      setClientCustomizations({});
    } else {
      setSelectedClients(clients.map(c => c.id));
      if (customizePerClient) {
        const customizations: Record<string, { dueDate: string; priority: string }> = {};
        clients.forEach(client => {
          customizations[client.id] = { dueDate: commonDueDate, priority: commonPriority };
        });
        setClientCustomizations(customizations);
      }
    }
  };

  const handleBulkCreate = () => {
    if (!selectedTemplate || selectedClients.length === 0 || !commonDueDate) {
      return;
    }

    const requests: Partial<ClientDataRequest>[] = selectedClients.map(clientId => {
      const client = clients.find(c => c.id === clientId);
      const customization = clientCustomizations[clientId];
      
      return {
        clientId,
        clientName: client?.name || '',
        title: selectedTemplate.name,
        description: selectedTemplate.description,
        items: selectedTemplate.items,
        priority: customizePerClient && customization 
          ? customization.priority as any
          : commonPriority,
        dueDate: customizePerClient && customization
          ? customization.dueDate
          : commonDueDate,
        reminderSettings: selectedTemplate.reminderSettings,
        status: 'draft'
      };
    });

    onBulkCreate(requests);
  };

  const canCreate = selectedTemplate && selectedClients.length > 0 && commonDueDate;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Bulk Request Creation</h2>
              <p className="text-gray-600 mt-1">Send the same request to multiple clients at once</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Step 1: Select Template */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Step 1: Select Request Template</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {templates.map(template => (
                <div
                  key={template.id}
                  onClick={() => setSelectedTemplate(template)}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    selectedTemplate?.id === template.id
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-primary-300'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-gray-900">{template.name}</h4>
                    {selectedTemplate?.id === template.id && (
                      <CheckCircle className="text-primary-600" size={20} />
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{template.description}</p>
                  <span className="text-xs text-gray-500">{template.items.length} items</span>
                </div>
              ))}
            </div>
          </div>

          {/* Step 2: Select Clients */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900">Step 2: Select Clients ({selectedClients.length})</h3>
              <button
                onClick={handleSelectAll}
                className="text-sm text-primary-600 hover:text-primary-700 font-medium"
              >
                {selectedClients.length === clients.length ? 'Deselect All' : 'Select All'}
              </button>
            </div>
            <div className="max-h-60 overflow-y-auto border border-gray-200 rounded-lg">
              {clients.map(client => (
                <div
                  key={client.id}
                  onClick={() => handleClientToggle(client.id)}
                  className={`p-3 border-b border-gray-200 last:border-b-0 cursor-pointer hover:bg-gray-50 transition-colors ${
                    selectedClients.includes(client.id) ? 'bg-primary-50' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 border-2 rounded flex items-center justify-center ${
                      selectedClients.includes(client.id)
                        ? 'bg-primary-600 border-primary-600'
                        : 'border-gray-300'
                    }`}>
                      {selectedClients.includes(client.id) && (
                        <CheckSquare className="text-white" size={14} />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{client.name}</div>
                      <div className="text-sm text-gray-600">{client.email}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Step 3: Common Settings */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Step 3: Set Common Parameters</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Due Date
                </label>
                <input
                  type="date"
                  value={commonDueDate}
                  onChange={(e) => setCommonDueDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Priority
                </label>
                <select
                  value={commonPriority}
                  onChange={(e) => setCommonPriority(e.target.value as any)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
            </div>

            {/* Customize Per Client Option */}
            <div className="mt-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={customizePerClient}
                  onChange={(e) => {
                    setCustomizePerClient(e.target.checked);
                    if (e.target.checked) {
                      const customizations: Record<string, { dueDate: string; priority: string }> = {};
                      selectedClients.forEach(clientId => {
                        customizations[clientId] = { dueDate: commonDueDate, priority: commonPriority };
                      });
                      setClientCustomizations(customizations);
                    }
                  }}
                  className="w-4 h-4 text-primary-600 rounded"
                />
                <span className="text-sm text-gray-700">Customize settings per client</span>
              </label>
            </div>
          </div>

          {/* Step 4: Per-Client Customization (if enabled) */}
          {customizePerClient && selectedClients.length > 0 && (
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Step 4: Customize Per Client</h3>
              <div className="max-h-60 overflow-y-auto space-y-3 border border-gray-200 rounded-lg p-4">
                {selectedClients.map(clientId => {
                  const client = clients.find(c => c.id === clientId);
                  const customization = clientCustomizations[clientId] || { dueDate: commonDueDate, priority: commonPriority };
                  
                  return (
                    <div key={clientId} className="p-3 bg-gray-50 rounded-lg">
                      <div className="font-medium text-gray-900 mb-2">{client?.name}</div>
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="date"
                          value={customization.dueDate}
                          onChange={(e) => setClientCustomizations({
                            ...clientCustomizations,
                            [clientId]: { ...customization, dueDate: e.target.value }
                          })}
                          min={new Date().toISOString().split('T')[0]}
                          className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg"
                        />
                        <select
                          value={customization.priority}
                          onChange={(e) => setClientCustomizations({
                            ...clientCustomizations,
                            [clientId]: { ...customization, priority: e.target.value }
                          })}
                          className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg"
                        >
                          <option value="low">Low</option>
                          <option value="medium">Medium</option>
                          <option value="high">High</option>
                          <option value="urgent">Urgent</option>
                        </select>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Summary */}
          {canCreate && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start gap-3">
                <AlertCircle className="text-blue-600 mt-0.5" size={20} />
                <div>
                  <h4 className="font-semibold text-blue-900 mb-1">Ready to Create</h4>
                  <p className="text-sm text-blue-700">
                    You're about to create <strong>{selectedClients.length} requests</strong> using the{' '}
                    <strong>{selectedTemplate?.name}</strong> template.
                    {!customizePerClient && (
                      <> All requests will have the same due date ({new Date(commonDueDate).toLocaleDateString()}) and priority ({commonPriority}).</>
                    )}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 flex gap-3 sticky bottom-0 bg-white">
          <button
            onClick={handleBulkCreate}
            disabled={!canCreate}
            className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
              canCreate
                ? 'bg-primary-600 text-white hover:bg-primary-700'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Send size={20} />
            Create {selectedClients.length} Requests
          </button>
          <button
            onClick={onClose}
            className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default BulkRequestCreation;
