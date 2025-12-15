import { motion } from 'framer-motion';
import { Message } from '@/types/loan';
import { User, Bot, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ChatBubbleProps {
  message: Message;
}

export const ChatBubble = ({ message }: ChatBubbleProps) => {
  const isUser = message.type === 'user';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, x: isUser ? 20 : -20 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      {/* Avatar */}
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
        isUser ? 'bg-primary' : 'bg-accent'
      }`}>
        {isUser ? (
          <User className="w-4 h-4 text-primary-foreground" />
        ) : (
          <Bot className="w-4 h-4 text-accent-foreground" />
        )}
      </div>
      
      {/* Message Content */}
      <div className={`flex flex-col gap-2 ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`px-4 py-3 rounded-2xl max-w-[85%] shadow-sm ${
            isUser 
              ? 'bg-chat-user text-chat-user-foreground rounded-br-md' 
              : 'bg-chat-bot text-chat-bot-foreground rounded-bl-md'
          }`}
        >
          <div className="text-sm whitespace-pre-wrap leading-relaxed prose prose-sm max-w-none">
            {message.content.split('\n').map((line, i) => {
              // Handle bold text
              const parts = line.split(/(\*\*.*?\*\*)/g);
              return (
                <p key={i} className={i > 0 ? 'mt-2' : ''}>
                  {parts.map((part, j) => {
                    if (part.startsWith('**') && part.endsWith('**')) {
                      return <strong key={j}>{part.slice(2, -2)}</strong>;
                    }
                    // Handle italic text
                    if (part.startsWith('_') && part.endsWith('_')) {
                      return <em key={j} className="text-muted-foreground">{part.slice(1, -1)}</em>;
                    }
                    return part;
                  })}
                </p>
              );
            })}
          </div>
        </div>
        
        {/* Action Buttons */}
        {message.actions && message.actions.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-1">
            {message.actions.map((action, idx) => (
              <Button
                key={idx}
                variant="default"
                size="sm"
                onClick={action.action}
                className="gap-2 bg-success hover:bg-success/90 text-success-foreground shadow-md"
              >
                <Download className="w-4 h-4" />
                {action.label}
              </Button>
            ))}
          </div>
        )}
        
        {/* Timestamp */}
        <span className="text-[10px] text-muted-foreground px-1">
          {message.timestamp.toLocaleTimeString('en-IN', { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </span>
      </div>
    </motion.div>
  );
};
