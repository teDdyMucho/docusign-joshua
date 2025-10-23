import React from 'react';
import { POAFormData } from '../types';

interface Props {
  formData: POAFormData;
  updateFormData: (updates: Partial<POAFormData>) => void;
}

const Section7: React.FC<Props> = ({ formData, updateFormData }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Restrictions</h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-4">
              Do you wish to put restrictions on your Agent?
            </label>
            
            <div className="space-y-3">
              <label className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="hasRestrictions"
                  checked={formData.hasRestrictions === true}
                  onChange={() => updateFormData({ hasRestrictions: true })}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                />
                <span className="text-sm text-gray-700">YES</span>
              </label>
              
              <label className="flex items-center space-x-3 p-3 border-2 border-primary-500 bg-primary-50 rounded-md">
                <input
                  type="radio"
                  name="hasRestrictions"
                  checked={formData.hasRestrictions === false}
                  onChange={() => updateFormData({ hasRestrictions: false })}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                />
                <span className="text-sm font-medium text-gray-800">NO</span>
              </label>
            </div>
          </div>

          {formData.hasRestrictions && (
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">
                Select the restrictions you wish to put on your Agent:
              </label>
              
              <div className="space-y-3">
                <label className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    checked={formData.restrictionType === 'independent_living'}
                    onChange={(e) => updateFormData({ 
                      restrictionType: e.target.checked ? 'independent_living' : '' 
                    })}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded mt-1"
                  />
                  <span className="text-sm text-gray-700">
                    I wish to live independently as long as possible and would like my money to be spent for that purpose.
                  </span>
                </label>
                
                <label className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    checked={formData.restrictionType === 'investment_restriction'}
                    onChange={(e) => updateFormData({ 
                      restrictionType: e.target.checked ? 'investment_restriction' : '' 
                    })}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded mt-1"
                  />
                  <span className="text-sm text-gray-700">
                    I restrict the types of investments my Agent can make with my money to only government issued savings bonds.
                  </span>
                </label>
                
                <label className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    checked={formData.restrictionType === 'custom'}
                    onChange={(e) => updateFormData({ 
                      restrictionType: e.target.checked ? 'custom' : '' 
                    })}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded mt-1"
                  />
                  <span className="text-sm text-gray-700">
                    I wish to create a customized restriction.
                  </span>
                </label>
              </div>

              {!formData.restrictionType && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
                  <p className="text-sm text-red-600">
                    Please select one of the available restrictions
                  </p>
                </div>
              )}

              {formData.restrictionType === 'custom' && (
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Describe your custom restriction:
                  </label>
                  <textarea
                    value={formData.customRestriction || ''}
                    onChange={(e) => updateFormData({ customRestriction: e.target.value })}
                    placeholder="Enter your custom restriction details..."
                    rows={4}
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

export default Section7;
