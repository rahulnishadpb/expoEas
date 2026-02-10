import React from "react";
import { useSelector } from "react-redux";
import withComparePlans from "../hoc/withComparePlans";
import ComparePlans from "./ComparePlans";

const NON_BANKING_MAX_PLAN = 5;

const AddToComparePopup = (props) => {
  const { addRemoveComaprePlans, setComparePlans } = props;

  return (
    <ComparePlans
      addRemoveComaprePlans={addRemoveComaprePlans}
      maximumPlans={NON_BANKING_MAX_PLAN}
      setComparePlans={setComparePlans}
    />
  );
};

export default withComparePlans(AddToComparePopup);
