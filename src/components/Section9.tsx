import React from 'react';
import { POAFormData } from '../types';

interface Props {
  formData: POAFormData;
  updateFormData: (updates: Partial<POAFormData>) => void;
}

const Section9: React.FC<Props> = ({ formData, updateFormData }) => {
  const updateReportRecipient = (field: string, value: string) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      if (parent === 'address') {
        updateFormData({
          reportRecipient: {
            ...formData.reportRecipient!,
            address: {
              ...formData.reportRecipient!.address,
              [child]: value
            }
          }
        });
      }
    } else {
      updateFormData({
        reportRecipient: {
          ...formData.reportRecipient!,
          [field]: value
        }
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Other Agent Issues</h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-4">
              Select any options you wish to apply to your Power of Attorney:
            </label>
            
            <div className="space-y-3">
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={formData.agentCanCoOwn}
                  onChange={(e) => updateFormData({ agentCanCoOwn: e.target.checked })}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <span className="text-sm text-gray-700">My Agent can co-own assets with me.</span>
              </label>
              
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={formData.agentCanBenefit}
                  onChange={(e) => updateFormData({ agentCanBenefit: e.target.checked })}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <span className="text-sm text-gray-700">My Agent can personally benefit from control of my assets.</span>
              </label>
              
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={formData.agentCanDelegate}
                  onChange={(e) => updateFormData({ agentCanDelegate: e.target.checked })}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <span className="text-sm text-gray-700">My Agent can delegate any granted authority.</span>
              </label>
              
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={formData.agentAsGuardian}
                  onChange={(e) => updateFormData({ agentAsGuardian: e.target.checked })}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <span className="text-sm text-gray-700">I nominate my Agent to act as guardian or conservator for me.</span>
              </label>
              
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={formData.requireFinancialStatements}
                  onChange={(e) => updateFormData({ requireFinancialStatements: e.target.checked })}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <span className="text-sm text-gray-700">My Agent is required to prepare financial statements.</span>
              </label>
            </div>
          </div>

          {formData.requireFinancialStatements && (
            <div className="space-y-4 border-l-4 border-primary-200 pl-4">
              <h4 className="text-base font-medium text-gray-800">Financial Statements</h4>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  How often should reports be prepared?
                </label>
                
                <div className="space-y-3">
                  <label className="flex items-center space-x-3 p-3 border-2 border-primary-500 bg-primary-50 rounded-md">
                    <input
                      type="radio"
                      name="reportingFrequency"
                      value="every_6_months"
                      checked={formData.reportingFrequency === 'every_6_months'}
                      onChange={(e) => updateFormData({ reportingFrequency: e.target.value as any })}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                    />
                    <span className="text-sm font-medium text-gray-800">Every 6 Months</span>
                  </label>
                  
                  <label className="flex items-center space-x-3 p-3 border border-gray-300 bg-gray-50 rounded-md">
                    <input
                      type="radio"
                      name="reportingFrequency"
                      value="yearly"
                      checked={formData.reportingFrequency === 'yearly'}
                      onChange={(e) => updateFormData({ reportingFrequency: e.target.value as any })}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                    />
                    <span className="text-sm text-gray-700">Yearly</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Reports should be sent to:
                </label>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Name:</label>
                    <input
                      type="text"
                      value={formData.reportRecipient?.fullName || ''}
                      onChange={(e) => {
                        if (!formData.reportRecipient) {
                          updateFormData({
                            reportRecipient: {
                              fullName: e.target.value,
                              address: { street: '', city: '', state: '', zipCode: '' }
                            }
                          });
                        } else {
                          updateReportRecipient('fullName', e.target.value);
                        }
                      }}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Address:</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={formData.reportRecipient?.address.street || ''}
                        onChange={(e) => updateReportRecipient('address.street', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                      <div className="absolute right-3 top-2">
                        <div className="w-6 h-6 bg-red-500 text-white text-xs flex items-center justify-center rounded">
                          !!!
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-600 mb-2">City/Town:</label>
                    <input
                      type="text"
                      value={formData.reportRecipient?.address.city || ''}
                      onChange={(e) => updateReportRecipient('address.city', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-600 mb-2">State:</label>
                    <select
                      value={formData.reportRecipient?.address.state || ''}
                      onChange={(e) => updateReportRecipient('address.state', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    >
                      <option value="">Select state...</option>
                      <option value="New York">New York</option>
                      <option value="California">California</option>
                      <option value="Texas">Texas</option>
                      <option value="Florida">Florida</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-600 mb-2">ZIP Code:</label>
                    <input
                      type="text"
                      value={formData.reportRecipient?.address.zipCode || ''}
                      onChange={(e) => updateReportRecipient('address.zipCode', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Section9;
