import React from 'react';
import { Plus } from 'lucide-react';
import { POAFormData, Person } from '../types';

interface Props {
  formData: POAFormData;
  updateFormData: (updates: Partial<POAFormData>) => void;
}

const Section4: React.FC<Props> = ({ formData, updateFormData }) => {
  const addAgent = () => {
    const newAgent: Person = {
      fullName: '',
      address: { street: '', city: '', state: '', zipCode: '' },
      contactInfo: { phone: '', email: '' }
    };
    updateFormData({
      agents: [...(formData.agents || []), newAgent]
    });
  };

  const removeAgent = (index: number) => {
    const updatedAgents = (formData.agents || []).filter((_, i) => i !== index);
    updateFormData({ agents: updatedAgents });
  };

  const updateAgent = (index: number, field: string, value: string) => {
    const updatedAgents = [...(formData.agents || [])];
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      if (parent === 'address') {
        updatedAgents[index] = {
          ...updatedAgents[index],
          address: {
            ...updatedAgents[index].address,
            [child]: value
          }
        };
      } else if (parent === 'contactInfo') {
        updatedAgents[index] = {
          ...updatedAgents[index],
          contactInfo: {
            ...updatedAgents[index].contactInfo,
            [child]: value
          }
        };
      }
    } else {
      updatedAgents[index] = {
        ...updatedAgents[index],
        [field]: value
      };
    }
    updateFormData({ agents: updatedAgents });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Agents</h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-4">
              Who do you wish to act on your behalf?
            </label>
            
            {(!formData.agents || formData.agents.length === 0) && (
              <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg mb-4">
                <p className="text-sm text-gray-600">
                  No agents added yet. Click "Add another Agent" to add agent information.
                </p>
              </div>
            )}

            {(formData.agents || []).map((agent, index) => (
              <div key={index} className="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-gray-800">
                    {index === 0 ? 'Agent Details' : `${index === 1 ? 'Second' : `${index + 1}th`} Agent Details`}
                  </h3>
                  {index > 0 && (
                    <button
                      type="button"
                      onClick={() => removeAgent(index)}
                      className="text-red-600 hover:text-red-700 text-sm font-medium"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Name:</label>
                    <input
                      type="text"
                      value={agent.fullName}
                      onChange={(e) => updateAgent(index, 'fullName', e.target.value)}
                      placeholder=""
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                    <p className="text-xs text-gray-500 mt-1 italic">e.g. William Timothy Smith</p>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Address:</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={agent.address.street}
                        onChange={(e) => updateAgent(index, 'address.street', e.target.value)}
                        placeholder=""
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
                      value={agent.address.city}
                      onChange={(e) => updateAgent(index, 'address.city', e.target.value)}
                      placeholder=""
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-600 mb-2">State:</label>
                    <select
                      value={agent.address.state}
                      onChange={(e) => updateAgent(index, 'address.state', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    >
                      <option value="">Select state...</option>
                      <option value="New York">New York</option>
                      <option value="Alabama">Alabama</option>
                      <option value="California">California</option>
                      <option value="Texas">Texas</option>
                      <option value="Florida">Florida</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={addAgent}
              className="flex items-center space-x-2 text-green-600 hover:text-green-700 text-sm font-medium"
            >
              <Plus className="h-4 w-4" />
              <span>Add another Agent</span>
            </button>
          </div>

          {(formData.agents && formData.agents.length > 1) && (
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">
                How will your Agents operate?
              </label>
              
              <div className="space-y-3">
                <label className="flex items-center space-x-3 p-3 border-2 border-primary-500 bg-primary-50 rounded-md">
                  <input
                    type="radio"
                    name="agentOperation"
                    value="agree"
                    checked={formData.agentOperation === 'agree'}
                    onChange={(e) => updateFormData({ agentOperation: e.target.value as any })}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                  />
                  <span className="text-sm font-medium text-gray-800">All Agents must agree before an action is taken</span>
                </label>
                
                <label className="flex items-center space-x-3 p-3 border border-gray-300 bg-gray-50 rounded-md">
                  <input
                    type="radio"
                    name="agentOperation"
                    value="independent"
                    checked={formData.agentOperation === 'independent'}
                    onChange={(e) => updateFormData({ agentOperation: e.target.value as any })}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                  />
                  <span className="text-sm text-gray-700">The Agents are free to act independently</span>
                </label>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Section4;
