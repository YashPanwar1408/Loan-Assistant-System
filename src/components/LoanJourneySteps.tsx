import { motion } from 'framer-motion';
import { MessageSquare, User, Search, FileCheck, Download } from 'lucide-react';

const steps = [
  { icon: MessageSquare, label: 'Start Chat', description: 'Express your loan interest' },
  { icon: User, label: 'Provide Details', description: 'Share your information' },
  { icon: Search, label: 'KYC & Credit', description: 'Instant verification' },
  { icon: FileCheck, label: 'Get Decision', description: 'Approval in seconds' },
  { icon: Download, label: 'Download Letter', description: 'Get sanction PDF' },
];

export const LoanJourneySteps = () => {
  return (
    <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
      {steps.map((step, index) => (
        <motion.div
          key={step.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.4 }}
          className="flex items-center gap-3"
        >
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-2 border-2 border-primary/20">
              <step.icon className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xs font-semibold text-foreground">{step.label}</span>
            <span className="text-[10px] text-muted-foreground max-w-[80px]">{step.description}</span>
          </div>
          
          {index < steps.length - 1 && (
            <div className="hidden sm:block w-8 h-px bg-border mx-2 mt-[-20px]" />
          )}
        </motion.div>
      ))}
    </div>
  );
};
