import React from 'react';
import { POAFormData } from '../types';

interface Props {
  formData: POAFormData;
  updateFormData: (updates: Partial<POAFormData>) => void;
}

const Section8: React.FC<Props> = ({ formData, updateFormData }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Agent Compensation</h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-4">
              How will my Agent be compensated financially?
            </label>
            
            <div className="space-y-3">
              <label className="flex items-center space-x-3 p-3 border-2 border-primary-500 bg-primary-50 rounded-md">
                <input
                  type="radio"
                  name="compensationType"
                  value="out_of_pocket"
                  checked={formData.compensationType === 'out_of_pocket'}
                  onChange={(e) => updateFormData({ compensationType: e.target.value as any })}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                />
                <span className="text-sm font-medium text-gray-800">Out-of-pocket expenses only</span>
              </label>
              
              <label className="flex items-center space-x-3 p-3 border border-gray-300 bg-gray-50 rounded-md">
                <input
                  type="radio"
                  name="compensationType"
                  value="rate_set_by_law"
                  checked={formData.compensationType === 'rate_set_by_law'}
                  onChange={(e) => updateFormData({ compensationType: e.target.value as any })}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                />
                <span className="text-sm text-gray-700">At a rate set in law</span>
              </label>
              
              <label className="flex items-center space-x-3 p-3 border border-gray-300 bg-gray-50 rounded-md">
                <input
                  type="radio"
                  name="compensationType"
                  value="specify"
                  checked={formData.compensationType === 'specify'}
                  onChange={(e) => updateFormData({ compensationType: e.target.value as any })}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                />
                <span className="text-sm text-gray-700">I will specify</span>
              </label>
            </div>
          </div>

          {formData.compensationType === 'specify' && (
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">
                Describe how your Agent will be compensated:
              </label>
              
              <textarea
                value={formData.compensationDescription || ''}
                onChange={(e) => updateFormData({ compensationDescription: e.target.value })}
                placeholder="Please use complete sentences."
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
              
              <p className="text-xs text-gray-500 italic">
                Please use complete sentences.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Section8;
