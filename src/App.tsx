import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import { POAFormData } from './types';
import Section1 from './components/Section1';
import Section2 from './components/Section2';
import Section3 from './components/Section3';
import Section4 from './components/Section4';
import Section5 from './components/Section5';
import Section6 from './components/Section6';
import Section7 from './components/Section7';
import Section8 from './components/Section8';
import Section9 from './components/Section9';
import Section10 from './components/Section10';
import Section11 from './components/Section11';

const initialFormData: POAFormData = {
  jurisdiction: '',
  isSpringing: false,
  springingTrigger: '',
  principal: {
    fullName: '',
    address: { street: '', city: '', state: '', zipCode: '' },
    contactInfo: { phone: '', email: '' }
  },
  agents: [],
  agentOperation: 'agree',
  generalAuthority: false,
  specificPowers: {
    realEstate: false,
    banking: false,
    business: false,
    insurance: false,
    litigation: false,
    tax: false,
    benefits: false,
    retirement: false,
    familyCare: false,
    personalProperty: false,
    estate: false,
    gifts: false,
    charitable: false,
    professionals: false,
    specificProperty: false,
    specificAccount: false
  },
  hasRestrictions: false,
  restrictionType: '',
  compensationType: '',
  agentCanCoOwn: false,
  agentCanBenefit: false,
  agentCanDelegate: false,
  agentAsGuardian: false,
  requireFinancialStatements: false,
  reportingFrequency: '',
  marginSize: '1_inch',
  signingDate: '',
  signingDateKnown: false,
  signingLocation: { city: '', state: '' }
};

const sections = [
  { id: 1, title: 'Governing Law', component: Section1 },
  { id: 2, title: 'Springing Power of Attorney', component: Section2 },
  { id: 3, title: 'Create Your Power of Attorney', component: Section3 },
  { id: 4, title: 'Agents', component: Section4 },
  { id: 5, title: 'Agent Powers (General Authority)', component: Section5 },
  { id: 6, title: 'Agent Powers (Specific Areas)', component: Section6 },
  { id: 7, title: 'Restrictions', component: Section7 },
  { id: 8, title: 'Agent Compensation', component: Section8 },
  { id: 9, title: 'Other Agent Issues', component: Section9 },
  { id: 10, title: 'Document Margin Size', component: Section10 },
  { id: 11, title: 'Signing Details', component: Section11 }
];

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<POAFormData>(initialFormData);

  const updateFormData = (updates: Partial<POAFormData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const nextStep = () => {
    if (currentStep < sections.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const CurrentComponent = sections[currentStep - 1].component;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center space-x-3">
            <FileText className="h-8 w-8 text-primary-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Power of Attorney Questionnaire</h1>
              <p className="text-gray-600">Estate Planning Document</p>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              Step {currentStep} of {sections.length}
            </span>
            <span className="text-sm text-gray-500">
              {Math.round((currentStep / sections.length) * 100)}% Complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / sections.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Step Navigation */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex items-center space-x-4 overflow-x-auto">
            {sections.map((section, index) => (
              <button
                key={section.id}
                onClick={() => setCurrentStep(section.id)}
                className={`flex-shrink-0 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  currentStep === section.id
                    ? 'bg-primary-100 text-primary-700'
                    : currentStep > section.id
                    ? 'text-green-600 hover:text-green-700'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <span className="mr-2">{section.id}.</span>
                {section.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Section {currentStep}: {sections[currentStep - 1].title}
            </h2>
          </div>

          <CurrentComponent 
            formData={formData} 
            updateFormData={updateFormData} 
          />

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md font-medium transition-colors ${
                currentStep === 1
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>

            <button
              onClick={nextStep}
              disabled={currentStep === sections.length}
              className={`flex items-center space-x-2 px-6 py-2 rounded-md font-medium transition-colors ${
                currentStep === sections.length
                  ? 'bg-green-600 text-white hover:bg-green-700'
                  : 'bg-primary-600 text-white hover:bg-primary-700'
              }`}
            >
              <span>{currentStep === sections.length ? 'Complete' : 'Next'}</span>
              {currentStep < sections.length && <ChevronRight className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
