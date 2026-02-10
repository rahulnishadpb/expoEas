import React, {useMemo, useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import CompundSelectionCardContainer from './CompundSelectionCardContainer';
import {myAccountQuestion} from '../../../myAccount/Reducer';
import {indivisuallScreenQuetion} from '../../Reducer';
import {quoteScreenQuestion} from '../../../../../../Reducer';

import CompoundDobInput from '../dobInput/CompoundDobInput';

import createStyles from './style';
import CompoundMobileNumbers from '../input/CompoundMobileNumbers';
import CompoundInputText from '../input/CompoundInputText';
import VerifyMobileNumberPopup from '../../../verifyMobileNumberPopup/VerifyMobileNumberPopup';
import VerifyEmailPopup from '../../../verifyEmailPopup/VerifyEmailPopup';
import getColors from '../../../../../utilities/Color';
import { BaseUrl } from '../../../../../api/Configs';
import AppUtils from '../../../../../utilities/AppUtils';

const CompoundInputMobileEmailContainer = ({
  title = `Search your Car’s Brand`,
  field = null,
  currentIndex,
  showIndividualFields = false,
  currentPayloadIds = [],
  value,
  from = null,
  getValue = () => {},
  errorFields = {},
  ...props
}) => {
  const dispatch = useDispatch();
  const [childrenCount, setChildrenCount] = useState({});
  const [currentPayloadFields, setCurrentPayloadFields] = useState([]);
  const [visiblity, setVisiblity] = useState(false);
  const [visiblityEmailPopup, setVisiblityEmailPopup] = useState(false);
  const [currentFieldChild, setCurrentFieldChild] = useState(null);
  const [mobileNumbers, setMobileNumbers] = useState([]);
  const [emails, setEmails] = useState([]);
  const [deleteByIds, setDeleteByIds] = useState([]);
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  useEffect(() => {
    let newMobileNumbers = [];
    let newEmails = [];
    let newChildrenCount = {};
    Object.entries(value).map(([key, value]) => {
      newChildrenCount[key] = newChildrenCount[key]
        ? newChildrenCount[key] + 1
        : value.length;
      if (key === 'memberMobileNumber') {
        newMobileNumbers.push(...value);
      }
      if (key === 'memberEmail') {
        newEmails.push(...value);
      }
    });
    setChildrenCount(newChildrenCount);
    setMobileNumbers(newMobileNumbers);
    setEmails(newEmails);
  }, [value]);

  useEffect(() => {
    let newCurrentPayloadFields = [];
    field?.fields
      .map((field, i) => {
        if (
          field.fieldId == 'fatherDateOfBirth' ||
          field.fieldId == 'motherDateOfBirth'
        ) {
          return {
            ...field,
            childs: [
              {
                fieldId: field.fieldId,
                trackingId: field.trackingId,
                fieldType: 'date',
                dataType: 'string',
                label: field.label,
                info: field.info,
                attributes: {
                  placeholder: 'Select date of birth',
                  notFormMember: false,
                  required: false,
                  defaultError: 'Date of birth is required',
                  keyboardType: 'numeric',
                },
                childs: [],
                isSearchable: true,
                fetch: true,
                validations: [...field.validations],
                constraints: null,
                fetchOptions: {
                  url: `${BaseUrl()}/user/relationship/daughter/ageoptions?countryProductId=3`,
                  param: null,
                  idKey: 'id',
                  valueKey: 'name',
                  async: false,
                },
                dynamicField: true,
              },
            ],
          };
        } else {
          return field;
        }
      })
      .map((field, i) => {
        field?.childs
          ?.filter((_, i) => {
            return i < (childrenCount[field.fieldId] || 1);
          })
          .map((childField, index) => {
            if (childField.fieldType == 'compound') {
              return childField.fields.map((field, i) => {
                newCurrentPayloadFields.push(field);
              });
            } else {
              newCurrentPayloadFields.push(childField);
            }
          });
      });
    setCurrentPayloadFields(newCurrentPayloadFields);
  }, [childrenCount]);
  useEffect(() => {
    let newCurrentPayloadFields = [];
    field?.fields
      .map((field, i) => {
        if (
          field.fieldId == 'fatherDateOfBirth' ||
          field.fieldId == 'motherDateOfBirth'
        ) {
          return {
            ...field,
            childs: [
              {
                fieldId: field.fieldId,
                trackingId: field.trackingId,
                fieldType: 'date',
                dataType: 'string',
                label: field.label,
                info: field.info,
                attributes: {
                  placeholder: 'Select date of birth',
                  notFormMember: false,
                  required: false,
                  defaultError: 'Date of birth is required',
                  keyboardType: 'numeric',
                },
                childs: [],
                isSearchable: true,
                fetch: true,
                validations: [...field.validations],
                constraints: null,
                fetchOptions: {
                  url: `${BaseUrl()}/user/relationship/daughter/ageoptions?countryProductId=3`,
                  param: null,
                  idKey: 'id',
                  valueKey: 'name',
                  async: false,
                },
                dynamicField: true,
              },
            ],
          };
        } else {
          return field;
        }
      })
      .map((field, i) => {
        field?.childs
          ?.filter((_, i) => {
            return i < (childrenCount[field.fieldId] || 1);
          })
          .map((childField, index) => {
            if (childField.fieldType == 'compound') {
              return childField.fields.map((field, i) => {
                newCurrentPayloadFields.push(field);
              });
            } else {
              if (
                field.fieldId == 'memberMobileNumber' &&
                index <= mobileNumbers.length - 1
              ) {
                dispatcher({[childField.fieldId]: mobileNumbers[index]});
              } else if (
                field.fieldId == 'memberEmail' &&
                index <= emails.length - 1
              ) {
                dispatcher({[childField.fieldId]: emails[index]});
              }
            }
          });
      });

    getValue({
      [field.fieldId]: {
        email: emails
          .map(item => {
            if (typeof item === 'object' && item !== null) {
              return item;
            } else {
              return {value: item};
            }
          })
          .filter(item => !('id' in item)),
        mobileNumber: mobileNumbers
          .map(item => {
            if (typeof item === 'object' && item !== null) {
              return item;
            } else {
              return {value: item};
            }
          })
          .filter(item => !('id' in item)),
        deleteByIds,
      },
    });
  }, [emails.length, mobileNumbers.length, deleteByIds.length]);

  const dispatcher = params => {
    if (from == 'My_Account') {
      return dispatch(myAccountQuestion({...params}));
    } else if (from == 'quote') {
      return dispatch(quoteScreenQuestion({...params}));
    } else {
      return dispatch(indivisuallScreenQuetion({...params}));
    }
  };
  const states = useSelector(state => {
    switch (from) {
      case 'My_Account':
        return state.myaccount;
      case 'quote':
        return state.APIWrapperReducer;

      default:
        return state.quetion;
    }
  });

  const fields = (field, i, parentFeild) => {
    switch (field.fieldType) {
      case 'dropdown':
      case 'inputWithOptions':
      case 'simpleDropdown':
      case 'selection':
        return (
          <CompundSelectionCardContainer
            field={field}
            title={field.label}
            showIndividualFields={false}
            value={states[field.fieldId]}
            isError={!!errorFields[field.fieldId]}
            errorMsg={errorFields[field.fieldId]}
          />
        );
      case 'date':
        return (
          <CompoundDobInput
            field={field}
            placeholder={field.attributes.placeholder}
            title={field.label}
            key={i}
            currentIndex={i}
            value={states[field.fieldId]}
            isBackButtonPressed={states.isBackButtonPressed}
            useAsCalender={false}
            isError={!!errorFields[field.fieldId]}
            errorMsg={errorFields[field.fieldId]}
          />
        );
      case 'mobile':
        return (
          <CompoundMobileNumbers
            field={field}
            placeholder={field.attributes.placeholder}
            title={field?.label}
            key={i}
            currentIndex={i}
            value={
              states[field.fieldId]?.value?.split('+971-')[1] ||
              states[field.fieldId]
            }
            isBackButtonPressed={states.isBackButtonPressed}
            useAsCalender={false}
            isError={!!errorFields[field.fieldId]}
            errorMsg={errorFields[field.fieldId]}
            isPrimary={i == 0}
            showDeleteButton={i !== 0}
            deleteHandler={field => deleteHandler(field, i, parentFeild)}
            from={from}
          />
        );
      case 'input':
        return (
          <CompoundInputText
            field={field}
            placeholder={field.attributes.placeholder}
            title={field?.label}
            key={i}
            currentIndex={i}
            value={states[field.fieldId]?.value || states[field.fieldId]}
            isBackButtonPressed={states.isBackButtonPressed}
            useAsCalender={false}
            isError={!!errorFields[field.fieldId]}
            errorMsg={errorFields[field.fieldId]}
            isPrimary={i == 0}
            showDeleteButton={i !== 0}
            deleteHandler={field => deleteHandler(field, i, parentFeild)}
            from={from}
          />
        );

        break;

      default:
        break;
    }
  };

  const childCountHander = (field, range = {max: 0, min: 0}, type, input) => {
    let newChildrenCount = {...childrenCount};
    const {max, min} = range;
    let newMobileNumbers = [...mobileNumbers];
    let newEmails = [...emails];
    let actionType = ['add', 'minus'].includes(type) ? type : 'minus';
    if (actionType == 'add') {
      if (max > (newChildrenCount[field.fieldId] || 1)) {
        newChildrenCount[field.fieldId] = newChildrenCount[field.fieldId]
          ? newChildrenCount[field.fieldId] + 1
          : 2;
        setChildrenCount(newChildrenCount);

        if (field.fieldId == 'memberMobileNumber') {
          newMobileNumbers.push(input);
          setMobileNumbers(newMobileNumbers);
        } else {
          newEmails.push(input);
          setEmails(newEmails);
        }
      }
    } else {
      if (min < (newChildrenCount[field.fieldId] || 1)) {
        newChildrenCount[field.fieldId] = newChildrenCount[field.fieldId]
          ? newChildrenCount[field.fieldId] - 1
          : 1;
        let newDelectedIdArray = [...deleteByIds];

        setChildrenCount(newChildrenCount);
        if (field.fieldId == 'memberMobileNumber') {
          if (mobileNumbers[input].id) {
            newDelectedIdArray.push(mobileNumbers[input].id);
          }
          newMobileNumbers.splice(input, 1);
          setMobileNumbers(newMobileNumbers);
        } else {
          if (emails[input].id) {
            newDelectedIdArray.push(emails[input].id);
          }
          newEmails.splice(input, 1);
          setEmails(newEmails);
        }
        setDeleteByIds(newDelectedIdArray);
      }
    }
  };

  const deleteHandler = (deltedField, key, parentFeild) => {
    AppUtils.showAlert(
      {
        title: `Are you sure you want to delete the ${parentFeild.label}?`,
        message: '',
        okMessage: 'OK',
        negativeMessage: '',
        cancelable: true,
      },
      status =>
        status &&
        childCountHander(
          parentFeild,
          {max: parentFeild?.childs?.length || 1, min: 1},
          'minus',
          key, //Passing key(index) as input
        ),
    );
  };

  const addMobileNumber = (field, range = {max: 0, min: 0}, type) => {
    setCurrentFieldChild({field, range, type});
    if (field.fieldId == 'memberMobileNumber') {
      setVisiblity(true);
    } else {
      setVisiblityEmailPopup(true);
    }
  };
  const createForm = compoundFields => {
    return (
      <TouchableWithoutFeedback onPress={() => console.log('Pressed')}>
        <View style={{width: '95%', marginHorizontal: '2.5%'}}>
          {compoundFields.fields
            .map((field, i) => {
              if (
                field.fieldId == 'fatherDateOfBirth' ||
                field.fieldId == 'motherDateOfBirth'
              ) {
                return {
                  ...field,
                  childs: [
                    {
                      fieldId: field.fieldId,
                      trackingId: field.trackingId,
                      fieldType: 'date',
                      dataType: 'string',
                      label: field.label,
                      info: field.info,
                      attributes: {
                        placeholder: 'Select date of birth',
                        notFormMember: false,
                        required: false,
                        defaultError: 'Date of birth is required',
                        keyboardType: 'numeric',
                      },
                      childs: [],
                      isSearchable: true,
                      fetch: true,
                      validations: [...field.validations],
                      constraints: null,
                      fetchOptions: {
                        url: `${BaseUrl()}/user/relationship/daughter/ageoptions?countryProductId=3`,
                        param: null,
                        idKey: 'id',
                        valueKey: 'name',
                        async: false,
                      },
                      dynamicField: true,
                    },
                  ],
                };
              } else {
                return field;
              }
            })
            .map((field, i) => {
              return (
                <View
                  key={`${field.label}` + i}
                  style={{marginVertical: '2.5%'}}>
                  <View style={style.headerContainer}>
                    <View style={style.checkboxContainer}>
                      <View>
                        <Text
                          style={[
                            style.labelText,
                            errorFields[compoundFields.fieldId] && {
                              color: Colors.RED,
                            },
                          ]}>
                          {field.label}
                        </Text>
                      </View>
                    </View>
                    {field.childs.length > 1 && (
                      <View style={style.addContainer}>
                        <TouchableOpacity
                          onPress={() => {
                            childCountHander(
                              field,
                              {max: field?.childs?.length || 1, min: 1},
                              'minus',
                              childrenCount[field.fieldId] - 1,
                            );
                          }}>
                          <View
                            style={
                              (childrenCount[field.fieldId] || 1) > 1
                                ? style.checkBoxMinus
                                : style.checkBoxMinusDisabled
                            }>
                            <Text style={style.checkText}>{`-`}</Text>
                          </View>
                        </TouchableOpacity>

                        <Text style={style.checkText}>
                          {childrenCount[field.fieldId] || 1}
                        </Text>
                        <TouchableOpacity
                          onPress={() => {
                            addMobileNumber(
                              field,
                              {max: field?.childs?.length || 1, min: 1},
                              'add',
                            );
                          }}>
                          <View
                            style={
                              (childrenCount[field.fieldId] || 1) <
                              field?.childs?.length
                                ? style.checkBoxMinus
                                : style.checkBoxMinusDisabled
                            }>
                            <Text style={style.checkText}>{`+`}</Text>
                          </View>
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>

                  {field?.childs
                    ?.filter((_, i) => {
                      return i < (childrenCount[field.fieldId] || 1);
                    })
                    .map((childField, childIndex) => {
                      let parentFeild = field;
                      if (childField.fieldType == 'compound') {
                        return childField.fields.map((field, index) => {
                          return (
                            <View key={field.label}>
                              {fields(field, childIndex, parentFeild)}
                            </View>
                          );
                        });
                      } else {
                        return (
                          <View key={childField.label}>
                            {fields(childField, childIndex, parentFeild)}
                          </View>
                        );
                      }
                    })}
                </View>
              );
            })}
        </View>
      </TouchableWithoutFeedback>
    );
  };

  const visiblityHandler = () => {
    setVisiblity(!visiblity);
  };
  const visiblityEmailHandler = () => {
    setVisiblityEmailPopup(!visiblityEmailPopup);
  };
  const userInputNumberHandler = item => {
    if (item.OTPSucess && currentFieldChild) {
      childCountHander(
        currentFieldChild.field,
        currentFieldChild.range,
        currentFieldChild.type,
        item.phoneNumber,
      );
    }
  };
  const userInputEmailHandler = value => {
    if (value && currentFieldChild) {
      childCountHander(
        currentFieldChild.field,
        currentFieldChild.range,
        currentFieldChild.type,
        value,
      );
    }
  };
  return (
    <View>
      <VerifyMobileNumberPopup
        visiblityHandler={visiblityHandler}
        visiblity={visiblity}
        getValue={userInputNumberHandler}
      />
      <VerifyEmailPopup
        visiblityHandler={visiblityEmailHandler}
        visiblity={visiblityEmailPopup}
        getValue={userInputEmailHandler}
      />
      <ScrollView
        indicatorStyle={'black'}>
        {createForm(field)}
      </ScrollView>
    </View>
  );
};

export default CompoundInputMobileEmailContainer;
