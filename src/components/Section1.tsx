import React from 'react';
import { POAFormData } from '../types';

interface Props {
  formData: POAFormData;
  updateFormData: (updates: Partial<POAFormData>) => void;
}

const Section1: React.FC<Props> = ({ formData, updateFormData }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Governing Law</h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Where will this Power of Attorney be used?
            </label>
            <div>
              <label className="block text-sm text-gray-600 mb-2">State:</label>
              <select
                value={formData.jurisdiction}
                onChange={(e) => updateFormData({ jurisdiction: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              >
                <option value="">Select state...</option>
                <option value="New York">New York</option>
                <option value="California">California</option>
                <option value="Texas">Texas</option>
                <option value="Florida">Florida</option>
                <option value="Illinois">Illinois</option>
                <option value="Pennsylvania">Pennsylvania</option>
                <option value="Ohio">Ohio</option>
                <option value="Georgia">Georgia</option>
                <option value="North Carolina">North Carolina</option>
                <option value="Michigan">Michigan</option>
                <option value="New Jersey">New Jersey</option>
                <option value="Virginia">Virginia</option>
                <option value="Washington">Washington</option>
                <option value="Arizona">Arizona</option>
                <option value="Massachusetts">Massachusetts</option>
                <option value="Tennessee">Tennessee</option>
                <option value="Indiana">Indiana</option>
                <option value="Missouri">Missouri</option>
                <option value="Maryland">Maryland</option>
                <option value="Wisconsin">Wisconsin</option>
                <option value="Colorado">Colorado</option>
                <option value="Minnesota">Minnesota</option>
                <option value="South Carolina">South Carolina</option>
                <option value="Alabama">Alabama</option>
                <option value="Louisiana">Louisiana</option>
                <option value="Kentucky">Kentucky</option>
                <option value="Oregon">Oregon</option>
                <option value="Oklahoma">Oklahoma</option>
                <option value="Connecticut">Connecticut</option>
                <option value="Utah">Utah</option>
                <option value="Iowa">Iowa</option>
                <option value="Nevada">Nevada</option>
                <option value="Arkansas">Arkansas</option>
                <option value="Mississippi">Mississippi</option>
                <option value="Kansas">Kansas</option>
                <option value="New Mexico">New Mexico</option>
                <option value="Nebraska">Nebraska</option>
                <option value="West Virginia">West Virginia</option>
                <option value="Idaho">Idaho</option>
                <option value="Hawaii">Hawaii</option>
                <option value="New Hampshire">New Hampshire</option>
                <option value="Maine">Maine</option>
                <option value="Montana">Montana</option>
                <option value="Rhode Island">Rhode Island</option>
                <option value="Delaware">Delaware</option>
                <option value="South Dakota">South Dakota</option>
                <option value="North Dakota">North Dakota</option>
                <option value="Alaska">Alaska</option>
                <option value="Vermont">Vermont</option>
                <option value="Wyoming">Wyoming</option>
              </select>
            </div>
          </div>

          {formData.jurisdiction && (
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-start space-x-3">
              <div className="flex-shrink-0 mt-1">
                <svg className="h-6 w-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-medium text-blue-800">Built for {formData.jurisdiction}</h3>
                <p className="text-sm text-blue-700 mt-1">
                  Different states have different rules and regulations. Your Power of Attorney will be customized for <strong>{formData.jurisdiction}</strong>.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Section1;
