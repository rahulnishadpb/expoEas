import {useState, useCallback} from 'react';

const INITIAL_EXPANDED_STATE = {
  policyDetails: false,
  memberDetails: true,
  paymentSummary: false,
  knowYourPolicy: false,
};

export const useAccordionSections = (initialState = INITIAL_EXPANDED_STATE) => {
  const [expandedSections, setExpandedSections] = useState(initialState);

  const toggleAccordionSection = useCallback(sectionName => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionName]: !prev[sectionName],
    }));
  }, []);

  return {
    expandedSections,
    toggleAccordionSection,
  };
};

