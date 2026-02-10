import React from "react";
import { useSelector } from "react-redux";
import { searchIsPayTermAvailable } from "../../../utilities/QuoteUtils.js";
import SaveUpto from "../saveUptp/SaveUpto.js";
import AddToComparePopup from "../compare/AddToComparePopup.js";

const CommonComponent = (props) => {
  const { quotes, showComparePopup } = useSelector(state => state.quotesReducer);

  const isEnable = {
    SAVE_UPTO: searchIsPayTermAvailable(quotes),
    COMPARE_POPUP: !showComparePopup,
  };
  return (
    <>
      {isEnable.COMPARE_POPUP ? <AddToComparePopup /> : null}     
      {isEnable.SAVE_UPTO ? <SaveUpto labelTitleFor="save-up-to" /> : null}
   </>
  );
};

export default CommonComponent;
