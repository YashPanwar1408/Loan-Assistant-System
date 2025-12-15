import { useState, useCallback } from 'react';
import { 
  Message, 
  LoanApplication, 
  ConversationStep,
  SanctionLetter 
} from '@/types/loan';
import {
  verifyKYC,
  performCreditCheck,
  runUnderwriting,
  generateSanctionLetter,
  downloadPDF
} from '@/services/loanService';

const generateId = () => Math.random().toString(36).substring(2, 15) + Date.now().toString(36);

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const useLoanChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentStep, setCurrentStep] = useState<ConversationStep>('GREETING');
  const [application, setApplication] = useState<LoanApplication>({
    sessionId: generateId(),
    loanAmount: null,
    tenureMonths: null,
    employmentType: null,
    monthlySalary: null,
    phoneNumber: null,
    pan: null,
    customerName: null
  });
  const [isTyping, setIsTyping] = useState(false);
  const [sanctionLetter, setSanctionLetter] = useState<SanctionLetter | null>(null);

  const addMessage = useCallback((type: 'user' | 'bot', content: string, actions?: Message['actions']) => {
    setMessages(prev => [...prev, {
      id: generateId(),
      type,
      content,
      timestamp: new Date(),
      actions
    }]);
  }, []);

  const addBotMessage = useCallback(async (content: string, actions?: Message['actions']) => {
    setIsTyping(true);
    await delay(800 + Math.random() * 600);
    setIsTyping(false);
    addMessage('bot', content, actions);
  }, [addMessage]);

  const startConversation = useCallback(async () => {
    await addBotMessage(
      "👋 Hi! I'm your Personal Loan Assistant. I can help you apply for a personal loan in just a few minutes. How can I assist you today?"
    );
    setCurrentStep('ASK_INTENT');
  }, [addBotMessage]);

  const processUserInput = useCallback(async (input: string) => {
    const trimmedInput = input.trim();
    addMessage('user', trimmedInput);

    switch (currentStep) {
      case 'ASK_INTENT': {
        const loanKeywords = ['loan', 'borrow', 'credit', 'money', 'personal loan', 'need', 'want', 'apply'];
        const hasLoanIntent = loanKeywords.some(keyword => 
          trimmedInput.toLowerCase().includes(keyword)
        );

        if (hasLoanIntent) {
          await addBotMessage(
            "Great! I'd be happy to help you with a personal loan. Let me collect some information to check your eligibility.\n\n💰 **What loan amount are you looking for?**\n\n_(Enter amount in rupees, e.g., 500000)_"
          );
          setCurrentStep('ASK_LOAN_AMOUNT');
        } else {
          await addBotMessage(
            "I'm specifically designed to help with personal loan applications. Would you like to apply for a personal loan? Just say 'I want a personal loan' to get started!"
          );
        }
        break;
      }

      case 'ASK_LOAN_AMOUNT': {
        const amount = parseInt(trimmedInput.replace(/[^\d]/g, ''));
        if (isNaN(amount) || amount < 10000) {
          await addBotMessage("Please enter a valid loan amount (minimum ₹10,000). For example: 500000");
          return;
        }
        if (amount > 5000000) {
          await addBotMessage("The maximum loan amount is ₹50,00,000. Please enter a lower amount.");
          return;
        }

        setApplication(prev => ({ ...prev, loanAmount: amount }));
        await addBotMessage(
          `Got it! You're looking for a loan of **₹${amount.toLocaleString('en-IN')}**.\n\n📅 **For how many months would you like to repay?**\n\n_(Choose between 6 to 60 months)_`
        );
        setCurrentStep('ASK_TENURE');
        break;
      }

      case 'ASK_TENURE': {
        const tenure = parseInt(trimmedInput.replace(/[^\d]/g, ''));
        if (isNaN(tenure) || tenure < 6 || tenure > 60) {
          await addBotMessage("Please enter a valid tenure between 6 and 60 months.");
          return;
        }

        setApplication(prev => ({ ...prev, tenureMonths: tenure }));
        await addBotMessage(
          `Perfect! Tenure set to **${tenure} months**.\n\n💼 **What is your employment type?**\n\n_(Salaried / Self-employed / Contract / Business)_`
        );
        setCurrentStep('ASK_EMPLOYMENT');
        break;
      }

      case 'ASK_EMPLOYMENT': {
        const empTypes = ['salaried', 'self-employed', 'contract', 'business', 'self employed'];
        const empType = empTypes.find(t => trimmedInput.toLowerCase().includes(t));
        
        if (!empType) {
          await addBotMessage("Please specify your employment type: Salaried, Self-employed, Contract, or Business.");
          return;
        }

        setApplication(prev => ({ ...prev, employmentType: empType }));
        await addBotMessage(
          `Noted! You're **${empType}**.\n\n💵 **What is your monthly income/salary?**\n\n_(Enter amount in rupees)_`
        );
        setCurrentStep('ASK_SALARY');
        break;
      }

      case 'ASK_SALARY': {
        const salary = parseInt(trimmedInput.replace(/[^\d]/g, ''));
        if (isNaN(salary) || salary < 10000) {
          await addBotMessage("Please enter a valid monthly salary (minimum ₹10,000).");
          return;
        }

        setApplication(prev => ({ ...prev, monthlySalary: salary }));
        await addBotMessage(
          `Thank you! Monthly income: **₹${salary.toLocaleString('en-IN')}**.\n\n📱 **What is your mobile number?**\n\n_(10-digit Indian mobile number)_`
        );
        setCurrentStep('ASK_PHONE');
        break;
      }

      case 'ASK_PHONE': {
        const phone = trimmedInput.replace(/[^\d]/g, '').slice(-10);
        if (phone.length !== 10) {
          await addBotMessage("Please enter a valid 10-digit mobile number.");
          return;
        }

        setApplication(prev => ({ ...prev, phoneNumber: phone }));
        await addBotMessage(
          `Mobile verified: **${phone}**.\n\n🆔 **Finally, please provide your PAN number.**\n\n_(Format: ABCDE1234F)_`
        );
        setCurrentStep('ASK_PAN');
        break;
      }

      case 'ASK_PAN': {
        const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
        const pan = trimmedInput.toUpperCase().trim();
        
        if (!panRegex.test(pan)) {
          await addBotMessage("Please enter a valid PAN number in format ABCDE1234F.");
          return;
        }

        setApplication(prev => ({ ...prev, pan }));
        await addBotMessage("Perfect! I have all your details. Let me verify your information...");
        setCurrentStep('VERIFY_KYC');
        
        // Run KYC
        await delay(1500);
        const kycResult = verifyKYC(application.phoneNumber || '', pan);
        
        const updatedApp = { ...application, pan, customerName: kycResult.customerName };
        setApplication(updatedApp);
        
        await addBotMessage(`✅ ${kycResult.message}\n\nNow checking your credit score...`);
        setCurrentStep('CREDIT_CHECK');
        
        // Run Credit Check
        await delay(2000);
        const creditResult = performCreditCheck(pan);
        
        await addBotMessage(
          `📊 **Credit Bureau Report**\n\n• Credit Score: **${creditResult.creditScore}**\n• Risk Band: **${creditResult.riskBand}**\n\nProcessing your loan application...`
        );
        setCurrentStep('UNDERWRITING');
        
        // Run Underwriting
        await delay(2000);
        const underwritingResult = runUnderwriting(
          updatedApp.loanAmount || 0,
          updatedApp.monthlySalary || 0,
          creditResult.creditScore
        );
        
        if (underwritingResult.decision === 'APPROVED') {
          const sanction = generateSanctionLetter(updatedApp, underwritingResult);
          setSanctionLetter(sanction);
          
          await addBotMessage(
            `🎉 **CONGRATULATIONS!**\n\nYour personal loan has been **APPROVED**!\n\n📋 **Loan Details:**\n• Approved Amount: **₹${sanction.approvedAmount.toLocaleString('en-IN')}**\n• Tenure: **${sanction.tenureMonths} months**\n• Interest Rate: **${sanction.interestRate}%** p.a.\n• Monthly EMI: **₹${sanction.emi.toLocaleString('en-IN')}**\n• Reference: **${sanction.referenceNumber}**\n\n${underwritingResult.reason}\n\n📄 Your sanction letter is ready!`,
            [{
              label: '📥 Download Sanction Letter',
              type: 'download',
              action: () => downloadPDF(sanction)
            }]
          );
          setCurrentStep('APPROVED');
        } else {
          await addBotMessage(
            `😔 **Application Update**\n\nWe regret to inform you that we are unable to approve your loan application at this time.\n\n**Reason:** ${underwritingResult.reason}\n\n**What you can do:**\n• Improve your credit score\n• Consider a lower loan amount\n• Apply again after 6 months\n\nThank you for considering us. Is there anything else I can help you with?`
          );
          setCurrentStep('REJECTED');
        }
        break;
      }

      case 'APPROVED':
      case 'REJECTED': {
        if (sanctionLetter && (trimmedInput.toLowerCase().includes('download') || trimmedInput.toLowerCase().includes('letter'))) {
          downloadPDF(sanctionLetter);
          await addBotMessage("I've initiated the download of your sanction letter. Is there anything else you need?");
        } else if (trimmedInput.toLowerCase().includes('new') || trimmedInput.toLowerCase().includes('another') || trimmedInput.toLowerCase().includes('restart')) {
          setApplication({
            sessionId: generateId(),
            loanAmount: null,
            tenureMonths: null,
            employmentType: null,
            monthlySalary: null,
            phoneNumber: null,
            pan: null,
            customerName: null
          });
          setSanctionLetter(null);
          await addBotMessage(
            "Sure! Let's start a new application.\n\n💰 **What loan amount are you looking for?**"
          );
          setCurrentStep('ASK_LOAN_AMOUNT');
        } else {
          await addBotMessage(
            "Thank you for using our loan assistant! If you'd like to start a new application, just say 'new application'."
          );
        }
        break;
      }

      default:
        await addBotMessage("I'm sorry, something went wrong. Let me restart the conversation.");
        setCurrentStep('GREETING');
        await startConversation();
    }
  }, [currentStep, application, sanctionLetter, addMessage, addBotMessage, startConversation]);

  return {
    messages,
    isTyping,
    currentStep,
    application,
    sanctionLetter,
    startConversation,
    processUserInput
  };
};
