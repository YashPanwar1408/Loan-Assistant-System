import { useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useLoanChat } from '@/hooks/useLoanChat';
import { ChatBubble } from './ChatBubble';
import { ChatInput } from './ChatInput';
import { TypingIndicator } from './TypingIndicator';
import { CreditCard, Shield, FileText, CheckCircle } from 'lucide-react';

export const ChatWindow = () => {
  const { 
    messages, 
    isTyping, 
    currentStep,
    startConversation, 
    processUserInput 
  } = useLoanChat();
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const hasStarted = useRef(false);

  useEffect(() => {
    if (!hasStarted.current) {
      hasStarted.current = true;
      startConversation();
    }
  }, [startConversation]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const getStepInfo = () => {
    switch (currentStep) {
      case 'ASK_LOAN_AMOUNT':
      case 'ASK_TENURE':
      case 'ASK_EMPLOYMENT':
      case 'ASK_SALARY':
        return { icon: CreditCard, label: 'Loan Details', color: 'text-primary' };
      case 'ASK_PHONE':
      case 'ASK_PAN':
        return { icon: Shield, label: 'Verification', color: 'text-accent' };
      case 'VERIFY_KYC':
      case 'CREDIT_CHECK':
      case 'UNDERWRITING':
        return { icon: FileText, label: 'Processing', color: 'text-muted-foreground' };
      case 'APPROVED':
        return { icon: CheckCircle, label: 'Approved', color: 'text-success' };
      default:
        return null;
    }
  };

  const stepInfo = getStepInfo();

  return (
    <div className="flex flex-col h-[600px] max-h-[80vh] bg-card rounded-2xl shadow-elevated overflow-hidden border border-border/50">
      {/* Header */}
      <div className="bg-primary px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
            <CreditCard className="w-5 h-5 text-accent-foreground" />
          </div>
          <div>
            <h2 className="text-primary-foreground font-semibold text-sm">
              Loan Assistant
            </h2>
            <p className="text-primary-foreground/70 text-xs">
              Always here to help
            </p>
          </div>
        </div>
        
        {stepInfo && (
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-foreground/10 ${stepInfo.color}`}>
            <stepInfo.icon className="w-3.5 h-3.5 text-primary-foreground/80" />
            <span className="text-xs font-medium text-primary-foreground/80">
              {stepInfo.label}
            </span>
          </div>
        )}
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin bg-gradient-to-b from-muted/30 to-background">
        {messages.map((message) => (
          <ChatBubble key={message.id} message={message} />
        ))}
        
        <AnimatePresence>
          {isTyping && <TypingIndicator />}
        </AnimatePresence>
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <ChatInput 
        onSend={processUserInput} 
        disabled={isTyping}
        placeholder={isTyping ? "Please wait..." : "Type your response..."}
      />
    </div>
  );
};
