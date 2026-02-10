import React, {useEffect} from 'react';
import {fetchOption, getCountryList} from '../../api/editInfoApiCall.js';
import {useDetailTab} from '../ProductWise_Json/TabsHOC.js';
import getColors from '../../../../../utilities/Color.js';
import CustomTextInput from '../../../../../common/v2/fields/customTextInput/CustomTextInput.js';
import CustomSelectDropdown from '../../../../../common/v2/fields/customDropdown/CustomSelectDropdown.js';
import CustomSelect from '../../../../../common/v2/fields/customSelect/CustomSelect.js';
import CustomSwitch from '../../../../../common/v2/fields/customSwitch/CustomSwitch.js';
import CustomDateInput from '../../../../../common/v2/fields/customDateInput/CustomDateInput.js';
import CompoundCheckbox from '../../../../../common/v2/fields/CompoundCheckbox/CompoundCheckbox.js';
import CustomMultipleDropdown from '../../../../../common/v2/fields/customDropdown/CustomMultipleDropdown.js';
import ValidationUtils from '../../../../../utilities/ValidationUtils.js';
import FormPrefillUtils from '../../../../../utilities/FormPrefillUtils.js';
import CustomWhatsAppNumber from '../../../../../common/v2/fields/customWhatsAppNumber/CustomWhatsAppNumber.js';

const FormFields = props => {
  const {field} = props;
  const [optionsKeyValue, setOptionKeyValue] = React.useState({});
  const {onChange, onChangeCompoundField} = useDetailTab();
  const {fieldType} = field;
  const Colors = getColors();

  useEffect(() => {
    const fetchData = async () => {
      let urlKey = getUrlFromFetchOptions();
      try {
        if (field?.fetchOptions && shouldCallFetchAPI(field) && urlKey) {
          let data = await getOption(field?.fetchOptions);
          setOptionKeyValue({
            key: urlKey,
            value: data,
          });
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, [getUrlFromFetchOptions()]);

  useEffect(() => {
    let key = getUrlFromFetchOptions();
    if (
      !ValidationUtils.checkValueExists(field?.value) &&
      field?.fetchOptions?.params &&
      optionsKeyValue?.key &&
      key != optionsKeyValue?.key
    ) {
      setOptionKeyValue({});
    }
  }, [field?.value]);

  function shouldCallFetchAPI(field) {
    let callfetchAPI = true;
    if (field?.fetchOptions?.params) {
      const allObjectsContainValue = field?.fetchOptions?.params?.every(obj => {
        return typeof obj.value === 'object' &&
          !Array.isArray(obj.value) &&
          obj.value !== null
          ? ValidationUtils.checkValueExists(obj?.value?.id)
          : ValidationUtils.checkValueExists(obj?.value);
      });
      if (!allObjectsContainValue) {
        callfetchAPI = false;
      }
    }
    return callfetchAPI;
  }

  function getUrlFromFetchOptions() {
    if (!field?.fetchOptions || !shouldCallFetchAPI(field)) {
      return null;
    }
    const {url, params} = field?.fetchOptions;

    let _url = url;
    if (!!params?.length) {
      params.forEach(item => {
        let value = item.value;
        if (
          typeof value === 'object' &&
          !Array.isArray(value) &&
          value !== null
        ) {
          value = value.id;
        }
        if (
          item.id == 'dateOfBirth' &&
          ValidationUtils.checkValueExists(value)
        ) {
          let dates = value?.split('/');
          value =
            dates && dates.length == 3
              ? `${dates[2]}${dates[1]}${dates[0]}`
              : ''; //yyyymmdd
        } else if (
          item.id == 'uaeDrivingExperience' &&
          ValidationUtils.checkValueExists(value)
        ) {
          value = parseInt(value / 12);
        }
        _url = _url.replace(`:${item.id}`, value);
        _url = _url.replace(item.id, value);
      });
    }
    return _url;
  }

  async function getOption(fetchDatum) {
    try {
      const data = await fetchOption(fetchDatum, props?.refUrl);
      console.log(props?.refUrl, 'props?.refUrlprops?.refUrl');
      return data;
    } catch (e) {
      console.log(
        `getting error while fetching ${fetchDatum?.url}`,
        e,
        fetchDatum,
      );
    }
  }

  let InputComponent = <></>;
  let uiField = {
    ...field,
    options: optionsKeyValue?.value?.length
      ? optionsKeyValue?.value
      : field?.options,
  };
  if (
    shouldCallFetchAPI(field) &&
    ValidationUtils.checkValueExists(field?.value?.id) &&
    typeof field?.value == 'object' &&
    !Array.isArray(field?.value) &&
    optionsKeyValue?.value?.length
  ) {
    let valueExist = optionsKeyValue?.value?.find(
      op => op?.id == field?.value?.id,
    );
    if (!valueExist) {
      uiField.value = optionsKeyValue?.value?.[0];
    }
  }
  const commonProps = {
    fieldId: uiField?.fieldId,
    title: uiField?.label
      ? `${uiField?.label}${
          !uiField?.attributes?.required ? ' (Optional)' : ''
        }`
      : '',
    value: uiField?.value,
    selectedValues: uiField?.value,
    isSelected: !!uiField?.value,
    isErrorProp: uiField?.error?.error,
    errorMessageProp: uiField?.error?.errorMessage,
    disabled: uiField?.attributes?.disabled,
    placeholder: uiField?.attributes?.placeholder,
  };
  switch (fieldType) {
    case 'input':
      InputComponent = (
        <CustomTextInput
          {...commonProps}
          onChange={val =>
            onChange(
              uiField?.fieldId == 'emiratesId'
                ? Number(
                    FormPrefillUtils.removeDash(val, uiField?.attributes?.type),
                  )
                : FormPrefillUtils.convertToType(
                    val,
                    uiField?.attributes?.type,
                  ),
              uiField?.fieldId,
            )
          }
          placeholderTextColor={Colors.PLACEHOLDER_DARK}
        />
      );
      break;
    case 'dateOfBirth':
    case 'date':
      InputComponent = (
        <CustomDateInput
          placeholderTextColor={Colors.PLACEHOLDER_DARK}
          {...commonProps}
          onChange={val => onChange(val, uiField?.fieldId)}
          field={uiField}
        />
      );
      break;

    case 'selection':
      InputComponent = (
        <CustomSelect
          {...commonProps}
          onChange={val => onChange(val, uiField?.fieldId)}
          field={uiField}
        />
      );
      break;

    case 'altMobile':
      InputComponent = (
        <CustomWhatsAppNumber
          {...commonProps}
          field={uiField}
          onChange={value => {
            onChange(
              uiField?.fieldId == 'emiratesId'
                ? Number(
                    FormPrefillUtils.removeDash(
                      value,
                      uiField?.attributes?.type,
                    ),
                  )
                : FormPrefillUtils.convertToType(
                    value,
                    uiField?.attributes?.type,
                  ),
              uiField?.fieldId,
            );
          }}
          getCountryList={getCountryList}
        />
      );
      break;

    case 'dropdown':
      InputComponent = (
        <CustomSelectDropdown
          {...commonProps}
          options={(uiField?.options || [])?.map(item => {
            return {...item, value: item.id, label: item.name};
          })}
          onSelect={value => {
            if (uiField?.fieldId === 'uaeDrivingExperience') {
              onChange(
                uiField?.fieldId === 'emiratesId'
                  ? Number(
                      FormPrefillUtils.removeDash(
                        value,
                        uiField?.attributes?.type,
                      ),
                    )
                  : FormPrefillUtils.convertToType(
                      value,
                      uiField?.attributes?.type,
                    ),
                uiField?.fieldId,
              );
              onChange(null, 'internationalDrivingExperience');
            } else {
              onChange(
                uiField?.fieldId === 'emiratesId'
                  ? Number(
                      FormPrefillUtils.removeDash(
                        value,
                        uiField?.attributes?.type,
                      ),
                    )
                  : FormPrefillUtils.convertToType(
                      value,
                      uiField?.attributes?.type,
                    ),
                uiField?.fieldId,
              );
            }
          }}
          showIndividualFields={false}
          quickSuggestionEnabled={false}
          isMultiSelect={false}
        />
      );
      break;
    case 'multiSelectDropdown':
      InputComponent = (
        <CustomMultipleDropdown
          {...commonProps}
          options={(uiField?.options || [])?.map(item => {
            return {...item, value: item.id, label: item.name};
          })}
          onSelect={value => {
            onChange(
              uiField?.fieldId == 'emiratesId'
                ? Number(
                    FormPrefillUtils.removeDash(
                      value,
                      uiField?.attributes?.type,
                    ),
                  )
                : FormPrefillUtils.convertToType(
                    value,
                    uiField?.attributes?.type,
                  ),
              uiField?.fieldId,
            );
          }}
          showIndividualFields={false}
          quickSuggestionEnabled={false}
          isMultiSelect={false}
        />
      );
      break;
    case 'switchButton':
      InputComponent = (
        <CustomSwitch
          {...commonProps}
          onChange={value => onChange(value, uiField?.fieldId)}
        />
      );
      break;
    case 'compoundCheckbox':
      InputComponent = (
        <CompoundCheckbox
          {...commonProps}
          field={uiField}
          onChange={onChange}
          onChangeCompoundField={onChangeCompoundField}
          refUrl={props?.refUrl}
          FormFieldsComponent={FormFields}
        />
      );
      break;
    default:
      break;
  }

  return InputComponent;
};

export default FormFields;
