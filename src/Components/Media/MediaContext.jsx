import React, { createContext, useState, useContext } from 'react';

const MediaContext = createContext();

export const useMediaContext = () => {
  return useContext(MediaContext);
};

export const MediaProvider = ({ children }) => {
  const [mediaText, setMediaText] = useState('');

  return (
    <MediaContext.Provider value={{ mediaText, setMediaText }}>
      {children}
    </MediaContext.Provider>
  );
};
