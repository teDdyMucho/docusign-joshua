export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface ContactInfo {
  phone?: string;
  email?: string;
}

export interface Person {
  fullName: string;
  address: Address;
  contactInfo?: ContactInfo;
}

export interface PowerGranted {
  realEstate: boolean;
  banking: boolean;
  business: boolean;
  insurance: boolean;
  litigation: boolean;
  tax: boolean;
  benefits: boolean;
  retirement: boolean;
  familyCare: boolean;
  personalProperty: boolean;
  estate: boolean;
  gifts: boolean;
  charitable: boolean;
  professionals: boolean;
  specificProperty: boolean;
  specificPropertyAddress?: string;
  specificAccount: boolean;
  specificAccountDetails?: string;
}

export interface Witness {
  name: string;
  address: Address;
  signature?: string;
}

export interface NotaryInfo {
  name: string;
  commission: string;
  date: string;
}

export interface POAFormData {
  // Section 1: Governing Law
  jurisdiction: string;

  // Section 2: Springing Power of Attorney
  isSpringing: boolean;
  springingTrigger: 'incapacitated' | 'specific_date' | '';
  springingDate?: string;

  // Section 3: Principal (Create Your Power of Attorney)
  principal: Person;

  // Section 4: Agents
  agents: Person[];
  agentOperation: 'agree' | 'independent';

  // Section 5: Agent Powers (General Authority)
  generalAuthority: boolean;

  // Section 6: Agent Powers (Specific Areas)
  specificPowers: PowerGranted;

  // Section 7: Restrictions
  hasRestrictions: boolean;
  restrictionType: 'independent_living' | 'investment_restriction' | 'custom' | '';
  customRestriction?: string;

  // Section 8: Agent Compensation
  compensationType: 'out_of_pocket' | 'rate_set_by_law' | 'specify' | '';
  compensationDescription?: string;

  // Section 9: Other Agent Issues
  agentCanCoOwn: boolean;
  agentCanBenefit: boolean;
  agentCanDelegate: boolean;
  agentAsGuardian: boolean;
  requireFinancialStatements: boolean;
  reportingFrequency: 'every_6_months' | 'yearly' | '';
  reportRecipient?: Person;

  // Section 10: Document Margin Size
  marginSize: '1_inch' | '1.5_inch' | '2_inch';

  // Section 11: Signing Details
  signingDate: string;
  signingDateKnown: boolean;
  signingLocation: {
    city: string;
    state: string;
  };
}
