import React, {useState, useEffect} from 'react';
import {useCallback, useRef} from 'react';
import {View, TouchableOpacity, Text} from 'react-native';
import {useIsFocused} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {indivisuallScreenQuetion} from '../../Reducer';
import DobInput from '../dobInput/DobInput';
import OptionCard from '../optionCard/OptionCard';
import {fetchOptions} from '../../api/quetionApiCall';
import {useMemo} from 'react';
import createStyles from './style';
import ValidationUtils from '../../../../../utilities/ValidationUtils';
import StorageKeys from '../../../../../utilities/keys/StorageKeys';
import StorageUtils from '../../../../../utilities/StorageUtils';

const CheckBoxDob = ({
  field = null,
  value = null,
  getValue = value => value,
  getPayload = (payload, isError) => {
    payload, isError;
  },
  ...props
}) => {
  const [state, setState] = useState({[field.label]: value});
  const [countryProductId, setCountryProductId] = useState(null);
  const [genderOption, setGenderOption] = useState([]);
  const isFocused = useIsFocused();
  const [option, setOption] = useState({
    key: field.fieldId,
    text: field.label,
  });
  const dispatch = useDispatch();
  let countRef = useRef(0);
  const states = useSelector(state => state.quetion);
  const style = useMemo(() => createStyles(), []);
  const [childrenCount, setChildrenCount] = useState(0);

  const createPayloadForNextJson = (fields, action) => {
    try {
      let countryProductIdObj = StorageUtils.getDataFromStorage(
        StorageKeys.COUNTRYPRODUCT_ID,
      );
      let currentPayloadIds = [];
      if (countryProductIdObj == 2) {
        fields?.map(childFields => {
          childFields.fields.map(child => {
            currentPayloadIds.push(child.fieldId);
          });
        });
      } else {
        fields?.map(child => {
          currentPayloadIds.push(child.fieldId);
        });
      }
      let isError = false;
      currentPayloadIds.length < 1
        ? (isError = true)
        : currentPayloadIds.map(currentPayloadId => {
            isError = !!!states[currentPayloadId];
          });

      dispatch(
        indivisuallScreenQuetion({
          isError,
          memberDetailsPayloadIds: currentPayloadIds,
        }),
      );
      return currentPayloadIds;
    } catch (error) {
      console.log(error);
    }
  };

  // useEffect(() => {
  //   getValue(state);
  // }, [state[field.label]]);

  useEffect(() => {
    (() => {
      try {
        let countryProductIdObj = StorageUtils.getDataFromStorage(
          StorageKeys.COUNTRYPRODUCT_ID,
        );
        setCountryProductId(countryProductIdObj);
        if (
          isFocused &&
          countryProductIdObj == 3 &&
          field.childs &&
          field.childs.length > 0
        ) {
          dispatch(
            indivisuallScreenQuetion({
              isError: true,
            }),
          );
        }
        if (
          isFocused &&
          countryProductIdObj == 2
        ) {
          setChildrenCount(states.memberDetailsPayloadIds.length / 2);
          if (states.memberDetailsPayloadIds.length) {
            setState({
              [field.label]: true,
              isError: false,
            });
          }
        }
      } catch (error) {
        console.log(error);
      }
    })();

    dispatch(
      indivisuallScreenQuetion({
        isMemberFormType: true,
        isError: false,
      }),
    );

    return () => {
      if (isFocused) {
        setTimeout(() => {
          dispatch(
            indivisuallScreenQuetion({
              isMemberFormType: false,
            }),
          );
        }, 500);
      }
    };
  }, [isFocused]);

  const genderFetchOptionHandler = useCallback(
    async props => {
      let genderOptions = await fetchOptions(props, props.refUrl);
      setGenderOption(genderOptions);
    },
    [genderOption.length],
  );

  const addHandler = (name, max = 9, childs) => {
    if (childrenCount < max) {
      let updatedFields =
        field.childs &&
        field.childs.length > 0 &&
        field.childs.filter((chid, i) => i < childrenCount + 1);
      createPayloadForNextJson(updatedFields);
      setChildrenCount(childrenCount + 1);
    }
  };

  const addhHealthHandler = (name, max = 9, childs) => {
    if (childrenCount < max) {
      let currentPayloadIds = [...states.memberDetailsPayloadIds];

      if (field.childs && field.childs.length > 0) {
        if (
          childs[childrenCount].fields &&
          childs[childrenCount].fields.length > 0
        ) {
          childs[childrenCount].fields.map(childfield => {
            currentPayloadIds.push(childfield.fieldId);
          });
        } else {
          currentPayloadIds.push(childs[childrenCount].fieldId);
        }
      } else {
        currentPayloadIds.push(field.fieldId);
      }

      let isError = false;
      currentPayloadIds.length < 1
        ? (isError = true)
        : currentPayloadIds.map(currentPayloadId => {
            isError = !!!states[currentPayloadId];
          });

      dispatch(
        indivisuallScreenQuetion({
          isError,
          memberDetailsPayloadIds: currentPayloadIds,
        }),
      );
      setChildrenCount(childrenCount + 1);
    }
  };
  const decreseHandler = (name, min = 1, childs) => {
    if (childrenCount > min) {
      let updatedFields =
        field.childs &&
        field.childs.length > 0 &&
        field.childs.filter((chid, i) => i < childrenCount - 1);
      createPayloadForNextJson(updatedFields);
      setChildrenCount(childrenCount - 1);
    }
  };
  const decreseHealthHandler = (name, min = 1, childs) => {
    if (childrenCount > min) {
      let currentPayloadIds = [...states.memberDetailsPayloadIds];
      if (
        childs[childrenCount - 1].fields &&
        childs[childrenCount - 1].fields.length > 0
      ) {
        childs[childrenCount - 1].fields.map(childfield => {
          currentPayloadIds = currentPayloadIds.filter(
            id => id != childfield.fieldId,
          );
        });
      } else {
        currentPayloadIds = currentPayloadIds.filter(
          id => id != childs[childrenCount - 1].fieldId,
        );
      }

      let isError = false;
      currentPayloadIds.length < 1
        ? (isError = true)
        : currentPayloadIds.map(currentPayloadId => {
            isError = !!!states[currentPayloadId];
          });
      dispatch(
        indivisuallScreenQuetion({
          isError,
          memberDetailsPayloadIds: currentPayloadIds,
        }),
      );

      setChildrenCount(childrenCount - 1);
    }
  };
  const onCheckBoxPressHealthHandler = () => {
    let isNestedChildError = false;
    if (!!state[field.label]) {
      let currentPayloadIds = [...states.memberDetailsPayloadIds];
      if (field.childs) {
        field.childs.map(child => {
          if (child.fields && child.fields.length > 0) {
            child.fields.map(childField => {
              currentPayloadIds = currentPayloadIds.filter(
                id => id != childField.fieldId,
              );
            });
            if (currentPayloadIds.length < 1) {
              isNestedChildError = true;
            }
          } else {
            currentPayloadIds = currentPayloadIds.filter(
              id => id != child.fieldId,
            );
          }
        });
        setChildrenCount(0);
      } else {
        currentPayloadIds = currentPayloadIds.filter(id => id != field.fieldId);
      }
      let isError = false;

      currentPayloadIds.length < 1
        ? (isError = true)
        : currentPayloadIds.map(currentPayloadId => {
            isError = !!!states[currentPayloadId];
          });

      dispatch(
        indivisuallScreenQuetion({
          isError: isNestedChildError || false,
          memberDetailsPayloadIds: currentPayloadIds,
        }),
      );
    } else {
      let currentPayloadIds = [...states.memberDetailsPayloadIds];
      if (field.childs) {
        if (childrenCount == 0) {
          dispatch(
            indivisuallScreenQuetion({
              isMemberFormType: true,
            }),
          );
          setChildrenCount(1);
        }
      }
      if (field.childs && field.childs.length > 0) {
        if (field.childs[0].fields && field.childs[0].fields.length > 0) {
          field.childs[0].fields.map(childfield => {
            currentPayloadIds.push(childfield.fieldId);
          });
        } else {
          currentPayloadIds.push(field.childs[0].fieldId);
        }
      } else {
        currentPayloadIds.push(field.fieldId);
      }
      // field.childs && field.childs.length > 0
      //   ? currentPayloadIds.push(field.childs[0].fieldId)
      //   : currentPayloadIds.push(field.fieldId);
      let isError = false;
      currentPayloadIds.length < 1
        ? (isError = true)
        : currentPayloadIds.map(currentPayloadId => {
            isError = !!!states[currentPayloadId];
          });

      dispatch(
        indivisuallScreenQuetion({
          isError,
          memberDetailsPayloadIds: currentPayloadIds,
        }),
      );
    }
    setState({
      [field.label]: !!!state[field.label],
      isError: false,
    });
  };
  const onCheckBoxPressHandler = () => {
    if (childrenCount == 0) {
      dispatch(
        indivisuallScreenQuetion({
          isMemberFormType: true,
        }),
      );
      setChildrenCount(1);
      let updatedFields =
        field.childs && field.childs.length > 0 ? [field.childs[0]] : [field];
      createPayloadForNextJson(updatedFields);
    } else if (!!state[field.label]) {
      dispatch(
        indivisuallScreenQuetion({
          isMemberFormType: false,
        }),
      );
      // createPayloadForNextJson([]);
    } else if (childrenCount) {
      let updatedFields =
        field.childs &&
        field.childs.length > 0 &&
        field.childs.filter((chid, i) => i < childrenCount);
      dispatch(
        indivisuallScreenQuetion({
          isMemberFormType: true,
        }),
      );
      createPayloadForNextJson(updatedFields);
    }

    setState({
      [field.label]: !!!state[field.label],
      isError: false,
    });
  };
  const onGenderPressHandler = (gender, field) => {
    const {name, id} = gender;
    dispatch(
      indivisuallScreenQuetion({
        [field.fieldId]: id,
        isError: !!!id,
      }),

      console.warn({[field.fieldId]: id}),
    );
  };
  return (
    <TouchableOpacity style={style.checkBoxMainContainer}>
      <View key={option.key} style={style.checkboxContainer}>
        <View style={{width: '60%'}}>
          <TouchableOpacity
            onPress={() => {
              countryProductId == 3
                ? onCheckBoxPressHealthHandler()
                : onCheckBoxPressHandler();
            }}
            style={{flexDirection: 'row'}}>
            <View
              style={
                state[field.label]
                  ? style.checkboxChecked
                  : style.checkboxUnchecked
              }>
              {state[field.label] && <Text style={style.checkmark}>✓</Text>}
            </View>
            <Text
              style={
                state[field.label] ? style.labelActive : style.labelUnActive
              }>
              {option.text}
            </Text>
          </TouchableOpacity>
        </View>
        <View style={{width: '40%'}}>
          {field.childs && !!state[field.label] && (
            <View style={style.addContainer}>
              <TouchableOpacity
                onPress={() => {
                  countryProductId == 3
                    ? decreseHealthHandler(field.fieldId, 1, field.childs)
                    : decreseHandler(field.fieldId, 1, field.childs);
                }}>
                <View
                  style={
                    childrenCount > 1
                      ? style.checkBoxMinus
                      : style.checkBoxMinusDisabled
                  }>
                  <Text style={style.checkText}>{`-`}</Text>
                </View>
              </TouchableOpacity>

              <Text style={style.checkText}>{childrenCount}</Text>
              <TouchableOpacity
                onPress={() => {
                  countryProductId == 3
                    ? addhHealthHandler(
                        field.fieldId,
                        field.childs.length,
                        field.childs,
                      )
                    : addHandler(
                        field.fieldId,
                        field.childs.length,
                        field.childs,
                      );
                }}>
                <View style={style.checkBoxMinus}>
                  <Text style={style.checkText}>{`+`}</Text>
                </View>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
      {!!state[field.label] &&
        (field.childs ? (
          field.childs.map((child, i) => {
            if (i <= childrenCount - 1) {
              if (!child.fields) {
                return (
                  <View style={style.checkBoxSubSection} key={i}>
                    <Text style={style.text1}>{child.label}</Text>
                    <View style={{width: '100%'}}>
                      <DobInput
                        value={states[child.fieldId]}
                        isSubmitHit={props.isSubmitHit}
                        title={child.info}
                        field={child}
                      />
                    </View>
                  </View>
                );
              } else if (child.fields && child.fields.length) {
                let child1 = null;
                let child2 = null;
                child.fields &&
                  child.fields.map((child, i) => {
                    if (i == 0) {
                      child1 = child;
                    } else {
                      if (countRef.current == 0) {
                        genderFetchOptionHandler(child.fetchOptions);
                      }
                      countRef.current = countRef.current + 1;

                      child2 = child;
                    }
                  });

                return (
                  <View style={style.checkBoxSubSection} key={i}>
                    <Text
                      style={
                        props.isSubmitHit && !states[child1.fieldId]
                          ? style.text1Error
                          : style.text1
                      }>
                      {child.label}
                    </Text>
                    <View style={{width: '100%'}}>
                      <DobInput
                        from={'CheckBoxDob'}
                        value={states[child1.fieldId]}
                        isSubmitHit={props.isSubmitHit}
                        title={child1.info}
                        field={child1}
                      />
                    </View>
                    <Text
                      style={
                        props.isSubmitHit && !states[child2.fieldId]
                          ? style.text1Error
                          : style.text1
                      }>
                      {child2.label}
                    </Text>
                    <View
                      style={{
                        width: '100%',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                      }}>
                      {genderOption &&
                        genderOption.map((op, i) => {
                          return (
                            <TouchableOpacity
                              onPress={() => {
                                onGenderPressHandler(op, child2);
                              }}
                              key={i}
                              style={{width: '45%'}}>
                              <OptionCard
                                isActive={
                                  ValidationUtils.checkValueExists(
                                    states[child2.fieldId],
                                  ) && op.id == states[child2.fieldId]
                                }
                                textCenter={true}
                                text={op.name}
                              />
                            </TouchableOpacity>
                          );
                        })}
                    </View>
                  </View>
                );
              }
            }
          })
        ) : (
          <View style={style.checkBoxSubSection}>
            <Text style={style.text1}>{option.text}</Text>
            <View style={{width: '100%'}}>
              <DobInput
                from="CheckBoxDob"
                value={states[field.fieldId]}
                isSubmitHit={props.isSubmitHit}
                title={field.info}
                field={field}
              />
            </View>
          </View>
        ))}
    </TouchableOpacity>
  );
};

export default CheckBoxDob;
