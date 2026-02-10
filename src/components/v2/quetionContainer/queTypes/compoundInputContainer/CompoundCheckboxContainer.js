import React, {useEffect, useMemo, useState} from 'react';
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
import CheckBoxV2 from '../../../../../common/v2/checkboxV2/CheckBoxV2';
import createStyles from './style';
import getColors from '../../../../../utilities/Color';
import { BaseUrl } from '../../../../../api/Configs';

const CompoundCheckboxContainer = ({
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
  const style = useMemo(() => createStyles(), []);
  const dispatch = useDispatch();
  const [isChildVisible, setIsChildVisible] = useState({});
  const [childrenCount, setChildrenCount] = useState({});
  const [currentPayloadFields, setCurrentPayloadFields] = useState([]);
  const Colors = getColors();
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
            return (
              i < (childrenCount[field.fieldId] || 1) &&
              isChildVisible[field.fieldId]
            );
          })
          .map(childField => {
            if (childField.fieldType == 'compound') {
              return childField?.fields?.map((field, i) => {
                newCurrentPayloadFields.push(field);
              });
            } else {
              newCurrentPayloadFields.push(childField);
            }
          });
      });
    setCurrentPayloadFields(newCurrentPayloadFields);
  }, [childrenCount, isChildVisible]);

  useEffect(() => {
    onMemberDetailHandler(
      Object.keys(isChildVisible).length ? currentPayloadFields : [],
    );
  }, [currentPayloadFields.length, isChildVisible]);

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
  const onMemberDetailHandler = currentPayloadFields => {
    let finalValue = {[field.fieldId]: currentPayloadFields};

    getValue(finalValue);
  };
  const fields = (field, i) => {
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
      case 'dobPicker':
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

        break;

      default:
        break;
    }
  };
  const childFieldVisiblityHandler = field => {
    let newIsChildVisible = {...isChildVisible};
    newIsChildVisible[field.fieldId] = newIsChildVisible[field.fieldId]
      ? !newIsChildVisible[field.fieldId]
      : true;
    setIsChildVisible({...newIsChildVisible});
  };
  const childCountHander = (field, range = {max: 0, min: 0}, type) => {
    let newChildrenCount = {...childrenCount};
    const {max, min} = range;

    let actionType = ['add', 'minus'].includes(type) ? type : 'minus';
    if (actionType == 'add') {
      if (max > (newChildrenCount[field.fieldId] || 1)) {
        newChildrenCount[field.fieldId] = newChildrenCount[field.fieldId]
          ? newChildrenCount[field.fieldId] + 1
          : 2;
        setChildrenCount(newChildrenCount);
      }
    } else {
      if (min < (newChildrenCount[field.fieldId] || 1)) {
        newChildrenCount[field.fieldId] = newChildrenCount[field.fieldId]
          ? newChildrenCount[field.fieldId] - 1
          : 1;
        setChildrenCount(newChildrenCount);
      }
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
                      <TouchableOpacity
                        onPress={() => {
                          childFieldVisiblityHandler(field);
                        }}
                        style={{width: '15%', marginRight: '2.5%'}}>
                        <CheckBoxV2
                          value={!!isChildVisible[field.fieldId]}
                          isCircular={false}
                        />
                      </TouchableOpacity>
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
                    {!!isChildVisible[field.fieldId] &&
                      field.childs.length > 1 && (
                        <View style={style.addContainer}>
                          <TouchableOpacity
                            onPress={() => {
                              childCountHander(
                                field,
                                {max: field?.childs?.length || 1, min: 1},
                                'minus',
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
                              childCountHander(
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

                  {!!isChildVisible[field.fieldId] &&
                    field?.childs
                      ?.filter((_, i) => {
                        return i < (childrenCount[field.fieldId] || 1);
                      })
                      .map(childField => {
                        if (childField.fieldType == 'compound') {
                          return childField.fields.map((field, i) => {
                            return fields(field, i);
                          });
                        } else {
                          return fields(childField, i);
                        }
                      })}
                </View>
              );
            })}
        </View>
      </TouchableWithoutFeedback>
    );
  };

  return (
    <View>
      <ScrollView
        indicatorStyle={'black'}>
        {createForm(field)}
      </ScrollView>
    </View>
  );
};

export default CompoundCheckboxContainer;
