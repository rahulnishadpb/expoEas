import {useState} from 'react';
import DetailsModal from '../../modals/DetailsModal';
import ThankyouPremiumBreakup from '../../thankyouPremiumBreakup/premiumBreakup/ThankyouPremiumBreakup';

const RenderPremiumBreakup = () => {
  const [isDetailsPopVisible, setIsDetailsPopVisible] = useState();
  const DetailsPopupHandler = () => {
    setIsDetailsPopVisible(isDetailsPopVisible => !isDetailsPopVisible);
  };

  return (
    <>
      <ThankyouPremiumBreakup DetailsPopupHandler={DetailsPopupHandler} />
      <DetailsModal
        DetailsPopupHandler={DetailsPopupHandler}
        isDetailsPopVisible={isDetailsPopVisible}
        setIsDetailsPopVisible={setIsDetailsPopVisible}
      />
    </>
  );
};

export default RenderPremiumBreakup;
