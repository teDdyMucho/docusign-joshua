import React from 'react';
import { POAFormData } from '../types';

interface Props {
  formData: POAFormData;
  updateFormData: (updates: Partial<POAFormData>) => void;
}

const Section6: React.FC<Props> = ({ formData, updateFormData }) => {
  const updateSpecificPowers = (power: keyof typeof formData.specificPowers, value: boolean) => {
    updateFormData({
      specificPowers: {
        ...formData.specificPowers,
        [power]: value
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Agent Powers</h2>
        <h3 className="text-lg text-gray-700 mb-6">(General Authority)</h3>
        
        <div className="space-y-6">
          <div>
            <p className="text-sm text-gray-700 mb-6">
              The power to act on your behalf will be granted in these specific areas:
            </p>
            
            <div className="space-y-6">
              {/* Business & Real Estate Powers */}
              <div>
                <h4 className="text-base font-medium text-gray-800 mb-4">Business & Real Estate Powers</h4>
                <div className="space-y-3">
                  {[
                    { key: 'realEstate', label: 'Real Estate Transactions' },
                    { key: 'personalProperty', label: 'Maintain Property and Make Investments' },
                    { key: 'banking', label: 'Banking Transactions' },
                    { key: 'business', label: 'Business Operating Transactions' },
                    { key: 'insurance', label: 'Insurance Transactions' },
                    { key: 'litigation', label: 'Claims and Litigation Matters' }
                  ].map((power) => (
                    <label key={power.key} className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={Boolean(formData.specificPowers[power.key as keyof typeof formData.specificPowers])}
                        onChange={(e) => updateSpecificPowers(power.key as keyof typeof formData.specificPowers, e.target.checked)}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="text-sm text-gray-700">{power.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Government Powers */}
              <div>
                <h4 className="text-base font-medium text-gray-800 mb-4">Government Powers</h4>
                <div className="space-y-3">
                  {[
                    { key: 'tax', label: 'Tax Matters' },
                    { key: 'benefits', label: 'Government Benefits' },
                    { key: 'retirement', label: 'Retirement Benefit Transactions' }
                  ].map((power) => (
                    <label key={power.key} className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={Boolean(formData.specificPowers[power.key as keyof typeof formData.specificPowers])}
                        onChange={(e) => updateSpecificPowers(power.key as keyof typeof formData.specificPowers, e.target.checked)}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="text-sm text-gray-700">{power.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Family & Estate Powers */}
              <div>
                <h4 className="text-base font-medium text-gray-800 mb-4">Family & Estate Powers</h4>
                <div className="space-y-3">
                  {[
                    { key: 'familyCare', label: 'Family Care' },
                    { key: 'personalProperty', label: 'Chattel and Goods Transactions (Tangible Personal Property Transactions)' },
                    { key: 'estate', label: 'Estate Transactions' },
                    { key: 'gifts', label: 'Living Trust Transactions' },
                    { key: 'gifts', label: 'Gift Transactions' },
                    { key: 'professionals', label: 'Employ Required Professionals' }
                  ].map((power, index) => (
                    <label key={`${power.key}-${index}`} className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={Boolean(formData.specificPowers[power.key as keyof typeof formData.specificPowers])}
                        onChange={(e) => updateSpecificPowers(power.key as keyof typeof formData.specificPowers, e.target.checked)}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      />
                      <span className="text-sm text-gray-700">{power.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section6;
