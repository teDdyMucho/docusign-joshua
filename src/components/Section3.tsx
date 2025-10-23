import React from 'react';
import { POAFormData } from '../types';

interface Props {
  formData: POAFormData;
  updateFormData: (updates: Partial<POAFormData>) => void;
}

const Section3: React.FC<Props> = ({ formData, updateFormData }) => {
  const updatePrincipal = (field: string, value: string) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      if (parent === 'address') {
        updateFormData({
          principal: {
            ...formData.principal,
            address: {
              ...formData.principal.address,
              [child]: value
            }
          }
        });
      } else if (parent === 'contactInfo') {
        updateFormData({
          principal: {
            ...formData.principal,
            contactInfo: {
              ...formData.principal.contactInfo,
              [child]: value
            }
          }
        });
      }
    } else {
      updateFormData({
        principal: {
          ...formData.principal,
          [field]: value
        }
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Create Your Power of Attorney</h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-4">
              Who is granting this Power of Attorney?
            </label>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">Name:</label>
                <input
                  type="text"
                  value={formData.principal.fullName}
                  onChange={(e) => updatePrincipal('fullName', e.target.value)}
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
                    value={formData.principal.address.street}
                    onChange={(e) => updatePrincipal('address.street', e.target.value)}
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
                  value={formData.principal.address.city}
                  onChange={(e) => updatePrincipal('address.city', e.target.value)}
                  placeholder=""
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-2">State:</label>
                <select
                  value={formData.principal.address.state}
                  onChange={(e) => updatePrincipal('address.state', e.target.value)}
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
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section3;
