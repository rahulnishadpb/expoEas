import {useState} from 'react';

export const useExpandable = (initialState = true) => {
  const [isExpanded, setIsExpanded] = useState(initialState);

  const toggleExpanded = () => setIsExpanded(prev => !prev);
  const expand = () => setIsExpanded(true);
  const collapse = () => setIsExpanded(false);

  return {
    isExpanded,
    toggleExpanded,
    expand,
    collapse,
  };
};

