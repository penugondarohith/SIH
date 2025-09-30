import { createContext, useContext, useState, useCallback, useMemo, ReactNode } from 'react';

interface VoiceFormContextType {
  formData: any;
  updateFormField: (fieldName: string, value: any) => void;
  clearFormData: () => void;
  subscribeToVoiceCommands: (callback: (field: string, value: any) => void) => void;
  unsubscribeFromVoiceCommands: () => void;
}

const VoiceFormContext = createContext<VoiceFormContextType | undefined>(undefined);

interface VoiceFormProviderProps {
  children: ReactNode;
}

export function VoiceFormProvider({ children }: VoiceFormProviderProps) {
  const [formData, setFormData] = useState<any>({});
  const [voiceCommandCallback, setVoiceCommandCallback] = useState<((field: string, value: any) => void) | null>(null);

  const updateFormField = useCallback((fieldName: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [fieldName]: value
    }));

    // Notify subscribed component
    if (voiceCommandCallback) {
      voiceCommandCallback(fieldName, value);
    }
  }, [voiceCommandCallback]);

  const clearFormData = useCallback(() => {
    setFormData({});
  }, []);

  const subscribeToVoiceCommands = useCallback((callback: (field: string, value: any) => void) => {
    setVoiceCommandCallback(() => callback);
  }, []);

  const unsubscribeFromVoiceCommands = useCallback(() => {
    setVoiceCommandCallback(null);
  }, []);

  const contextValue = useMemo(() => ({
    formData,
    updateFormField,
    clearFormData,
    subscribeToVoiceCommands,
    unsubscribeFromVoiceCommands
  }), [formData, updateFormField, clearFormData, subscribeToVoiceCommands, unsubscribeFromVoiceCommands]);

  return (
    <VoiceFormContext.Provider value={contextValue}>
      {children}
    </VoiceFormContext.Provider>
  );
}

export function useVoiceForm() {
  const context = useContext(VoiceFormContext);
  if (context === undefined) {
    throw new Error('useVoiceForm must be used within a VoiceFormProvider');
  }
  return context;
}