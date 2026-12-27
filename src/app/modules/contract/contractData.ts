export interface ContractData {
  contractNumber: string;
  contractDate: string;
  technicianName:string;
  companyAName: string;
  companyARegistrationNo: string;
  companyANationalId: string;
  companyARepresentative: string;
  companyAPosition: string;
  companyAAddress: string;

  companyBName: string;
  companyBRegistrationNo: string;
  companyBNationalId: string;
  companyBRepresentative: string;
  companyBPosition: string;
  companyBAddress: string;

  contractSubject: string;

  startDate: string;
  endDate: string;

  contractAmount: string;
  paymentTerms: string;

  copiesCount: number;
}