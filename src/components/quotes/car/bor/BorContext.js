import React, { createContext, useContext } from "react";

const BorContext = createContext({});

export const useBor = () => useContext(BorContext);

export default BorContext;
