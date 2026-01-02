import React, { useState } from 'react';
import { 
  Plus, X, Calendar, Clock, User, Users, AlertCircle, FileText, 
  Save, Send, Bell, ChevronDown
} from 'lucide-react';
import { 
  ClientDataRequest, RequestItem, Client, RequestPriority, 
  DocumentFormat, ReminderSettings 
} from '../../types/clientRequest';

interface ClientDataRequestFormProps {
  clients: Client[];
  onSave: (request: ClientDataRequest) => void;
  onCancel: () => void;
  initialData?: Partial<ClientDataRequest>;
}

const ClientDataRequestForm: React.FC<ClientDataRequestFormProps> = ({
  clients,
  onSave,
  onCancel,
  initialData
}) => {
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    clientId: initialData?.clientId || '',
    description: initialData?.description || '',
    priority: initialData?.priority || ('medium' as RequestPriority),
    dueDate: initialData?.dueDate || '',
    dueTime: initialData?.dueTime || '17:00',
    assignedTo: initialData?.assignedTo || '',
    ccUsers: initialData?.ccUsers || [],
  });

  const [items, setItems] = useState<RequestItem[]>(initialData?.items || []);
  const [reminderSettings, setReminderSettings] = useState<ReminderSettings>(
    initialData?.reminderSettings || {
      enabled: true,
      daysBeforeDeadline: [7, 3, 1],
      onDueDate: true,
      daysAfterOverdue: [1],
      frequency: 'daily',
      escalateAfterReminders: 3,
      pauseDuringHolidays: true,
      timeOfDay: '10:00 AM',
    }
  );

  const [newItem, setNewItem] = useState({
    title: '',
    description: '',
    format: [] as DocumentFormat[],
    notes: '',
    required: true,
  });

  const [showReminderSettings, setShowReminderSettings] = useState(false);

  const priorityOptions = [
    { value: 'high', label: 'High', color: 'bg-red-100 text-red-700 border-red-300' },
    { value: 'medium', label: 'Medium', color: 'bg-yellow-100 text-yellow-700 border-yellow-300' },
    { value: 'low', label: 'Low', color: 'bg-green-100 text-green-700 border-green-300' },
  ];

  const formatOptions: DocumentFormat[] = ['pdf', 'excel', 'word', 'scanned', 'any'];

  const addItem = () => {
    if (!newItem.title.trim()) {
      alert('Please enter an item title');
      return;
    }

    const item: RequestItem = {
      id: Date.now().toString(),
      ...newItem,
      status: 'pending',
    };

    setItems([...items, item]);
    setNewItem({
      title: '',
      description: '',
      format: [],
      notes: '',
      required: true,
    });
  };

  const removeItem = (itemId: string) => {
    setItems(items.filter(item => item.id !== itemId));
  };

  const handleSubmit = (sendNow: boolean) => {
    if (!formData.title.trim()) {
      alert('Please enter a request title');
      return;
    }
    if (!formData.clientId) {
      alert('Please select a client');
      return;
    }
    if (!formData.dueDate) {
      alert('Please select a due date');
      return;
    }
    if (items.length === 0) {
      alert('Please add at least one request item');
      return;
    }

    const selectedClient = clients.find(c => c.id === formData.clientId);
    if (!selectedClient) return;

    const request: ClientDataRequest = {
      id: Date.now().toString(),
      requestNumber: `AUD-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
      ...formData,
      client: selectedClient,
      items,
      reminderSettings,
      followUpActions: [
        {
          action: 'send-reminder',
          triggerAfterDays: 0,
          autoCreateTask: false,
          notifyUsers: [formData.assignedTo],
        },
        {
          action: 'escalate-management',
          triggerAfterDays: 2,
          autoCreateTask: true,
          notifyUsers: [formData.assignedTo],
        },
      ],
      communications: [],
      status: sendNow ? 'sent' : 'draft',
      createdBy: 'current-user-id',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      sentAt: sendNow ? new Date().toISOString() : undefined,
      projectId: 'current-project-id',
      analytics: {
        totalItems: items.length,
        receivedItems: 0,
        pendingItems: items.length,
        progressPercentage: 0,
        daysUntilDue: Math.ceil((new Date(formData.dueDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24)),
        remindersSent: 0,
        extensionsRequested: 0,
      },
    };

    onSave(request);
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg">
        {/* Header */}
        <div className="border-b border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Create Client Data Request</h2>
              <p className="text-gray-600 mt-1">Request documents and data from your client</p>
            </div>
            <button onClick={onCancel} className="text-gray-400 hover:text-gray-600">
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Form Content */}
        <div className="p-6 space-y-6">
          {/* Section 1: Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <FileText size={20} />
              Request Details
            </h3>

            {/* Request Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Request Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="e.g., Q4 2025 Financial Documentation Request"
              />
            </div>

            {/* Client Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Client *
              </label>
              <select
                value={formData.clientId}
                onChange={(e) => setFormData({ ...formData, clientId: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              >
                <option value="">Select a client...</option>
                {clients.map((client) => (
                  <option key={client.id} value={client.id}>
                    {client.name} - {client.contactPerson}
                  </option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                rows={3}
                placeholder="Provide context for this request..."
              />
            </div>

            {/* Priority & Due Date Row */}
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Priority *
                </label>
                <div className="flex gap-2">
                  {priorityOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, priority: option.value as RequestPriority })}
                      className={`flex-1 px-3 py-2 rounded-lg border text-sm font-medium transition-colors ${
                        formData.priority === option.value
                          ? option.color
                          : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Due Date *
                </label>
                <div className="relative">
                  <Calendar size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Due Time
                </label>
                <div className="relative">
                  <Clock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="time"
                    value={formData.dueTime}
                    onChange={(e) => setFormData({ ...formData, dueTime: e.target.value })}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Request Items */}
          <div className="space-y-4 border-t border-gray-200 pt-6">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              📁 Request Items ({items.length})
            </h3>

            {/* Existing Items */}
            {items.length > 0 && (
              <div className="space-y-2">
                {items.map((item, index) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between p-4 bg-gray-50 rounded-lg border border-gray-200"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-gray-900">
                          {index + 1}. {item.title}
                        </span>
                        {item.required && (
                          <span className="px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded-full">
                            Required
                          </span>
                        )}
                      </div>
                      {item.description && (
                        <p className="text-sm text-gray-600 mb-1">{item.description}</p>
                      )}
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>Format: {item.format.join(', ') || 'Any'}</span>
                        {item.notes && <span>Note: {item.notes}</span>}
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-red-500 hover:text-red-700 p-1"
                    >
                      <X size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Add New Item */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 space-y-3">
              <input
                type="text"
                value={newItem.title}
                onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                placeholder="Item title (e.g., Bank Statements for Q4 2025)"
              />
              <textarea
                value={newItem.description}
                onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                rows={2}
                placeholder="Additional details or specifications..."
              />
              <div className="flex gap-2">
                {formatOptions.map((format) => (
                  <button
                    key={format}
                    type="button"
                    onClick={() => {
                      const formats = newItem.format.includes(format)
                        ? newItem.format.filter(f => f !== format)
                        : [...newItem.format, format];
                      setNewItem({ ...newItem, format: formats });
                    }}
                    className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                      newItem.format.includes(format)
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {format.toUpperCase()}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={newItem.notes}
                onChange={(e) => setNewItem({ ...newItem, notes: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                placeholder="Special notes or instructions..."
              />
              <button
                onClick={addItem}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                <Plus size={18} />
                <span>Add Item</span>
              </button>
            </div>
          </div>

          {/* Section 3: Reminder Settings */}
          <div className="space-y-4 border-t border-gray-200 pt-6">
            <button
              onClick={() => setShowReminderSettings(!showReminderSettings)}
              className="flex items-center justify-between w-full text-left"
            >
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Bell size={20} />
                Reminder Settings
              </h3>
              <ChevronDown
                size={20}
                className={`text-gray-400 transition-transform ${showReminderSettings ? 'rotate-180' : ''}`}
              />
            </button>

            {showReminderSettings && (
              <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={reminderSettings.enabled}
                      onChange={(e) =>
                        setReminderSettings({ ...reminderSettings, enabled: e.target.checked })
                      }
                      className="w-4 h-4 text-primary-600 rounded"
                    />
                    <span className="text-sm font-medium text-gray-700">Enable automatic reminders</span>
                  </label>
                </div>

                {reminderSettings.enabled && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Send reminders before deadline:
                      </label>
                      <div className="flex gap-3">
                        {[7, 5, 3, 1].map((days) => (
                          <label key={days} className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={reminderSettings.daysBeforeDeadline.includes(days)}
                              onChange={(e) => {
                                const newDays = e.target.checked
                                  ? [...reminderSettings.daysBeforeDeadline, days].sort((a, b) => b - a)
                                  : reminderSettings.daysBeforeDeadline.filter(d => d !== days);
                                setReminderSettings({ ...reminderSettings, daysBeforeDeadline: newDays });
                              }}
                              className="w-4 h-4 text-primary-600 rounded"
                            />
                            <span className="text-sm text-gray-600">{days} days</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Reminder Frequency
                        </label>
                        <select
                          value={reminderSettings.frequency}
                          onChange={(e) =>
                            setReminderSettings({
                              ...reminderSettings,
                              frequency: e.target.value as any,
                            })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        >
                          <option value="daily">Daily</option>
                          <option value="every-2-days">Every 2 days</option>
                          <option value="weekly">Weekly</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Time of Day
                        </label>
                        <input
                          type="text"
                          value={reminderSettings.timeOfDay}
                          onChange={(e) =>
                            setReminderSettings({ ...reminderSettings, timeOfDay: e.target.value })
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                          placeholder="10:00 AM"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Escalate after
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={reminderSettings.escalateAfterReminders}
                          onChange={(e) =>
                            setReminderSettings({
                              ...reminderSettings,
                              escalateAfterReminders: parseInt(e.target.value),
                            })
                          }
                          className="w-24 px-3 py-2 border border-gray-300 rounded-lg"
                          min="1"
                        />
                        <span className="text-sm text-gray-600">reminders without response</span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="border-t border-gray-200 p-6 bg-gray-50 rounded-b-lg">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              <AlertCircle size={16} className="inline mr-1" />
              {items.length} items • Due in{' '}
              {formData.dueDate
                ? Math.ceil((new Date(formData.dueDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
                : 0}{' '}
              days
            </div>
            <div className="flex gap-3">
              <button
                onClick={onCancel}
                className="px-6 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleSubmit(false)}
                className="flex items-center gap-2 px-6 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Save size={18} />
                <span>Save Draft</span>
              </button>
              <button
                onClick={() => handleSubmit(true)}
                className="flex items-center gap-2 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                <Send size={18} />
                <span>Send Request</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientDataRequestForm;
