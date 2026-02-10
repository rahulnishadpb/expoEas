// import React from 'react';

import { isCarRenewalCase } from '../../../../utilities/QuoteUtils';
import ValidationUtils from '../../../../utilities/ValidationUtils';
import dayjs from 'dayjs';

export const shouldRenderLandingQuePopup = ({ countryProductId, enquiry, fields }) => {
    const renderFunctions = {
        4: showPopupBasedOnJson,
        5: showPopupBasedOnJson,
        1: showPopupBasedOnJson,
        3: showPopupBasedOnJson,
        11: showPopupBasedOnJson,
        18: showPopupBasedOnJson,
        56: showPopupBasedOnJson,
        41: showPopupBasedOnJson,
        50: showPopupBasedOnJson,
        58: showPopupBasedOnJson,
        1: showCarPopup,
    };

    const renderFunction = renderFunctions[countryProductId];
    return renderFunction ? renderFunction(enquiry, fields, countryProductId) : false;
};

const showInvestmentQuePopup = (enquiry) => {
    const { investmentAmount, investmentTerm, withdrawalTerm, investmentFrequency } = enquiry || {};
    const hasMissingValues = !(ValidationUtils.checkValueExists(investmentAmount) &&
        ValidationUtils.checkValueExists(investmentTerm?.id) &&
        ValidationUtils.checkValueExists(withdrawalTerm?.id) &&
        ValidationUtils.checkValueExists(investmentFrequency?.id));
    return hasMissingValues;
};

const showTermQuePopup = (enquiry) => {
    const hasMissingValues = !enquiry?.gender?.id || !enquiry?.income || !enquiry?.smoker?.id || !enquiry?.email || !enquiry?.dateOfBirth;
    return hasMissingValues;
};

const showPopupBasedOnJson = (enquiry, jsonFields = [], countryProductId) => {
    if (jsonFields?.length <= 0 || !enquiry || typeof enquiry !== 'object') {return false;}

    switch (countryProductId) {
        case 11:
        case 18:
            if (enquiry?.isSkipQuotesPopupDD) {
                return false;
            }
            break;
    }

    let json = jsonFields.some(
        (field) => field.attributes && 'required' in field.attributes && !field.attributes.required ? false :
            field.reqParamName && ValidationUtils.isConstraintValid(field, enquiry, undefined, { dayjs: dayjs }) ? !(field.reqParamName && typeof enquiry[field.reqParamName] === 'object'
                ? ValidationUtils.checkValueExists(enquiry[field.reqParamName]?.id)
                : ValidationUtils.checkValueExists(enquiry[field.reqParamName])) : false
    );
    return json;
};

const showCarPopup = (enquiry, jsonFields = [], countryProductId) => {
    if (!enquiry || typeof enquiry !== 'object') {
        return false;
    }
    if (isCarRenewalCase(enquiry)) {
        return false;
    }
    const {
        isBrandNew,
        previousPolicyType,
        isPreviousPolicyExpired,
        homeCountry,
    } = enquiry || {};
    const isNonIndianUser = homeCountry?.id && homeCountry.id != 76;
    const isBrandNewCar = isBrandNew?.id == 1;
    const isUsedCar = isBrandNew?.id == 0;
    const hasPolicyInfo = previousPolicyType?.id != null && isPreviousPolicyExpired?.id != null;

    let showQuestionPopup = isNonIndianUser
        ? (!isBrandNewCar && !hasPolicyInfo)
        : (isUsedCar && !hasPolicyInfo);

    return showQuestionPopup && showPopupBasedOnJson(enquiry, jsonFields, countryProductId);
};
