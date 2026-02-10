import React, { memo, useCallback, useEffect, useImperativeHandle, useRef } from 'react';
import { transformEmiratesId } from '../../../../helper/form.helper';
import { FIELD_TYPE, SPECIAL_INPUTS } from '../../../../lib/constant';
import { useForm } from '../FormContext';
import Accordion from './fieldInput/accordion/Accordion';
import Checkbox from './fieldInput/checkbox/Checkbox';
import DateField from './fieldInput/date/DateField';
import Dropdown from './fieldInput/dropodown/Dropdown';
import HeightField from './fieldInput/height/HeightField';
import Input from './fieldInput/Input/Input';
import IsdMobile from './fieldInput/isdMobile/IsdMobile';
import MonthYearDropdown from './fieldInput/monthYearDropdown/MonthYearDropdown';
import MultiSelectDropdown from './fieldInput/multiselectDropdown/MultiSelectDropodown';
import Radio from './fieldInput/radio/radio';
import SpecialField from './fieldInput/specialInput/SpecialField';
import UploadField from './fieldInput/uplaod/UploadField';
import ViewMoreInfo from './fieldInput/viewMoreInfo/ViewMoreInfo';
import { View } from 'react-native';

const Fields = React.forwardRef(({ field, sectionId, path }, ref) => {

  const { handleChange, formState, errors, enquiryId, enquiry, ui } = useForm();

  const { fieldType, fieldId, attributes, dependsOn } = field;

  const value = formState[fieldId]?.value;

  const fieldRef = useRef();

  useImperativeHandle(
    ref,
    () => ({
      ...ref.current,
      [path]: fieldRef,
    }), [path]
  );


  function transform() {
    switch (attributes.type) {

      case 'emiratesId':
      case 'sponsorEmiratesId':
        return transformEmiratesId(value, { ...enquiry, ...formState }, attributes.type);
      case 'comma':
        return value?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      default:
        return value;
    }
  }

  const _handleChange = useCallback(
    (value, fieldId) => {
      handleChange(value, fieldId, path);
    },
    [handleChange, path]
  );

  const commonProps = {
    field: { ...field, ...ui[path] },
    value,
    error: errors[path],
    handleChange: _handleChange,
    oldValue: formState[fieldId]?.oldValue,
  };

  let InputComponent = <></>;
  switch (fieldType) {

    case FIELD_TYPE.UPLOAD:
      InputComponent = (
        <UploadField
          {...commonProps}
          sectionId={sectionId}
          enquiryId={enquiryId}
        />
      );
      break;

    case FIELD_TYPE.RADIO:
      InputComponent = <Radio {...commonProps} />;
      break;

    case FIELD_TYPE.DROPDOWN:
      InputComponent = <Dropdown {...commonProps} />;
      break;

    case FIELD_TYPE.DATE:
      InputComponent = <DateField {...commonProps} />;
      break;

    case FIELD_TYPE.INPUT:
      if (SPECIAL_INPUTS.includes(attributes.type)) {
        InputComponent =<SpecialField {...commonProps} value={transform()} />;
      } else {
        InputComponent = <Input {...commonProps} />;
      }
      break;

    case FIELD_TYPE.CHECKBOX:
    case FIELD_TYPE.CHECKBOX_RIGHT:
    case FIELD_TYPE.CHECKBOX_LIST:
      InputComponent = <Checkbox {...commonProps} />;
      break;

    case FIELD_TYPE.ACCORDION:
      InputComponent = <Accordion {...commonProps} />;
      break;

    case FIELD_TYPE.MULTISELECT_DROPDOWN:
      InputComponent = <MultiSelectDropdown {...commonProps} />;
      break;

    case FIELD_TYPE.HEIGHT:
      InputComponent = <HeightField {...commonProps} />;
      break;

    case FIELD_TYPE.MONTH_YEAR:
      InputComponent = <MonthYearDropdown {...commonProps} />;
      break;

    case FIELD_TYPE.ISD_MOBILE:
      InputComponent = <IsdMobile {...commonProps} />;
      break;

    case FIELD_TYPE.VIEW_MORE_CHECKBOX:
      InputComponent = <ViewMoreInfo {...commonProps} />;
      break;

    default:
      break;
  }

  return (<View ref={fieldRef}>{InputComponent}</View>);
});

export default Fields;



