import { jsPDF } from 'jspdf';
import { 
  KYCResult, 
  CreditCheckResult, 
  UnderwritingResult, 
  SanctionLetter,
  LoanApplication 
} from '@/types/loan';
import { findCustomerByPhone, findCustomerByPan } from '@/data/mockCrm';

export const verifyKYC = (phone: string, pan: string): KYCResult => {
  const customerByPhone = findCustomerByPhone(phone);
  const customerByPan = findCustomerByPan(pan);
  
  if (customerByPhone && customerByPan && customerByPhone.id === customerByPan.id) {
    return {
      verified: true,
      customerName: customerByPhone.name,
      message: `KYC Verified! Welcome back, ${customerByPhone.name}.`
    };
  }
  
  if (customerByPhone || customerByPan) {
    const customer = customerByPhone || customerByPan;
    return {
      verified: true,
      customerName: customer!.name,
      message: `KYC Verified! Welcome, ${customer!.name}.`
    };
  }
  
  // For demo purposes, allow new customers too
  return {
    verified: true,
    customerName: null,
    message: "KYC verification completed. Proceeding as new customer."
  };
};

export const performCreditCheck = (pan: string): CreditCheckResult => {
  const lastChar = pan.toUpperCase().slice(-1);
  
  let creditScore: number;
  let riskBand: 'LOW' | 'MEDIUM' | 'HIGH';
  
  if (lastChar === 'A') {
    creditScore = 750 + Math.floor(Math.random() * 50);
    riskBand = 'LOW';
  } else if (lastChar === 'B') {
    creditScore = 680 + Math.floor(Math.random() * 40);
    riskBand = 'MEDIUM';
  } else {
    creditScore = 610 + Math.floor(Math.random() * 60);
    riskBand = 'HIGH';
  }
  
  return { creditScore, riskBand };
};

export const runUnderwriting = (
  requestedAmount: number,
  salary: number,
  creditScore: number
): UnderwritingResult => {
  // Rule 1: High credit score with good salary - Full approval
  if (creditScore >= 700 && salary >= 25000) {
    return {
      decision: 'APPROVED',
      approvedAmount: requestedAmount,
      interestRate: 10.5,
      reason: 'Excellent credit profile. Full loan amount approved.'
    };
  }
  
  // Rule 2: Medium credit score with decent salary - Partial approval
  if (creditScore >= 650 && creditScore < 700 && salary >= 20000) {
    const approvedAmount = Math.round(requestedAmount * 0.7);
    return {
      decision: 'APPROVED',
      approvedAmount,
      interestRate: 13.5,
      reason: `Based on your credit profile, we can approve ₹${approvedAmount.toLocaleString('en-IN')} (70% of requested amount).`
    };
  }
  
  // Rule 3: Good score but lower salary - Reduced amount based on salary
  if (creditScore >= 700 && salary >= 15000 && salary < 25000) {
    const maxEligible = salary * 24; // 2 years salary
    const approvedAmount = Math.min(requestedAmount, maxEligible);
    return {
      decision: 'APPROVED',
      approvedAmount,
      interestRate: 12.0,
      reason: `Approved for ₹${approvedAmount.toLocaleString('en-IN')} based on income eligibility.`
    };
  }
  
  // Rule 4: Rejection
  return {
    decision: 'REJECTED',
    approvedAmount: 0,
    interestRate: 0,
    reason: 'Unfortunately, we cannot approve your loan at this time. This may be due to credit score or income criteria not being met. Please try again after 6 months.'
  };
};

export const calculateEMI = (principal: number, ratePerAnnum: number, tenureMonths: number): number => {
  const monthlyRate = ratePerAnnum / 12 / 100;
  const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths) / 
              (Math.pow(1 + monthlyRate, tenureMonths) - 1);
  return Math.round(emi);
};

export const generateSanctionLetter = (
  application: LoanApplication,
  underwritingResult: UnderwritingResult
): SanctionLetter => {
  const referenceNumber = `SL${Date.now().toString().slice(-8)}${Math.random().toString(36).slice(-4).toUpperCase()}`;
  const sanctionDate = new Date().toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  const emi = calculateEMI(
    underwritingResult.approvedAmount,
    underwritingResult.interestRate,
    application.tenureMonths || 12
  );
  
  return {
    referenceNumber,
    customerName: application.customerName || 'Valued Customer',
    approvedAmount: underwritingResult.approvedAmount,
    tenureMonths: application.tenureMonths || 12,
    interestRate: underwritingResult.interestRate,
    sanctionDate,
    emi
  };
};

export const generatePDF = (sanction: SanctionLetter): Blob => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  
  // Header
  doc.setFillColor(26, 54, 93);
  doc.rect(0, 0, pageWidth, 35, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text('PERSONAL LOAN SANCTION LETTER', pageWidth / 2, 22, { align: 'center' });
  
  // Reference and Date
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Reference No: ${sanction.referenceNumber}`, 20, 50);
  doc.text(`Date: ${sanction.sanctionDate}`, pageWidth - 20, 50, { align: 'right' });
  
  // Horizontal line
  doc.setDrawColor(218, 165, 32);
  doc.setLineWidth(0.5);
  doc.line(20, 55, pageWidth - 20, 55);
  
  // Greeting
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text(`Dear ${sanction.customerName},`, 20, 70);
  
  // Body text
  const bodyText = `We are pleased to inform you that your personal loan application has been approved. Please find below the details of your sanctioned loan:`;
  doc.setFontSize(11);
  const splitBody = doc.splitTextToSize(bodyText, pageWidth - 40);
  doc.text(splitBody, 20, 82);
  
  // Loan Details Box
  doc.setFillColor(245, 245, 245);
  doc.roundedRect(20, 100, pageWidth - 40, 70, 3, 3, 'F');
  
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(26, 54, 93);
  doc.text('LOAN DETAILS', pageWidth / 2, 115, { align: 'center' });
  
  // Details
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(0, 0, 0);
  
  const details = [
    ['Sanctioned Amount:', `₹ ${sanction.approvedAmount.toLocaleString('en-IN')}`],
    ['Loan Tenure:', `${sanction.tenureMonths} months`],
    ['Rate of Interest:', `${sanction.interestRate}% per annum`],
    ['Monthly EMI:', `₹ ${sanction.emi.toLocaleString('en-IN')}`]
  ];
  
  let yPos = 130;
  details.forEach(([label, value]) => {
    doc.setFont('helvetica', 'bold');
    doc.text(label, 30, yPos);
    doc.setFont('helvetica', 'normal');
    doc.text(value, 100, yPos);
    yPos += 10;
  });
  
  // Terms
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  const terms = [
    '• This sanction letter is valid for 30 days from the date of issue.',
    '• Loan disbursement is subject to completion of documentation.',
    '• Interest rate is subject to change based on RBI guidelines.',
    '• Prepayment charges may apply as per bank policy.'
  ];
  
  yPos = 190;
  doc.text('Terms & Conditions:', 20, yPos);
  yPos += 10;
  terms.forEach(term => {
    doc.text(term, 25, yPos);
    yPos += 7;
  });
  
  // Footer
  doc.setFillColor(26, 54, 93);
  doc.rect(0, 270, pageWidth, 27, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(9);
  doc.text('This is a system-generated document for demonstration purposes.', pageWidth / 2, 280, { align: 'center' });
  doc.text('Digital Personal Loan Sales Assistant | Hackathon Demo', pageWidth / 2, 287, { align: 'center' });
  
  return doc.output('blob');
};

export const downloadPDF = (sanction: SanctionLetter): void => {
  const blob = generatePDF(sanction);
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Sanction_Letter_${sanction.referenceNumber}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
