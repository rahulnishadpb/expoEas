import { useContext } from "react";
import { UserFormContext } from "../context/UserFormProvider";
import { userFormActions } from "../reducer/userFormActions";

const useUserFormContext = () => {
   const context = useContext(UserFormContext);
   if (context === undefined) {
      throw new Error("useUserFormContext must be used within a UserFormProvider");
   }
   const { state, dispatch, ...rest } = context;
   const userFormContextActions = userFormActions(dispatch,state);
   return { state, userFormContextActions, ...rest };
};

export default useUserFormContext;
