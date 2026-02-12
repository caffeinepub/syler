import { useState, useEffect, useCallback } from 'react';
import { useActor } from './useActor';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

interface Message {
  sender: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

const STORAGE_KEY = 'syler_chat_history';

export function useChatSession() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');

  // Load messages from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setMessages(parsed);
      } catch (e) {
        console.error('Failed to parse stored messages');
      }
    }
  }, []);

  // Save messages to localStorage whenever they change
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    }
  }, [messages]);

  // Fetch conversation history from backend (optional enhancement)
  useQuery({
    queryKey: ['conversation-history'],
    queryFn: async () => {
      if (!actor) return [];
      const history = await actor.getConversationHistory();
      return history;
    },
    enabled: !!actor,
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async (message: Message) => {
      if (actor) {
        await actor.recordMessage(
          message.sender,
          message.content,
          BigInt(message.timestamp)
        );
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['conversation-history'] });
    },
  });

  const sendMessage = useCallback(() => {
    if (!input.trim()) return;

    const userMessage: Message = {
      sender: 'user',
      content: input.trim(),
      timestamp: Date.now(),
    };

    // Add user message
    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    // Record to backend
    sendMessageMutation.mutate(userMessage);

    // Simulate assistant response
    setTimeout(() => {
      const assistantMessage: Message = {
        sender: 'assistant',
        content: generateAssistantResponse(userMessage.content),
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      
      // Record assistant response to backend
      sendMessageMutation.mutate(assistantMessage);
    }, 800);
  }, [input, sendMessageMutation]);

  return {
    messages,
    input,
    setInput,
    sendMessage,
    isLoading: sendMessageMutation.isPending,
  };
}

// Simple response generator
function generateAssistantResponse(userInput: string): string {
  const lowerInput = userInput.toLowerCase();

  if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
    return "Hello! I'm SYLER, your AI assistant. How can I help you today?";
  }

  if (lowerInput.includes('help')) {
    return "I'm here to assist you! You can chat with me or use the Image Generator tab to create images. Remember, I operate only within this app and cannot control your device.";
  }

  if (lowerInput.includes('image') || lowerInput.includes('picture') || lowerInput.includes('generate')) {
    return "To generate images, switch to the 'Image Generator' tab above! Just describe what you'd like to see, and I'll create it for you.";
  }

  if (lowerInput.includes('control') || lowerInput.includes('device') || lowerInput.includes('system')) {
    return "I cannot control your Windows or Android device. I'm a safe AI assistant that operates only within this browser window. I can chat with you and generate images, but I don't have access to your system or device settings.";
  }

  if (lowerInput.includes('what can you do') || lowerInput.includes('capabilities')) {
    return "I can chat with you and help answer questions, and I can generate images based on your descriptions. Switch to the Image Generator tab to try it out! All my actions are safe and contained within this app.";
  }

  if (lowerInput.includes('thank')) {
    return "You're welcome! Feel free to ask me anything or try generating some images. I'm here to help!";
  }

  // Default responses
  const responses = [
    "That's interesting! Tell me more about that.",
    "I understand. Is there anything specific you'd like help with?",
    "Thanks for sharing! How else can I assist you today?",
    "I'm here to help! You can also try the Image Generator tab to create custom images.",
    "Got it! Feel free to ask me questions or explore the image generation feature.",
  ];

  return responses[Math.floor(Math.random() * responses.length)];
}

