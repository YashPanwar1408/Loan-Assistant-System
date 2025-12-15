export interface LoanApplication {
  sessionId: string;
  loanAmount: number | null;
  tenureMonths: number | null;
  employmentType: string | null;
  monthlySalary: number | null;
  phoneNumber: string | null;
  pan: string | null;
  customerName: string | null;
}

export interface KYCResult {
  verified: boolean;
  customerName: string | null;
  message: string;
}

export interface CreditCheckResult {
  creditScore: number;
  riskBand: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface UnderwritingResult {
  decision: 'APPROVED' | 'REJECTED';
  approvedAmount: number;
  interestRate: number;
  reason: string;
}

export interface SanctionLetter {
  referenceNumber: string;
  customerName: string;
  approvedAmount: number;
  tenureMonths: number;
  interestRate: number;
  sanctionDate: string;
  emi: number;
}

export interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  actions?: MessageAction[];
}

export interface MessageAction {
  label: string;
  type: 'download' | 'link' | 'button';
  action: () => void;
}

export type ConversationStep = 
  | 'GREETING'
  | 'ASK_INTENT'
  | 'ASK_LOAN_AMOUNT'
  | 'ASK_TENURE'
  | 'ASK_EMPLOYMENT'
  | 'ASK_SALARY'
  | 'ASK_PHONE'
  | 'ASK_PAN'
  | 'VERIFY_KYC'
  | 'CREDIT_CHECK'
  | 'UNDERWRITING'
  | 'GENERATE_SANCTION'
  | 'APPROVED'
  | 'REJECTED'
  | 'COMPLETED';
