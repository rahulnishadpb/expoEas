import React from "react";
//@utils
import { FIELD_TYPE } from "../../utils/constants";
//@component
import Proceed from "../proceed/Proceed";
//directory-level imports:
import {
   CustomInput_v2,
   CustomSelect_v2,
   CustomDate_v2,
   CustomAltMobile_v2,
   CustomMobile_v2,
   CustomSwitchButton_v2,
   CustomViewMoreCheckbox_v2,
   CustomRadio_v2,
   CountryPages,
   CustomIncomeSelector,
   CustomCheckBox_v2,
} from "../fields";
import CustomInputWithSlider_v2 from "../fields/customInputWithSlider_v2/CustomInputWithSlider_v2";
import CustomMultiSelect_v2 from "../fields/customMultiSelect_v2/CustomMultiSelect_v2";
import CustomDateRange_v2 from "../fields/customDateRange_v2/CustomDateRange_v2";
import CustomDateTimePicker_v2 from "../fields/customDateTimePicker_v2/CustomDateTimePicker_v2";
import CustomDobPicker_v2 from "../fields/customDobPicker_v2/CustomDobPicker_v2";
import DateTimeSlotPicker from "../fields/dateTimeSlot/DateTimeSlot";
//@misclleaneous
import MemberDetails from "../fields/misclleaneous/memberDetails/MemberDetails";
import FamilyDetails from "../fields/misclleaneous/FamilyDetails/FamilyDetails";

const Fields_v2 = ({ fieldProps }) => {
   // Guard clause: return null if fieldProps is undefined or invalid
   if (!fieldProps || typeof fieldProps !== 'object') {
      console.error('[Fields_v2] Invalid fieldProps:', fieldProps);
      return null;
   }

   const { fieldType, fieldSubType, fieldId } = fieldProps;
   
   // Guard clause: return null if fieldType is missing
   if (!fieldType) {
      console.error('[Fields_v2] Missing fieldType in fieldProps:', fieldProps);
      return null;
   }

   let fieldComponent = null;

   const {
      INPUT,
      DATE,
      DOB_PICKER,
      SELECT,
      MOBILE,
      ALT_MOBILE,
      SWITCH_BUTTON,
      VIEW_MORE_CHECKBOX,
      RADIO,
      UPLOAD,
      MULTI_SELECT,
      DATE_RANGE,
      DATE_TIME,
      MISCLLEANEOUS,
      INFO,
      MEMBER_DETAILS,
      FAMILY_DETAILS,
      INPUT_WITH_SLIDER,
      COUNTRY_PAGES,
      CHECK_BOX,
      INCOME_SELECT,
      DATE_TIME_SLOT_PICKER,
      PROCEED,
      DEFAULT,
   } = FIELD_TYPE;

   switch (fieldType) {
      case INPUT: {
         fieldComponent = <CustomInput_v2 key={fieldId} {...fieldProps} />;
         break;
      }
      case DATE: {
         /**
          * @todo : move to  lazy import
          */
         fieldComponent = <CustomDate_v2 key={fieldId} {...fieldProps} />;
         break;
      }
      case DOB_PICKER: {
         fieldComponent = <CustomDobPicker_v2 key={fieldId} {...fieldProps} />;
         break;
      }
      case SELECT: {
         fieldComponent = <CustomSelect_v2 key={fieldId} {...fieldProps} />;
         break;
      }
      case MOBILE: {
         fieldComponent = <CustomMobile_v2 key={fieldId} {...fieldProps} />;
         break;
      }
      case ALT_MOBILE: {
         /**
          * @todo : move to  lazy import
          */
         fieldComponent = <CustomAltMobile_v2 key={fieldId} {...fieldProps} />;
         break;
      }
      case SWITCH_BUTTON: {
         fieldComponent = <CustomSwitchButton_v2 key={fieldId} {...fieldProps} />
         break;
      }
      case VIEW_MORE_CHECKBOX: {
         fieldComponent = <CustomViewMoreCheckbox_v2 key={fieldId} {...fieldProps} />;
         break;
      }
      case RADIO: {
         fieldComponent = <CustomRadio_v2 key={fieldId} {...fieldProps} />;
         break;
      }
      case MISCLLEANEOUS: {
         switch (fieldSubType) {
            case INFO: {
               fieldComponent = "Field Type is Disabled";
               break;
            }
            /**
             * @ref : travel jry type 8
             */
            case MEMBER_DETAILS: {
               fieldComponent = <MemberDetails key={fieldId} {...fieldProps} FieldsComponent={Fields_v2} />;
               break;
            }
            case FAMILY_DETAILS: {
               fieldComponent = <FamilyDetails key={fieldId} {...fieldProps} FieldsComponent={Fields_v2} />;
               break;
            }
            case COUNTRY_PAGES: {
               fieldComponent = <CountryPages key={fieldId} {...fieldProps} />;
               break;
            }
            default: {
               fieldComponent = null;
               console.error("No Field Type Found...", fieldSubType, fieldType);
            }
         }
         break;
      }
      case MULTI_SELECT: {
         fieldComponent = <CustomMultiSelect_v2 key={fieldId} {...fieldProps} />;
         break;
      }
      case DATE_RANGE: {
         fieldComponent = <CustomDateRange_v2 key={fieldId} {...fieldProps} />;
         break;
      }
      case DATE_TIME: {
         fieldComponent = <CustomDateTimePicker_v2 key={fieldId} {...fieldProps} />;
         break;
      }
      case INPUT_WITH_SLIDER: {
         fieldComponent = <CustomInputWithSlider_v2 key={fieldId} {...fieldProps} />;
         break;
      }
      case CHECK_BOX: {
         fieldComponent = <CustomCheckBox_v2 key={fieldId} {...fieldProps} />;
         break;
      }
      case INCOME_SELECT: {
         fieldComponent = <CustomIncomeSelector key={fieldId} {...fieldProps} />;
         break;
      }
      case DATE_TIME_SLOT_PICKER: {
         fieldComponent = <DateTimeSlotPicker key={fieldId} {...fieldProps} />;
         break;
      }
      case PROCEED: {
         fieldComponent = <Proceed />;
         break;
      }
      default: {
         fieldComponent = null;
         console.error("No Field Type Found...", fieldType);
      }
   }

   return fieldComponent;
};

export default Fields_v2;
