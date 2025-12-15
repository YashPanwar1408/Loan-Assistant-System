import { motion } from 'framer-motion';
import { ChatWindow } from '@/components/ChatWindow';
import { LoanJourneySteps } from '@/components/LoanJourneySteps';
import { CreditCard, Zap, Shield, FileText } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <header className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>
        
        <div className="container relative z-10 py-12 px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/20 text-accent mb-6">
              <Zap className="w-4 h-4" />
              <span className="text-sm font-medium">Hackathon Demo</span>
            </div>
            
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
              AI-Powered Digital
              <br />
              <span className="text-accent">Personal Loan</span> Assistant
            </h1>
            
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
              Experience the complete end-to-end loan journey — from application to sanction letter, all powered by intelligent automation.
            </p>
            
            {/* Feature Pills */}
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {[
                { icon: Shield, label: 'Mock KYC' },
                { icon: CreditCard, label: 'Credit Check' },
                { icon: FileText, label: 'PDF Generation' },
              ].map((feature) => (
                <div
                  key={feature.label}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm"
                >
                  <feature.icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{feature.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </header>

      {/* Journey Steps */}
      <section className="py-8 border-b border-border bg-muted/30">
        <div className="container px-4">
          <LoanJourneySteps />
        </div>
      </section>

      {/* Chat Section */}
      <main className="container px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          <div className="text-center mb-6">
            <h2 className="font-display text-2xl font-bold text-foreground mb-2">
              Start Your Loan Application
            </h2>
            <p className="text-muted-foreground">
              Chat with our AI assistant to apply for a personal loan instantly
            </p>
          </div>
          
          <ChatWindow />
          
          {/* Demo Tips */}
          <div className="mt-6 p-4 rounded-xl bg-muted/50 border border-border">
            <h3 className="font-semibold text-sm text-foreground mb-2">💡 Demo Tips</h3>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Say <strong>"I want a personal loan"</strong> to begin</li>
              <li>• Use PAN ending with <strong>A</strong> for high credit score (750+)</li>
              <li>• Use PAN ending with <strong>B</strong> for medium score (680+)</li>
              <li>• Other PAN endings give lower scores (may be rejected)</li>
              <li>• Pre-registered phones: 9876543210-14 for instant KYC</li>
            </ul>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-6">
        <div className="container px-4 text-center">
          <p className="text-sm text-muted-foreground">
            Digital Personal Loan Sales Assistant • Hackathon Prototype
          </p>
          <p className="text-xs text-muted-foreground/60 mt-1">
            All data is simulated for demonstration purposes
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
