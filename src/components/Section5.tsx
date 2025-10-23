import React from 'react';
import { POAFormData } from '../types';

interface Props {
  formData: POAFormData;
  updateFormData: (updates: Partial<POAFormData>) => void;
}

const Section5: React.FC<Props> = ({ formData, updateFormData }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Agent Powers</h2>
        <h3 className="text-lg text-gray-700 mb-6">(General Authority)</h3>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-4">
              Do you wish to grant your Agents General Authority?
            </label>
            
            <div className="space-y-3">
              <label className="flex items-center space-x-3 p-3 border-2 border-primary-500 bg-primary-50 rounded-md">
                <input
                  type="radio"
                  name="generalAuthority"
                  checked={formData.generalAuthority === true}
                  onChange={() => updateFormData({ generalAuthority: true })}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                />
                <span className="text-sm font-medium text-gray-800">YES</span>
              </label>
              
              <label className="flex items-center space-x-3 p-3 border border-gray-300 bg-gray-50 rounded-md">
                <input
                  type="radio"
                  name="generalAuthority"
                  checked={formData.generalAuthority === false}
                  onChange={() => updateFormData({ generalAuthority: false })}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                />
                <span className="text-sm text-gray-700">NO</span>
              </label>
            </div>
            
            <div className="mt-4 p-3 bg-gray-50 border border-gray-200 rounded-md">
              <p className="text-sm text-gray-600 italic">
                This will grant your Agents authority to act for you in all areas, and to do any act or thing that you could do if personally present.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section5;
