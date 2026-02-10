import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useSelector } from 'react-redux';
import { SvgUri } from 'react-native-svg';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

// utils
// assets
import LandingPopupUi from './LandingPopupUi.js';
import ValidationUtils from '../../../../utilities/ValidationUtils.js';
import FormPrefillUtils from '../../../../utilities/FormPrefillUtils.js';
import { COUNTRY_PRODUCT_IDS } from '../../../../utilities/Constants.js';
import Configs from '../../../../api/Configs.js';
import { Fields } from './Fields.js';


const BASE_URL = Configs.BASE_URL;

const extractUniqueKeys = (fields) => {
    const keys = new Set();

    fields.forEach(({ key }, index) => {
        keys.add(ValidationUtils.checkValueExists(key) ? key : index);
    });

    return Array.from(keys).sort((a, b) => a - b);
};

const LandingPopup = (props) => {
    const { json = {}, onSubmit } = props;
    const { enquiryId, enquiries, countryProductId } = useSelector((state) => state.quotesReducer);

    const { fields = [], header, footer } = json;

    const userData = FormPrefillUtils.getUserDataFromEnquiry(enquiries);

    const [state, setState] = useState({
        currentIndex: 0,
        keys: extractUniqueKeys(fields),
        error: {},
        dayjs
    });

    useEffect(() => {
        if (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_4 && userData?.income) {
            setState((prevState) => ({
                ...prevState,
                investmentAmount: Math.max(userData.income * 0.15, 1000)
            }));
        }
    }, [countryProductId, userData?.income]);

    useEffect(() => {
        if (state.currentIndex >= state.keys.length) {
            const ansObj = {};
            const allFields = [...fields];
            if (header && header.fieldId) allFields.push(header);
            if (footer && footer.fieldId) allFields.push(footer);
            for (let field of allFields) {
                const { fieldId, reqParamName, defaultValue } = field;
                let value = state[fieldId];

                if (!ValidationUtils.checkValueExists(value) && ValidationUtils.checkValueExists(defaultValue)) {
                    value = defaultValue;
                }
                if (ValidationUtils.isConstraintValid(field, userData, undefined, { ...state, [fieldId]: undefined }) && reqParamName && ValidationUtils.checkValueExists(value)) {
                    ansObj[reqParamName] = value;
                }
            }
            onSubmit(ansObj);
        }
    }, [state.currentIndex]);

    const modifyState = (key, value) => {
        if (typeof key === 'object' && key !== null) {
            setState((p) => ({ ...p, ...key }));
        } else {
            setState((p) => ({ ...p, [key]: value }));
        }
    };

    function validate(field, value, values) {
        let isConstraintValid = true;
        if (field?.constraints) {
            isConstraintValid = ValidationUtils.isConstraintValid(field, userData, undefined, { ...state, [field.fieldId]: undefined });

            if (!isConstraintValid) {
                return null;
            }
        }
        let errorObj = ValidationUtils.validateField(field, value, values, userData);
        if (errorObj?.error) {
            return errorObj?.errorMessage;
        }
        return null;
    }

    function validateAll(fields, values) {
        let isValid = true;

        const { error } = state;

        for (let field of fields) {
            const { fieldId, defaultValue } = field;
            let value = values[fieldId];
            let err = validate(field, (value == undefined || value == null) ? defaultValue : value, values);
            if (err) {
                isValid = false;
            }

            error[fieldId] = err;
        }

        modifyState('error', error);

        return isValid;
    }

    const createRequestBody = (body, data) => {
        const result = {};
        for (let { key, value, source, defaultValue, format } of body) {
            result[key] = ValidationUtils.checkValueExists(data[source][value]) ? data[source][value] : defaultValue;
            if (format) {
                result[key] = new Function('value', format)(result[key]);
            }
        }
        return result;
    };

    const replaceUrlPlaceholder = (url) => {
        const REPLACE_URL = {
            $baseUrl: BASE_URL,
            $enquiryId: enquiryId
        };

        Object.entries(REPLACE_URL).forEach(([key, value]) => {
            url = url.replaceAll(key, value);
        });

        return url;
    };

    const onChange = async (option, fieldId) => {
        const field = [...fields, header, footer].find((f) => f?.fieldId === fieldId);
        const { submitOnChange } = field;
        const { currentIndex, keys } = state;

        if (field?.inputType === 'slider/input') {
            option = String(option).replace(/[^0-9.-]/g, '');
            if (!(Number.isNaN(Number(option)) || option === '')) option = Number(option);
        }

        const updatedState = { ...state, [fieldId]: option };
        const currentKey = keys[currentIndex];
        const allFields = fields
            .filter(({ key }, index) => (ValidationUtils.checkValueExists(key) ? key === currentKey : index === currentKey))
            .filter(
                (field) =>
                    (ValidationUtils.isConstraintValid(field, userData, undefined, { ...state, [field.fieldId]: undefined }) &&
                        !ValidationUtils.checkValueExists(
                            Object.prototype.hasOwnProperty.call(userData[field.reqParamName] || {}, 'id')
                                ? userData[field.reqParamName].id
                                : userData[field.reqParamName]
                        )) ||
                    ValidationUtils.checkValueExists(state[fieldId])
            );
        if (submitOnChange) {
            const isFormValid = validateAll(allFields, updatedState);
            if (isFormValid) modifyState({ [fieldId]: option, currentIndex: currentIndex + 1, error: { ...state.error, [fieldId]: undefined } });
        } else {
            const isFieldValid = validate(field, updatedState[fieldId], updatedState);

            const error = { ...state.error, [fieldId]: isFieldValid };

            if (field.dependentFields) {
                for (const id of field.dependentFields) {
                    if (field.modifyDependentFields) {
                        switch (typeof field.modifyDependentFields) {
                            case 'object':
                                let { url, method, body, response } = field.modifyDependentFields;
                                if (body) body = createRequestBody(body, { state: updatedState, enquiry: userData });
                                const res = await Service.getInstance[method](replaceUrlPlaceholder(url), body);
                                updatedState[id] = (new Function('response', response))(res);
                                break;
                            default:
                                updatedState[id] = option;
                        }
                    }

                    error[id] = validate(
                        fields.find((f) => f?.fieldId === id),
                        updatedState[id],
                        updatedState
                    );
                }
            }
            modifyState({ ...updatedState, error });
        }
    };

    const renderField = (field, key) => {
        const data = { ...state };

        if (!field.fieldId.endsWith('DeleteParam')) {
            delete data[field.fieldId];
        }

        if (!ValidationUtils.isConstraintValid(field, userData, undefined, data)) {
            return null;
        }

        const { fetchOptions, fieldId, defaultValue } = field;
        let { url = '' } = fetchOptions || {};

        if (fetchOptions) {
            url = replaceUrlPlaceholder(url);
            field.fetchOptions = {
                ...fetchOptions,
                url
            };
        }

        return (
            <View key={key || fieldId}>
                {field && field.banner && (
                    <View style={styles.landingBanner}>
                        {field.banner.src?.toLowerCase().endsWith('.svg') ? 
                        <SvgUri uri={field.banner.src} height={parseInt(field.banner.height) || 120} width={parseInt(field.banner.width) || 120} /> 
                        : <Image source={{ uri: field.banner.src }} style={styles.bannerImage} />}
                        {field.subTitleText && <Text style={styles.productTitle}>{field.subTitleText}</Text>}
                    </View>
                )}
                <Fields
                    field={{ ...field, value: (state[fieldId] == undefined || state[fieldId] == null) ? defaultValue : state[fieldId], error: state.error[fieldId] }}
                    onChange={onChange}
                    key={fieldId}
                />
            </View>
        );
    };

    const renderFields = () => {
        const { currentIndex, keys } = state;
        const currentKey = keys[currentIndex];

        const allFields = fields
            .filter(({ key }, index) => (ValidationUtils.checkValueExists(key) ? key === currentKey : index === currentKey))
            .filter(
                (field) => ValidationUtils.isConstraintValid(field, userData, undefined, { ...state, [field.fieldId]: undefined }) &&
                    !ValidationUtils.checkValueExists(
                        Object.prototype.hasOwnProperty.call(userData[field.reqParamName] || {}, 'id')
                            ? userData[field.reqParamName].id
                            : userData[field.reqParamName]
                    )
            )
            .filter(({ shouldRenderIf }, _, fields) => (shouldRenderIf ? fields.find(({ fieldId }) => fieldId === shouldRenderIf) : true));

        if (allFields.filter(({ reqParamName }) => reqParamName).length <= 0) {
            modifyState({ currentIndex: state.currentIndex + 1 });
            return null;
        }

        const groupFields = allFields.reduce((p, field) => {
            const { compoundFieldId } = field;

            if (compoundFieldId) {
                const idx = p.findIndex((f) => Array.isArray(f) && f[0].compoundFieldId === compoundFieldId);
                if (idx != -1) p[idx].push(field);
                else p.push([field]);
                return p;
            }

            p.push(field);
            return p;
        }, []);

        return groupFields.map((field, index) =>
            Array.isArray(field) ? (
                <View style={[styles.newCompoundField]} key={index}>
                    {field.map((f, fIndex) => renderField(f, f.fieldId || f.id || `field-${fIndex}`))}
                </View>
            ) : (
                renderField(field, field.fieldId || field.id || `field-${index}`)
            )
        );
    };

    const renderPopup = () => {
        return <LandingPopupUi state={state} modifyState={modifyState} json={json} renderField={renderField} renderFields={renderFields} />;
    };

    return state.currentIndex < state.keys.length ? renderPopup() : null;
};

const styles = StyleSheet.create({
    landingBanner: {
        marginBottom: 16,
        borderRadius: 8,
        overflow: 'hidden',
        justifyContent: 'center',
        alignItems: 'center'
    },
    bannerImage: {
        // width: '100%',
        height: 10,
        width:10,
        resizeMode: 'cover',
    },
    productTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        textAlign: 'center',
        marginTop: 12,
        paddingHorizontal: 16,
    },
    newCompoundField: {
        width: '100%',
        marginBottom: 16,
    },
});

export default LandingPopup;
