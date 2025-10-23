import React from 'react';
import { POAFormData } from '../types';

interface Props {
  formData: POAFormData;
  updateFormData: (updates: Partial<POAFormData>) => void;
}

const Section10: React.FC<Props> = ({ formData, updateFormData }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Document Margin Size</h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-4">
              How wide should the top margin be?
            </label>
            
            <select
              value={formData.marginSize}
              onChange={(e) => updateFormData({ marginSize: e.target.value as any })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="1_inch">1" (Standard)</option>
              <option value="1.5_inch">1.5"</option>
              <option value="2_inch">2"</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section10;
