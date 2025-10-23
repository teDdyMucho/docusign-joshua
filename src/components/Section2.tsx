import React from 'react';
import { POAFormData } from '../types';

interface Props {
  formData: POAFormData;
  updateFormData: (updates: Partial<POAFormData>) => void;
}

const Section2: React.FC<Props> = ({ formData, updateFormData }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Springing Power of Attorney</h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-4">
              Do you want your Power of Attorney to be Springing?
            </label>
            <div className="space-y-3">
              <label className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="isSpringing"
                  checked={formData.isSpringing === true}
                  onChange={() => updateFormData({ isSpringing: true })}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                />
                <span className="text-sm text-gray-700">YES</span>
              </label>
              <label className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="isSpringing"
                  checked={formData.isSpringing === false}
                  onChange={() => updateFormData({ isSpringing: false })}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                />
                <span className="text-sm text-gray-700">NO</span>
              </label>
            </div>
            
            <div className="mt-4 p-3 bg-gray-50 border border-gray-200 rounded-md">
              <p className="text-sm text-gray-600 italic">
                A <em>Springing Power of Attorney</em> allows you to choose when your Power of Attorney will come into effect. Otherwise, it will come into effect once you sign it.
              </p>
            </div>
          </div>

          {formData.isSpringing && (
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">
                When shall your Power of Attorney spring into effect?
              </label>
              
              <div className="space-y-3">
                <label className="flex items-center space-x-3 p-3 border-2 border-primary-500 bg-primary-50 rounded-md">
                  <input
                    type="radio"
                    name="springingTrigger"
                    value="incapacitated"
                    checked={formData.springingTrigger === 'incapacitated'}
                    onChange={(e) => updateFormData({ springingTrigger: e.target.value as any })}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                  />
                  <span className="text-sm font-medium text-gray-800">Upon Me Becoming Incapacitated</span>
                </label>
                
                <label className="flex items-center space-x-3 p-3 border border-gray-300 bg-gray-50 rounded-md">
                  <input
                    type="radio"
                    name="springingTrigger"
                    value="specific_date"
                    checked={formData.springingTrigger === 'specific_date'}
                    onChange={(e) => updateFormData({ springingTrigger: e.target.value as any })}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                  />
                  <span className="text-sm text-gray-700">On a Specific Date</span>
                </label>
              </div>

              {formData.springingTrigger === 'specific_date' && (
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Specify the date:
                  </label>
                  <input
                    type="date"
                    value={formData.springingDate || ''}
                    onChange={(e) => updateFormData({ springingDate: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Section2;
