import { createContext, useContext } from 'react';

export const BackgroundContext = createContext({
  show3DBackground: true
});

export const useBackground = () => {
  const context = useContext(BackgroundContext);
  if (!context) {
    throw new Error('useBackground must be used within BackgroundProvider');
  }
  return context;
};
