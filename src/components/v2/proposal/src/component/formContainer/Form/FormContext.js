import React from 'react';

const FormContext = React.createContext({});
export const useForm = () => React.useContext(FormContext);

export default FormContext;
