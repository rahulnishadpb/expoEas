import React from 'react';
import withComparePlans from '../hoc/withComparePlans';
import AddToCompare from './AddToCompare';

const ComparePlan = ({ id, handleCompare, quote, checked }) => {

    return (
        <>
        <AddToCompare
            id={quote.planId}
            labelName="Add to Compare"
            addClass="term--add-compare-block"
            checked={checked ? true : false}
            quote={quote}
            handleClick={handleCompare}
        />
        </>
    )
};

export default withComparePlans(ComparePlan);