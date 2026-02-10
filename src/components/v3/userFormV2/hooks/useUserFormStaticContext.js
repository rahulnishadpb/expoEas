import { useContext } from "react";
import { UserFormStaticContext } from "../context/UserFormProvider";
const useUserFormStaticContext = () => {
  const context = useContext(UserFormStaticContext);
  if (context === undefined) {
    throw new Error(
      "useUserFormContext must be used within a UserFormProvider"
    );
  }
  return { ...context };
};

export default useUserFormStaticContext;
