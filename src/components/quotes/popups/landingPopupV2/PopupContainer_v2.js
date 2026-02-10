import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

// services
import { updateEnquiry } from '../../../v2/quotesV2/api/quoteApiCall.js';

// utils
import { COUNTRY_PRODUCT_IDS } from '../../../../utilities/Constants.js';
import { lazyLoadJson } from './LoadJson.js';
import { shouldRenderLandingQuePopup } from './QuePopupHelper.js';
import ValidationUtils from '../../../../utilities/ValidationUtils.js';
import FormPrefillUtils from '../../../../utilities/FormPrefillUtils.js';
import StorageUtils from '../../../../utilities/StorageUtils.js';
import StorageKeys from '../../../../utilities/keys/StorageKeys.js';

const getDataType = (value) => {
    switch (typeof value) {
        case 'string':
            return 1;
        case 'number':
            return 2;
    }
};

import LandingPopup from './LandingPopup.js';

const PopupContainer_v2 = (props) => {
    const { setQuestionPopupStatus, json } = props;
    const { countryProductId, enquiries, enquiryId, refUrl } = useSelector((state) => state.quotesReducer);
    const enquiry = FormPrefillUtils.getUserDataFromEnquiry(enquiries);

    const [state, setState] = useState({ json });

    const modifyState = (key, value) => {
        setState((p) => ({ ...p, [key]: value }));
    };

    useEffect(() => {
        if (json) return;
        if (!countryProductId) return;
        let id = countryProductId;
        if (countryProductId == 4) {
            if (enquiry?.income) {
                id = `${countryProductId}_income`; //if income then render this json
            }
        }
        lazyLoadJson(id, (json) => {
            const newJson = { ...json };
            modifyState('json', newJson);
        });
    }, [json, countryProductId, enquiry?.income]);

    useEffect(() => {
        if (state.json) {
            const { fields } = state.json;

            const shouldRender = shouldRenderLandingQuePopup({ countryProductId, enquiry, fields });

            if (!shouldRender) {
                setQuestionPopupStatus(false, (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_3 || countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1) ? null : 'callEnquiryAndQuotesApi');
            }
        }
    }, [state.json, countryProductId, enquiry, setQuestionPopupStatus]);

    const onSubmit = async (params) => {
        const body = {};

        if (Object.keys(params).length > 0) {
            Object.entries(params).forEach(([key, value]) => {
                if (Array.isArray(value)) {
                    body[key] = value.map((item) => {
                        if (item?.option && item.option?.id && countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_3) {
                            body[item.option.id] = String(item.option.id).endsWith('DD') ? { value: 1, dataType: 2 } : 1;
                        }
                        return ValidationUtils.checkValueExists(item?.id) ? item.id : item;
                    });
                } else {
                    body[key] = ValidationUtils.checkValueExists(value?.id) ? value.id : value;

                    if (String(key).endsWith('DD')) {
                        body[key] = { value: body[key], dataType: getDataType(body[key]) };
                    }
                }
            });
            switch (countryProductId) {
                case COUNTRY_PRODUCT_IDS.PRODUCT_ID_4:
                    if (['0', '1', '2', '3', '4'].includes(enquiry?.mobileNumber?.slice(-1))) {
                        body.investmentAmount = Math.max(enquiry?.income * 0.15, 1000);
                        body.investmentFrequency = 12;
                        body.investmentTerm = 10;
                    } else if (body.investmentFrequency == 20) {
                        body.investmentTerm = 1;
                    }
                    body.withdrawalTerm = body.investmentTerm;
                    break;
            }

            body.enquiryId = enquiryId;

            if (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_5 && enquiry?.magnumSuccessDD == 1 && enquiry?.userSelections?.[0]?.planId == 2360) {
                body.magnumSuccessDD = {
                    value: 0 || false,
                    dataType: '4'
                }
            }
            if (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_3 && body?.isPregnant == 1 && enquiries?.length) {
                delete body.isPregnant;
                let updatedHealthMembers = [];
                if (enquiry?.selfGender?.id == 2) {
                    updatedHealthMembers.push({
                        enquiryId: enquiry?.memberInfo?.selfIsPregnant,
                        isPregnant: 1,
                    });
                } else if (enquiry?.spouseGender?.id == 2) {
                    updatedHealthMembers.push({
                        enquiryId: enquiry?.memberInfo?.spouseIsPregnant,
                        isPregnant: 1,
                    });
                }
                if (updatedHealthMembers?.length) {
                    body.updatedHealthMembers = updatedHealthMembers;
                }
            }

            await updateEnquiry(body, refUrl, countryProductId);
            if (setQuestionPopupStatus) {
                StorageUtils.removeDataFromStorage(StorageKeys.SESSION_ID);
                setQuestionPopupStatus(false, 'callEnquiryAndQuotesApi');
            }
        } else if (setQuestionPopupStatus) {
            StorageUtils.removeDataFromStorage(StorageKeys.SESSION_ID);
            setQuestionPopupStatus(false, 'callEnquiryAndQuotesApi');
        }
    };

    return state.json ? (
        <LandingPopup json={state.json} onSubmit={onSubmit} />
    ) : null;
};

export default PopupContainer_v2;
