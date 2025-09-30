import { useState, useEffect, useRef } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Badge } from "./ui/badge";
import { toast } from "sonner";
// SVG icons will be used directly in the component

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  language?: string;
  action?: string;
  voiceCommand?: boolean;
  formData?: any;
}

interface AIAssistantProps {
  onNavigate?: (page: string, userType?: 'farmer' | 'pharma') => void;
  onFormFill?: (fieldName: string, value: any) => void;
  formContext?: 'farmer' | 'pharma' | 'auth' | null;
}

interface VoiceRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  abort(): void;
  onstart: ((this: VoiceRecognition, ev: Event) => any) | null;
  onend: ((this: VoiceRecognition, ev: Event) => any) | null;
  onresult: ((this: VoiceRecognition, ev: any) => any) | null;
  onerror: ((this: VoiceRecognition, ev: any) => any) | null;
}

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export function AIAssistant({ onNavigate, onFormFill, formContext }: AIAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMessage, setCurrentMessage] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [isListening, setIsListening] = useState(false);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const [isProcessingVoice, setIsProcessingVoice] = useState(false);
  const [recognition, setRecognition] = useState<VoiceRecognition | null>(null);
  const recognitionRef = useRef<VoiceRecognition | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I am your AI assistant with voice capabilities. I can help you with navigation, voice-guided form filling, and search queries in multiple languages. Try saying "Help me fill the form" or "Navigate to farmer portal". How can I assist you today?',
      isUser: false,
      timestamp: new Date(),
      language: 'en'
    }
  ]);

  const languages = [
    { code: 'en', name: 'English', voiceLang: 'en-US' },
    { code: 'hi', name: 'हिंदी (Hindi)', voiceLang: 'hi-IN' },
    { code: 'ta', name: 'தமிழ் (Tamil)', voiceLang: 'ta-IN' },
    { code: 'te', name: 'తెలుగు (Telugu)', voiceLang: 'te-IN' }
  ];

  const predefinedResponses = {
    'help': 'I can help you with: 1) Voice-guided navigation 2) Voice form filling 3) Finding specific herbs 4) Understanding quality grades 5) Certification information. Try voice commands like "Fill herb name with turmeric" or "Set quantity to 100 kg".',
    'farmer': 'As a farmer, you can use voice commands like: "Fill herb type medicinal", "Set quantity 100", "Add organic certification". Would you like me to guide you to the farmer portal?',
    'pharma': 'As a pharmaceutical company, you can use voice search like: "Search for ashwagandha grade A+", "Find organic turmeric", "Filter by AYUSH certified herbs". Would you like me to guide you to the pharma portal?',
    'herbs': 'Our platform supports various herb types: Medicinal (Ashwagandha, Turmeric), Aromatic (Tulsi, Lavender), Culinary (Basil, Oregano), and Industrial herbs. You can say "Search for [herb name]" or "Set herb type to [type]".',
    'quality': 'Quality grades range from A+ (highest) to C. You can say "Set quality grade to A+" or "Filter by grade A". Grades are based on purity, potency, and certification standards.',
    'certifications': 'We support certifications: Organic, FSSAI, GMP, AYUSH, ISO. You can say "Add organic certification" or "Search for AYUSH certified herbs".',
    'voice': 'Voice commands you can use: "Fill [field] with [value]", "Set [field] to [value]", "Navigate to [page]", "Search for [herb]", "Add [certification]", "Help with [topic]".'
  };

  // Initialize voice recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      setVoiceSupported(true);
      const recognition = new SpeechRecognition() as VoiceRecognition;
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = languages.find(l => l.code === selectedLanguage)?.voiceLang || 'en-US';
      
      recognition.onstart = () => {
        setIsListening(true);
        setIsProcessingVoice(false);
      };

      recognition.onend = () => {
        setIsListening(false);
        setIsProcessingVoice(false);
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setCurrentMessage(transcript);
        setIsProcessingVoice(true);
        processVoiceCommand(transcript);
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        setIsProcessingVoice(false);
        
        let errorMessage = 'Voice recognition error occurred';
        switch (event.error) {
          case 'not-allowed':
            errorMessage = 'Microphone access denied. Please allow microphone permissions and try again.';
            setVoiceSupported(false);
            break;
          case 'no-speech':
            errorMessage = 'No speech detected. Please try speaking again.';
            break;
          case 'network':
            errorMessage = 'Network error. Please check your connection and try again.';
            break;
          case 'service-not-allowed':
            errorMessage = 'Speech service not allowed. This may require HTTPS connection.';
            setVoiceSupported(false);
            break;
          default:
            errorMessage = `Voice recognition error: ${event.error}`;
        }
        
        toast.error(errorMessage);
      };

      setRecognition(recognition);
      recognitionRef.current = recognition;
    } else {
      setVoiceSupported(false);
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, [selectedLanguage]);

  // Process voice commands
  const processVoiceCommand = (transcript: string) => {
    const lowerTranscript = transcript.toLowerCase();
    let processedCommand = false;
    let responseText = "";
    let formData: any = {};

    // Form filling commands
    if (lowerTranscript.includes('fill') || lowerTranscript.includes('set')) {
      const formResult = parseFormCommand(transcript);
      if (formResult.success) {
        responseText = `I've filled ${formResult.field} with "${formResult.value}". ${formResult.message}`;
        formData = { [formResult.field]: formResult.value };
        processedCommand = true;
        
        // Call form fill callback if available
        if (onFormFill) {
          onFormFill(formResult.field, formResult.value);
        }
      }
    }

    // Navigation commands
    if (lowerTranscript.includes('navigate') || lowerTranscript.includes('go to')) {
      const navResult = parseNavigationCommand(transcript);
      if (navResult.success) {
        responseText = `Navigating to ${navResult.destination}...`;
        processedCommand = true;
        setTimeout(() => {
          if (onNavigate) {
            onNavigate(navResult.page, navResult.userType);
          }
          setIsOpen(false);
        }, 1000);
      }
    }

    // Search commands
    if (lowerTranscript.includes('search') || lowerTranscript.includes('find')) {
      const searchResult = parseSearchCommand(transcript);
      if (searchResult.success) {
        responseText = `Searching for ${searchResult.query}. ${searchResult.message}`;
        processedCommand = true;
      }
    }

    // Default fallback
    if (!processedCommand) {
      responseText = `I heard: "${transcript}". Try commands like "Fill herb name with turmeric", "Navigate to farmer portal", or "Search for ashwagandha".`;
    }

    // Add the voice command message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: transcript,
      isUser: true,
      timestamp: new Date(),
      language: selectedLanguage,
      voiceCommand: true
    };

    setMessages(prev => [...prev, userMessage]);

    // Add AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        isUser: false,
        timestamp: new Date(),
        language: selectedLanguage,
        formData: formData
      };

      setMessages(prev => [...prev, aiResponse]);
      
      // Speak the response
      if (isVoiceEnabled) {
        speakMessage(responseText);
      }
    }, 500);

    setCurrentMessage('');
    setIsProcessingVoice(false);
  };

  // Parse form filling commands
  const parseFormCommand = (transcript: string) => {
    const lowerTranscript = transcript.toLowerCase();
    
    // Pattern matching for various form field commands
    const patterns = [
      { pattern: /(?:fill|set)\s+(?:herb\s+)?type\s+(?:to\s+|with\s+)?(.+)/i, field: 'herbType' },
      { pattern: /(?:fill|set)\s+(?:herb\s+)?name\s+(?:to\s+|with\s+)?(.+)/i, field: 'herbName' },
      { pattern: /(?:fill|set)\s+quantity\s+(?:to\s+|with\s+)?(\d+)/i, field: 'quantity' },
      { pattern: /(?:fill|set)\s+unit\s+(?:to\s+|with\s+)?(.+)/i, field: 'unit' },
      { pattern: /(?:fill|set)\s+(?:quality\s+)?grade\s+(?:to\s+|with\s+)?(.+)/i, field: 'qualityGrade' },
      { pattern: /(?:fill|set)\s+components?\s+(?:to\s+|with\s+)?(.+)/i, field: 'components' },
      { pattern: /add\s+(.+)\s+certification/i, field: 'certifications', isArray: true }
    ];

    for (const { pattern, field, isArray } of patterns) {
      const match = transcript.match(pattern);
      if (match) {
        const value = match[1].trim();
        return {
          success: true,
          field,
          value: isArray ? [value] : value,
          message: isArray ? 'Added to certifications.' : 'Field updated successfully.'
        };
      }
    }

    return { success: false, field: '', value: '', message: 'Could not parse form command.' };
  };

  // Parse navigation commands
  const parseNavigationCommand = (transcript: string) => {
    const lowerTranscript = transcript.toLowerCase();
    
    if (lowerTranscript.includes('farmer') || lowerTranscript.includes('farm')) {
      return { success: true, destination: 'farmer portal', page: 'farmer-portal', userType: 'farmer' as const };
    }
    if (lowerTranscript.includes('pharma') || lowerTranscript.includes('pharmaceutical')) {
      return { success: true, destination: 'pharma portal', page: 'pharma-portal', userType: 'pharma' as const };
    }
    if (lowerTranscript.includes('home') || lowerTranscript.includes('landing')) {
      return { success: true, destination: 'home page', page: 'home', userType: undefined };
    }
    if (lowerTranscript.includes('login') || lowerTranscript.includes('sign in')) {
      return { success: true, destination: 'login page', page: 'login', userType: undefined };
    }
    if (lowerTranscript.includes('signup') || lowerTranscript.includes('register')) {
      return { success: true, destination: 'signup page', page: 'signup', userType: undefined };
    }

    return { success: false, destination: '', page: '', userType: undefined };
  };

  // Parse search commands
  const parseSearchCommand = (transcript: string) => {
    const searchPattern = /(?:search|find)\s+(?:for\s+)?(.+)/i;
    const match = transcript.match(searchPattern);
    
    if (match) {
      const query = match[1].trim();
      return {
        success: true,
        query,
        message: formContext === 'pharma' ? 'Use the search filters in the pharma portal.' : 'Navigate to pharma portal to search for herbs.'
      };
    }

    return { success: false, query: '', message: 'Could not parse search command.' };
  };

  const handleSendMessage = () => {
    if (!currentMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: currentMessage,
      isUser: true,
      timestamp: new Date(),
      language: selectedLanguage
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      let responseText = "I understand you're asking about that. Could you please provide more specific details so I can assist you better?";
      let action = '';

      // Check for keywords and provide appropriate responses
      const lowerMessage = currentMessage.toLowerCase();
      
      if (lowerMessage.includes('help') || lowerMessage.includes('assist')) {
        responseText = predefinedResponses.help;
      } else if (lowerMessage.includes('farmer') || lowerMessage.includes('farm')) {
        responseText = predefinedResponses.farmer;
        action = 'navigate-farmer';
      } else if (lowerMessage.includes('pharma') || lowerMessage.includes('pharmaceutical') || lowerMessage.includes('company')) {
        responseText = predefinedResponses.pharma;
        action = 'navigate-pharma';
      } else if (lowerMessage.includes('herb') || lowerMessage.includes('plant')) {
        responseText = predefinedResponses.herbs;
      } else if (lowerMessage.includes('quality') || lowerMessage.includes('grade')) {
        responseText = predefinedResponses.quality;
      } else if (lowerMessage.includes('certification') || lowerMessage.includes('certificate')) {
        responseText = predefinedResponses.certifications;
      } else if (lowerMessage.includes('login') || lowerMessage.includes('sign in')) {
        responseText = "I can help you with login. Would you like to sign in as a farmer or pharmaceutical company?";
        action = 'navigate-login';
      } else if (lowerMessage.includes('signup') || lowerMessage.includes('register')) {
        responseText = "I can help you create an account. Would you like to register as a farmer or pharmaceutical company?";
        action = 'navigate-signup';
      }

      // Translate response based on selected language (simplified simulation)
      if (selectedLanguage === 'hi') {
        responseText = "मैं आपकी सहायता के लिए यहाँ हूँ। कृपया बताएं कि आपको किस चीज़ में मदद चाहिए?";
      } else if (selectedLanguage === 'ta') {
        responseText = "நான் உங்களுக்கு உதவ இங்கே இருக்கிறேன். எதில் உதவி வேண்டும் என்று சொல்லுங்கள்?";
      } else if (selectedLanguage === 'te') {
        responseText = "నేను మీకు సహాయం చేయడానికి ఇక్కడ ఉన్నాను. దేనిలో సహాయం కావాలో చెప్పండి?";
      }

      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        isUser: false,
        timestamp: new Date(),
        language: selectedLanguage,
        action: action
      };

      setMessages(prev => [...prev, aiResponse]);
    }, 1000);

    setCurrentMessage('');
  };

  const handleVoiceInput = async () => {
    if (!voiceSupported) {
      toast.error('Voice recognition is not supported in your browser');
      return;
    }

    if (!recognition) {
      toast.error('Voice recognition is not initialized');
      return;
    }

    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      try {
        // Check microphone permissions first
        if (navigator.permissions) {
          const permissionStatus = await navigator.permissions.query({ name: 'microphone' as PermissionName });
          if (permissionStatus.state === 'denied') {
            toast.error('Microphone access denied. Please enable microphone permissions in your browser settings.');
            return;
          }
        }

        // Update language setting
        recognition.lang = languages.find(l => l.code === selectedLanguage)?.voiceLang || 'en-US';
        recognition.start();
        toast.success('Voice recognition started. Speak now...');
      } catch (error) {
        console.error('Error starting voice recognition:', error);
        toast.error('Failed to start voice recognition. Please ensure you have microphone permissions.');
      }
    }
  };

  const toggleVoiceResponses = () => {
    setIsVoiceEnabled(!isVoiceEnabled);
    toast.success(isVoiceEnabled ? 'Voice responses disabled' : 'Voice responses enabled');
  };

  const handleQuickAction = (action: string, userType?: 'farmer' | 'pharma') => {
    if (onNavigate) {
      switch (action) {
        case 'navigate-farmer':
          onNavigate('farmer-portal');
          break;
        case 'navigate-pharma':
          onNavigate('pharma-portal');
          break;
        case 'navigate-login':
          onNavigate('login', userType);
          break;
        case 'navigate-signup':
          onNavigate('signup', userType);
          break;
        default:
          break;
      }
    }
    setIsOpen(false);
  };

  const speakMessage = (text: string) => {
    if ('speechSynthesis' in window && isVoiceEnabled) {
      // Stop any currently speaking utterance
      speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      const currentLanguage = languages.find(l => l.code === selectedLanguage);
      utterance.lang = currentLanguage?.voiceLang || 'en-US';
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 0.8;
      
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <>
      {/* Floating AI Assistant Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 rounded-full gradient-primary shadow-veritas-lg hover:shadow-veritas group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
          <svg className="h-8 w-8 text-white relative z-10 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
        </Button>
      </div>

      {/* AI Assistant Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-lg h-[600px] flex flex-col p-0 bg-white/95 backdrop-blur-sm border-0 shadow-veritas-lg">
          <DialogHeader className="p-6 pb-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                    <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full blur opacity-20 animate-pulse"></div>
                </div>
                <div>
                  <DialogTitle className="text-lg font-bold text-slate-900">Veritas AI Assistant</DialogTitle>
                  <DialogDescription className="text-sm text-slate-600">
                    Multilingual support available. I can help with voice commands, form filling, and navigation.
                  </DialogDescription>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="rounded-full w-8 h-8 p-0 border-slate-200"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </Button>
            </div>
          </DialogHeader>

          {/* Language Selector and Voice Controls */}
          <div className="px-6 pb-4 space-y-3">
            <div className="flex gap-2">
              <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                <SelectTrigger className="flex-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang.code} value={lang.code}>
                      {lang.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              {voiceSupported && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={toggleVoiceResponses}
                  className={`px-3 ${isVoiceEnabled ? 'bg-blue-50 border-blue-200' : ''}`}
                  title={isVoiceEnabled ? 'Disable voice responses' : 'Enable voice responses'}
                >
                  <svg className={`h-4 w-4 ${isVoiceEnabled ? 'text-blue-600' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  </svg>
                </Button>
              )}
            </div>

            {/* Voice Status and Quick Commands */}
            {voiceSupported && (
              <div className="bg-slate-50 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-slate-700">Voice Assistant</span>
                  <div className="flex items-center space-x-1">
                    {isListening && (
                      <div className="flex items-center">
                        <div className="animate-pulse w-2 h-2 bg-red-500 rounded-full mr-1"></div>
                        <span className="text-xs text-red-600">Listening</span>
                      </div>
                    )}
                    {isProcessingVoice && (
                      <div className="flex items-center">
                        <div className="animate-spin w-3 h-3 border border-blue-500 border-t-transparent rounded-full mr-1"></div>
                        <span className="text-xs text-blue-600">Processing</span>
                      </div>
                    )}
                    {!isListening && !isProcessingVoice && (
                      <Badge variant="outline" className="text-xs">Ready</Badge>
                    )}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-1 text-xs text-slate-600">
                  <span>• "Fill herb name..."</span>
                  <span>• "Set quantity to..."</span>
                  <span>• "Navigate to..."</span>
                  <span>• "Search for..."</span>
                </div>
              </div>
            )}
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 px-6">
            <div className="space-y-4 pb-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-lg relative ${
                    message.isUser 
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white' 
                      : 'bg-slate-100 text-slate-900'
                  }`}>
                    {message.voiceCommand && (
                      <div className="absolute -top-2 -right-2 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                        <svg className="h-3 w-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                        </svg>
                      </div>
                    )}
                    
                    <p className="text-sm">{message.text}</p>
                    
                    {message.formData && Object.keys(message.formData).length > 0 && (
                      <div className="mt-2 p-2 bg-white/10 rounded border">
                        <p className="text-xs font-medium mb-1">Form Data:</p>
                        {Object.entries(message.formData).map(([key, value]) => (
                          <p key={key} className="text-xs">
                            {key}: {Array.isArray(value) ? value.join(', ') : String(value)}
                          </p>
                        ))}
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center space-x-2">
                        <span className={`text-xs ${message.isUser ? 'text-blue-100' : 'text-slate-500'}`}>
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        {message.voiceCommand && (
                          <Badge variant="outline" className="text-xs px-1 py-0">
                            Voice
                          </Badge>
                        )}
                      </div>
                      
                      {!message.isUser && (
                        <div className="flex space-x-1">
                          <button
                            onClick={() => speakMessage(message.text)}
                            className={`transition-colors ${
                              isVoiceEnabled 
                                ? 'text-slate-500 hover:text-slate-700' 
                                : 'text-slate-300 cursor-not-allowed'
                            }`}
                            disabled={!isVoiceEnabled}
                            title={isVoiceEnabled ? 'Speak message' : 'Voice responses disabled'}
                          >
                            <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                            </svg>
                          </button>
                          {message.action && (
                            <button
                              onClick={() => handleQuickAction(message.action!)}
                              className="text-blue-500 hover:text-blue-700 transition-colors"
                              title="Execute action"
                            >
                              <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                              </svg>
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          {/* Quick Actions */}
          <div className="px-6 py-2">
            <div className="grid grid-cols-2 gap-2 mb-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuickAction('navigate-farmer')}
                className="text-xs justify-start"
              >
                <svg className="h-3 w-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Farmer Portal
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleQuickAction('navigate-pharma')}
                className="text-xs justify-start"
              >
                <svg className="h-3 w-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                Pharma Portal
              </Button>
            </div>
            
            {/* Voice Command Examples */}
            {voiceSupported && (
              <div className="mb-3">
                <details className="group">
                  <summary className="text-xs text-slate-600 cursor-pointer hover:text-slate-800 flex items-center">
                    <svg className="h-3 w-3 mr-1 group-open:rotate-90 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    Voice Command Examples
                  </summary>
                  <div className="mt-2 p-2 bg-slate-50 rounded text-xs text-slate-600 space-y-1">
                    <div><strong>Form Filling:</strong></div>
                    <div>• "Fill herb name with turmeric"</div>
                    <div>• "Set quantity to 100 kg"</div>
                    <div>• "Add organic certification"</div>
                    <div><strong>Navigation:</strong></div>
                    <div>• "Navigate to farmer portal"</div>
                    <div>• "Go to pharma portal"</div>
                    <div><strong>Search:</strong></div>
                    <div>• "Search for ashwagandha grade A+"</div>
                    <div>• "Find organic herbs"</div>
                  </div>
                </details>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-6 pt-0 border-t border-slate-200">
            <div className="flex space-x-2">
              <div className="flex-1 relative">
                <Input
                  value={currentMessage}
                  onChange={(e) => setCurrentMessage(e.target.value)}
                  placeholder={voiceSupported ? "Type or use voice commands..." : "Type your message..."}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  className="pr-10"
                  disabled={isListening || isProcessingVoice}
                />
                {voiceSupported && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleVoiceInput}
                    disabled={isProcessingVoice}
                    className={`absolute right-1 top-1 h-8 w-8 p-0 rounded-md transition-all ${
                      isListening 
                        ? 'bg-red-100 border-red-300 text-red-600 animate-pulse' 
                        : isProcessingVoice
                        ? 'bg-blue-100 border-blue-300 text-blue-600'
                        : 'hover:bg-gray-50'
                    }`}
                    title={
                      isListening 
                        ? 'Stop listening' 
                        : isProcessingVoice 
                        ? 'Processing...' 
                        : 'Start voice input'
                    }
                  >
                    {isProcessingVoice ? (
                      <div className="animate-spin w-4 h-4 border border-blue-600 border-t-transparent rounded-full"></div>
                    ) : (
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                      </svg>
                    )}
                  </Button>
                )}
              </div>
              <Button
                onClick={handleSendMessage}
                disabled={!currentMessage.trim() || isListening || isProcessingVoice}
                className="gradient-primary"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </Button>
            </div>
            
            {/* Status Messages */}
            <div className="mt-2 min-h-[16px]">
              {isListening && (
                <p className="text-xs text-red-600 flex items-center animate-pulse">
                  <span className="animate-pulse mr-2 w-2 h-2 bg-red-500 rounded-full"></span>
                  Listening in {languages.find(l => l.code === selectedLanguage)?.name || 'English'}... Speak now
                </p>
              )}
              {isProcessingVoice && (
                <p className="text-xs text-blue-600 flex items-center">
                  <div className="animate-spin w-3 h-3 border border-blue-500 border-t-transparent rounded-full mr-2"></div>
                  Processing your voice command...
                </p>
              )}
              {!voiceSupported && (
                <p className="text-xs text-amber-600">
                  Voice recognition not available. May require HTTPS connection or microphone permissions.
                </p>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}