/**
 * @author Rahul Nishad
 * @component UserForm_v2
 * @note Stateless Component
 */
//@components
import Screen from "./component_v2/screen/Screen";
import Modal from "./component_v2/modal/Modal";
import UserFormProvider from "./context/UserFormProvider";

const UserForm_v2 = ({
   onshowSeoContent = () => null,
   toggleUserPopup = () => null,
   reducer,
   userForm,
   activeFormType
}) => {
   return (
      <UserFormProvider
         toggleUserPopup={toggleUserPopup}
         onshowSeoContent={onshowSeoContent}
         reducer={reducer}
         userForm={userForm}
         activeFormType={activeFormType}
      >
         <Screen />
         <Modal />
      </UserFormProvider>
   );
};

export default UserForm_v2;