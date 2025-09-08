import { useState, useRef, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "../lib/queryClient";
import { Send, Bot, User } from "lucide-react";

interface ChatMessage {
  id: string;
  message: string;
  response: string;
  createdAt: string;
  isUser?: boolean;
}

export function Chatbot() {
  const { toast } = useToast();
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Array<{ id: string; content: string; isUser: boolean; createdAt: string }>>([]);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  // Fetch chat history
  const { data: chatHistory } = useQuery({
    queryKey: ['/api/chat/history'],
    queryFn: async () => {
      const response = await fetch('/api/chat/history', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('internmatch_token')}`
        }
      });
      if (!response.ok) throw new Error('Failed to fetch chat history');
      return response.json();
    },
  });

  // Process chat history into messages array
  useEffect(() => {
    if (chatHistory) {
      const processedMessages: Array<{ id: string; content: string; isUser: boolean; createdAt: string }> = [];
      
      chatHistory.forEach((chat: ChatMessage) => {
        // Add user message
        processedMessages.push({
          id: `${chat.id}-user`,
          content: chat.message,
          isUser: true,
          createdAt: chat.createdAt,
        });
        
        // Add assistant response
        processedMessages.push({
          id: `${chat.id}-assistant`,
          content: chat.response,
          isUser: false,
          createdAt: chat.createdAt,
        });
      });

      setMessages(processedMessages);
    }
  }, [chatHistory]);

  // Auto-scroll to bottom when messages update
  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessageMutation = useMutation({
    mutationFn: async (messageText: string) => {
      const response = await apiRequest('POST', '/api/chat/message', {
        message: messageText
      });
      return response.json();
    },
    onSuccess: (data) => {
      // Add user message and assistant response to the UI
      const newMessages = [
        {
          id: `${data.id}-user`,
          content: data.message,
          isUser: true,
          createdAt: data.createdAt,
        },
        {
          id: `${data.id}-assistant`,
          content: data.response,
          isUser: false,
          createdAt: data.createdAt,
        }
      ];
      
      setMessages(prev => [...prev, ...newMessages]);
      setMessage("");

      if (data.error) {
        toast({
          title: "Warning",
          description: "AI service might be temporarily unavailable",
          variant: "destructive",
        });
      }
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to send message",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    
    sendMessageMutation.mutate(message);
  };

  return (
    <Card className="h-[600px] flex flex-col">
      <CardHeader className="flex-shrink-0">
        <CardTitle className="flex items-center space-x-2">
          <Bot className="w-5 h-5" />
          <span>AI Career Guidance</span>
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Ask me anything about internships, career advice, or job applications
        </p>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col space-y-4 p-4">
        <ScrollArea className="flex-1 pr-4" ref={scrollAreaRef}>
          <div className="space-y-4">
            {messages.length === 0 && (
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-primary-foreground" />
                </div>
                <div className="bg-muted rounded-lg p-3 max-w-lg">
                  <p className="text-sm text-muted-foreground">
                    Hello! I'm your AI career assistant. I can help you with internship advice, 
                    resume tips, interview preparation, and career guidance. What would you like to know?
                  </p>
                </div>
              </div>
            )}

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start space-x-3 ${
                  msg.isUser ? 'justify-end' : 'justify-start'
                }`}
              >
                {!msg.isUser && (
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-primary-foreground" />
                  </div>
                )}
                
                <div
                  className={`rounded-lg p-3 max-w-lg ${
                    msg.isUser
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                </div>

                {msg.isUser && (
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-secondary-foreground" />
                  </div>
                )}
              </div>
            ))}

            {sendMessageMutation.isPending && (
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-primary-foreground" />
                </div>
                <div className="bg-muted rounded-lg p-3 max-w-lg">
                  <p className="text-sm text-muted-foreground">Thinking...</p>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <form onSubmit={handleSubmit} className="flex space-x-2 flex-shrink-0">
          <Input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask me anything about careers..."
            disabled={sendMessageMutation.isPending}
            className="flex-1"
            data-testid="input-chat-message"
          />
          <Button
            type="submit"
            disabled={sendMessageMutation.isPending || !message.trim()}
            data-testid="button-send-message"
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>

        <p className="text-xs text-muted-foreground text-center">
          Powered by AI • Your conversations are private and secure
        </p>
      </CardContent>
    </Card>
  );
}
