import Validations from './Validations'; // Assuming Validations is a separate utility
import {COUNTRY_PRODUCT_IDS, Nationality_NAME_IMAGE_ID} from './Constants'; // Assuming Constants is a separate utility
import ValidationUtils from './ValidationUtils';
import {isEqual} from 'lodash';
/**
 * Utility class for pre-filling and managing form data.
 */
export default class FormPrefillUtils {

  /**
   * Create depends on form data.
   * @param {*} fieldId
   * @param {*} formData
   * @param {*} dependsOn
   */
  static createDependsOnFormData(fieldId, formData, dependsOn, formDetails) {
    if (!formData || !dependsOn) {
      return null;
    }
    const dependsOnFormData = new Map();
    for (let i = 0; i < dependsOn.length; i++) {
      const dependsOnObject = dependsOn[i];
      let formDataValue = formData.get(dependsOnObject);
      if (formDetails && formDetails.formId) {
        formDataValue = formData.get(
          `${dependsOnObject}_${formDetails.formIndex}`,
        );
      }
      if (!formDataValue) {
        formDataValue = formData.get(dependsOnObject);
      }
      dependsOnFormData.set(dependsOnObject, formDataValue.value);
    }
    return dependsOnFormData;
  }

  /**
   * Check value in form data.
   * @param {*} paramObj
   * @param {*} formData
   * @param {*} formDetails
   */
  static checkValueInFormData(paramObj, formData, formDetails) {
    if (!formData) {
      return null;
    }
    let formDataValue = formData.get(paramObj);
    if (formDetails && formDetails.formId) {
      formDataValue = formData.get(`${paramObj}_${formDetails.formIndex}`);
    }
    if (!formDataValue) {
      formDataValue = formData.get(paramObj);
    }
    return formDataValue && formDataValue.value ? formDataValue.value : null;
  }

  static checkStringEndsWith(str, endWithStr = "DD") {
    return str.endsWith(endWithStr);
  }


   static getDataFromObjectForComparing(key, value) {
    if (!ValidationUtils.checkValueExists(value)) {
      return null;
    }
    let data = null;
    if (value?.length && Array.isArray(value)) {
      data = value?.map(val => val?.id || val);
    } else if (
      value &&
      Object.prototype.toString.call(value) === '[object Object]'
    ) {
      if (
      FormPrefillUtils.checkStringEndsWith(key) &&
   ValidationUtils.checkValueExists(value.value)
      ) {
        data = value.value;
      } else if (ValidationUtils.checkValueExists(value.id)) {
        data = value.id;
      }
    } else if (ValidationUtils.checkValueExists(value)) {
      data = value;
    }
    return data;
  }


  static parseValueAsInt(value) {
    if (value) {
      const parsedInt = parseInt(value, 10);
      if (isNaN(parsedInt)) {
        value = value;
      } else {
        value = parsedInt;
      }
    }
    return value;
  }

  static setSelection(selectedOption, attributes, data, id) {
    if (!selectedOption) {
      return null;
    }
    if (id) {
      id = FormPrefillUtils.parseValueAsInt(id);
    }
    //multiselect select
    if (data && Array.isArray(data)) {
      selectedOption.clear();
      for (let i = 0; i < data.length; i++) {
        const arrayId = data[i];
        if (
          arrayId &&
          Object.prototype.toString.call(arrayId) === '[object Object]'
        ) {
          let arrayIdValue = arrayId.id || arrayId.value;
          selectedOption.set(
            FormPrefillUtils.parseValueAsInt(arrayIdValue),
            !selectedOption.get(arrayIdValue),
          );
        } else {
          selectedOption.set(
            FormPrefillUtils.parseValueAsInt(arrayId),
            !selectedOption.get(arrayId),
          );
        }
      }
    } else if (attributes && attributes.multiple) {
      if (selectedOption.has(id)) {
        selectedOption.delete(id, !selectedOption.get(id));
      } else {
        selectedOption.set(id, !selectedOption.get(id));
      }
    } else {
      selectedOption.clear();
      selectedOption.set(id, !selectedOption.get(id));
    }
    return selectedOption;
  }

  /**
   * Remove dash.
   * @param {*} value
   */
  static removeDash(value) {
    if (value) {
      return value.toString().replace(/-/g, '');
    }
    return value;
  }

  static convertToType(value, dataType) {
    if (ValidationUtils.checkValueExists(value)) {
      switch (dataType) {
        case 'string':
          value = `${value}`;
          break;
        case 'number':
          if (value == true) {
            value = 1;
          } else if (value == false) {
            value = 0;
          } else {
            value = parseInt(value, 10);
          }
          break;
        case 'date':
          value = new Date(value);
          break;
        case 'boolean':
          value = value ? true : false;
          break;
        case 'dateString':
          value = value.toString();
          break;
        case 'array':
          if (value && Array.isArray(value)) {
            value = value.map(dataObj => {
              return dataObj.id ? dataObj.id : dataObj;
            });
          } else {
            value = value.id ? [value.id] : [value];
          }
          break;
        default:
          break;
      }
    }
    return value;
  }

  static evaluateConstraints(constraints, values) {
    const regex = /(\b(?:[a-zA-Z]+\d+|\d+[a-zA-Z]+|[a-zA-Z]+)\b)/gi; // Matches word characters (alphanumeric + underscore)

    const getAvailableValue = key => {
      const value = values[key];
      return value && (value.id || value.id === 0) ? value.id : value || null;
    };
    if (
      !constraints ||
      (constraints &&
        typeof constraints == 'object' &&
        Object.keys(constraints).length == 0)
    ) {
      return true;
    }
    const {masterEquation, equations} = constraints;
    const availableValues = Object.fromEntries(
      equations.flatMap(equation =>
        equation.keys.map(key => [key.key, getAvailableValue(key.key)]),
      ),
    );
    let pattern = new RegExp(Object.keys(availableValues).join('|'), 'g');
    const evaluatedEachEquation = Object.fromEntries(
      equations.map(equation => {
        const substitutedEquation = equation.equation.replace(
          pattern,
          match => {
            const trimmedKey = match.trim();
            return availableValues[trimmedKey] !== undefined &&
              availableValues[trimmedKey]
              ? typeof availableValues[trimmedKey] == 'object' &&
                'id' in availableValues[trimmedKey]
                ? availableValues[trimmedKey]?.id
                : availableValues[trimmedKey]
              : null;
          },
        );
        return [equation.id, eval(substitutedEquation)];
      }),
    );

    const substitutedMasterEquation = masterEquation
      ? masterEquation.replace(regex, match => {
          const trimmedKey = match.trim();
          return evaluatedEachEquation[trimmedKey] !== undefined
            ? evaluatedEachEquation[trimmedKey]
            : null;
        })
      : true;
    return eval(substitutedMasterEquation);
  }

   static getUserDataFromEnquiry(enquiries) {
    if (
      enquiries?.[0]?.countryProductId == 3 ||
      (enquiries?.[0]?.countryProductId == 2 &&
        enquiries?.[0]?.journeyType >= 10)
    ) {
      let enquiry = {
        ...enquiries?.[0],
      };

      // relationshipId - 9, Self
      // relationshipId - 8, Spouse
      // relationshipId - 1, father
      // relationshipId - 2, mother
      // relationshipId - 5, Son
      // relationshipId - 6, Daughter
      // relationshipId - 10, Member

      // dateOfBirth
      // gender

      //spouseDateOfBirth
      // daughter1DateOfBirth ...daughter11DateOfBirth
      // son1DateOfBirth .... son11DateOfBirth
      // fatherDateOfBirth
      // motherDateOfBirth

      //member1DateOfBirth ...member8DateOfBirth
      //member1Gender ....member8Gender
      let memberInfo = {
        selfDateOfBirth: null,
        selfGender: null,
        selfIsPregnant: null,
        selfMaritalStatus: null,
        spouseDateOfBirth: null,
        spouseGender: null,
        spouseIsPregnant: null,
        spouseMaritalStatus: null,
        fatherDateOfBirth: null,
        motherDateOfBirth: null,
        son1DateOfBirth: null,
        son2DateOfBirth: null,
        son3DateOfBirth: null,
        son4DateOfBirth: null,
        son5DateOfBirth: null,
        son6DateOfBirth: null,
        son7DateOfBirth: null,
        son8DateOfBirth: null,
        son9DateOfBirth: null,
        son10DateOfBirth: null,
        son11DateOfBirth: null,
        daughter1DateOfBirth: null,
        daughter2DateOfBirth: null,
        daughter3DateOfBirth: null,
        daughter4DateOfBirth: null,
        daughter5DateOfBirth: null,
        daughter6DateOfBirth: null,
        daughter7DateOfBirth: null,
        daughter8DateOfBirth: null,
        daughter9DateOfBirth: null,
        daughter10DateOfBirth: null,
        daughter11DateOfBirth: null,
        member1DateOfBirth: null,
        member2DateOfBirth: null,
        member3DateOfBirth: null,
        member4DateOfBirth: null,
        member5DateOfBirth: null,
        member6DateOfBirth: null,
        member7DateOfBirth: null,
        member8DateOfBirth: null,
        member1Gender: null,
        member2Gender: null,
        member3Gender: null,
        member4Gender: null,
        member5Gender: null,
        member6Gender: null,
        member7Gender: null,
        member8Gender: null,
      };

      let relationshipIds = [];

      let self = enquiries?.find(
        enq => enq.relationshipId == 9 || enq.relationship?.id == 9,
      );
      if (self) {
        enquiry['selfDateOfBirth'] = self.dateOfBirth;
        enquiry['selfGender'] = self.gender;
        enquiry.selfIsPregnant = self.isPregnant;
        enquiry.selfMaritalStatus = self.maritalStatus?.id;

        memberInfo['selfDateOfBirth'] = self.enquiryId;
        memberInfo[`selfGender`] = self.enquiryId;
        memberInfo[`selfIsPregnant`] = self.enquiryId;
        relationshipIds.push(9);
      }

      let investorSelf = enquiries?.find(
        enq => enq.relationshipId == 15 || enq.relationship?.id == 15,
      );
      if (investorSelf) {
        enquiry.selfDateOfBirth = investorSelf.dateOfBirth;
        enquiry.selfGender = investorSelf.gender;
        enquiry.selfIsPregnant = investorSelf.isPregnant;
        enquiry.selfMaritalStatus = investorSelf.maritalStatus?.id;


        memberInfo['selfDateOfBirth'] = investorSelf.enquiryId;
        memberInfo[`selfGender`] = investorSelf.enquiryId;
        memberInfo[`selfIsPregnant`] = investorSelf.enquiryId;
        relationshipIds.push(15);
      }

      let spouse = enquiries?.find(
        enq => enq.relationshipId == 8 || enq.relationship?.id == 8,
      );
      if (spouse) {
        enquiry.spouseDateOfBirth = spouse.dateOfBirth;
        enquiry.spouseGender = spouse.gender;
        enquiry.spouseIsPregnant = spouse.isPregnant;
        enquiry.spouseMaritalStatus = spouse.maritalStatus?.id;

        memberInfo['spouseDateOfBirth'] = spouse.enquiryId;
        memberInfo[`spouseGender`] = spouse.enquiryId;
        memberInfo[`spouseIsPregnant`] = spouse.enquiryId;
        relationshipIds.push(8);
      } else {
        if (enquiry.spouseDateOfBirth) {
          delete enquiry.spouseDateOfBirth;
        }
        if (enquiry.spouseGender) {
          delete enquiry.spouseGender;
        }
        if (enquiry.spouseIsPregnant) {
          delete enquiry.spouseIsPregnant;
        }
        if (enquiry.spouseMaritalStatus) {
          delete enquiry.spouseMaritalStatus;
        }
      }

      let father = enquiries?.find(
        enq => enq.relationshipId == 1 || enq.relationship?.id == 1,
      );
      if (father) {
        enquiry.fatherDateOfBirth = father.dateOfBirth;
        memberInfo['fatherDateOfBirth'] = father.enquiryId;
        relationshipIds.push(1);
      }

      let mother = enquiries?.find(
        enq => enq.relationshipId == 2 || enq.relationship?.id == 2,
      );
      if (mother) {
        enquiry.motherDateOfBirth = mother.dateOfBirth;
        enquiry.motherGender = mother.gender;
        memberInfo['motherGender'] = mother.enquiryId;
        memberInfo['motherDateOfBirth'] = mother.enquiryId;
        relationshipIds.push(2);
      }

      let son = enquiries?.filter(
        enq => enq.relationshipId == 5 || enq.relationship?.id == 5,
      );
      if (son?.length) {
        son.map((sonObj, index) => {
          enquiry[`son${index + 1}DateOfBirth`] = sonObj.dateOfBirth;
          memberInfo[`son${index + 1}DateOfBirth`] = sonObj.enquiryId;
        });
        relationshipIds.push(5);
      }

      let daughter = enquiries?.filter(
        enq => enq.relationshipId == 6 || enq.relationship?.id == 6,
      );
      if (daughter?.length) {
        daughter.map((daughterObj, index) => {
          enquiry[`daughter${index + 1}DateOfBirth`] = daughterObj.dateOfBirth;
          memberInfo[`daughter${index + 1}DateOfBirth`] = daughterObj.enquiryId;
        });
        relationshipIds.push(6);
      }
      let member = enquiries?.filter(
        enq => enq.relationshipId == 10 || enq.relationship?.id == 10,
      );
      if (member?.length) {
        member.map((memberObj, index) => {
          enquiry[`member${index + 1}DateOfBirth`] = memberObj.dateOfBirth;
          enquiry[`member${index + 1}Gender`] = memberObj.gender;

          memberInfo[`member${index + 1}DateOfBirth`] = memberObj.enquiryId;
          memberInfo[`member${index + 1}Gender`] = memberObj.enquiryId;
        });
        relationshipIds.push(10);
      }
      enquiry.memberInfo = memberInfo;
      enquiry.relationshipIds = relationshipIds;
      if (enquiry.selfIsPregnant || enquiry.spouseIsPregnant) {
        enquiry.isFemalePregnant = 1;
      } else {
        enquiry.isFemalePregnant = 0;
      }
      return enquiry;
    }

    return enquiries?.[0];
  }

    static generatePayload(enquiryPayload, enquiry) {
      let finalPayload = {};
      if (enquiryPayload && enquiry) {
        for (let [key, value] of Object.entries(enquiryPayload)) {
          let prevValue = enquiry?.[key];
          let prevData = null;
  
          if (ValidationUtils.checkValueExists(prevValue)) {
            prevData = FormPrefillUtils.getDataFromObjectForComparing(key, prevValue);
          }
  
          const currentData = FormPrefillUtils.getDataFromObjectForComparing(key, value);
  
          if (!isEqual(currentData, prevData)) {
            finalPayload[key] = value;
          }
        }
      }
      return finalPayload;
    }
}