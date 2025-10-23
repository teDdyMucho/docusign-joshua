import React from 'react';
import { POAFormData } from '../types';

interface Props {
  formData: POAFormData;
  updateFormData: (updates: Partial<POAFormData>) => void;
}

const Section11: React.FC<Props> = ({ formData, updateFormData }) => {
  return (
    <div className="space-y-6">
      <div className="bg-white">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Signing Details</h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-4">
              When will the document be signed?
            </label>
            
            <div className="space-y-3">
              <label className="flex items-center space-x-3 p-3 border-2 border-primary-500 bg-primary-50 rounded-md">
                <input
                  type="radio"
                  name="signingDateKnown"
                  checked={formData.signingDateKnown === false}
                  onChange={() => updateFormData({ signingDateKnown: false })}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                />
                <span className="text-sm font-medium text-gray-800">Unsure</span>
              </label>
              
              <label className="flex items-center space-x-3 p-3 border border-gray-300 bg-gray-50 rounded-md">
                <input
                  type="radio"
                  name="signingDateKnown"
                  checked={formData.signingDateKnown === true}
                  onChange={() => updateFormData({ signingDateKnown: true })}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                />
                <span className="text-sm text-gray-700">Specify date</span>
              </label>
            </div>

            {formData.signingDateKnown && (
              <div className="mt-4">
                <input
                  type="date"
                  value={formData.signingDate}
                  onChange={(e) => updateFormData({ signingDate: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-4">
              Where will you sign the document?
            </label>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">City/Town:</label>
                <input
                  type="text"
                  value={formData.signingLocation.city}
                  onChange={(e) => updateFormData({
                    signingLocation: {
                      ...formData.signingLocation,
                      city: e.target.value
                    }
                  })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-2">State:</label>
                <select
                  value={formData.signingLocation.state}
                  onChange={(e) => updateFormData({
                    signingLocation: {
                      ...formData.signingLocation,
                      state: e.target.value
                    }
                  })}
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

          {/* Completion notice */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-medium text-green-800">Questionnaire Complete</h3>
                <p className="text-sm text-green-700 mt-2">
                  You have completed all sections of the Power of Attorney questionnaire. Please review your answers before finalizing the document.
                </p>
                <div className="mt-4 space-y-2">
                  <p className="text-sm font-medium text-green-800">Next Steps:</p>
                  <ul className="text-sm text-green-700 list-disc list-inside space-y-1">
                    <li>Review all sections for accuracy and completeness</li>
                    <li>Consult with an attorney if you have questions about your choices</li>
                    <li>Ensure proper execution with witnesses and/or notarization as required by your state</li>
                    <li>Distribute copies to relevant parties and institutions</li>
                    <li>Store the original document in a secure location</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Legal disclaimer */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <p className="text-xs text-gray-600">
              <strong>Legal Disclaimer:</strong> This questionnaire is for informational purposes only and does not constitute legal advice. 
              The laws governing Powers of Attorney vary by state, and you should consult with a qualified attorney in your jurisdiction 
              to ensure your document meets all legal requirements and properly reflects your intentions. The creators of this form 
              are not responsible for any legal consequences resulting from the use of this questionnaire.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section11;
