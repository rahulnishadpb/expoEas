import React, {useEffect, useState, useRef} from 'react';
import {
  View,
  Text,
  TextInput,
  Animated,
  Easing,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Image,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {indivisuallScreenQuetion} from '../../Reducer';
import {myAccountQuestion} from '../../../myAccount/Reducer';
import UseError from '../../../../../utilities/customHooks/UseError';
import {useMemo} from 'react';
import createStyles from './style';
import getColors from '../../../../../utilities/Color';
import Strings from '../../../../../utilities/Strings';

const InputMobileTermNumber = ({
  from = null,
  title = 'Mobile Number',
  placeholder = 'Mobile Number',
  keyboardType = 'default',
  value = null,
  maxLen = 9,
  getValue = value => value,
  deleteHandler = value => value,
  field = null,
  isPrimary = false,
  showDeleteButton = false,
  disabled = false,
  isMulti = false,
  isErrorOccured = false,
  errorOccuredMessage = '',
  regex = '^5[0-9]{8}$',
  ...props
}) => {
  const [isTop, setIsTop] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isErrorOccuredNew, setIsErrorOccuredNew] = useState(false);
  const [setTestValidations, setTestValue, isError, errorMessage] = UseError();
  const style = useMemo(() => createStyles(), []);
  const [state, setState] = useState({[title]: value ? `${value}` : ''});
  const Colors = getColors();
  const dispatch = useDispatch();
  const states = useSelector(state => {
    return from == 'My_Account' ? state.myaccount : state.quetion;
  });
  useEffect(() => {
    setState({[title]: value ? `${value}` : ''});
  }, [value]);

  const animatedValue = useRef(new Animated.Value(0)).current;
  const focusRef = useRef();
  const dispatcher = params => {
    if (from == 'My_Account') {
      return dispatch(myAccountQuestion({...params}));
    } else {
      return dispatch(indivisuallScreenQuetion({...params}));
    }
  };
  const startAnimation = toValue => {
    Animated.timing(animatedValue, {
      toValue,
      duration: 100,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start(() => {
      setIsTop(1);
    });
  };
  const initalStartAnimation = toValue => {
    Animated.timing(animatedValue, {
      toValue,
      duration: 10,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start(() => {
      setIsTop(1);
    });
  };
  const stopAnimation = toValue => {
    Animated.timing(animatedValue, {
      toValue,
      duration: 100,
      easing: Easing.linear,
      useNativeDriver: true,
    }).stop(() => {
      setIsTop(0);
    });
  };

  useEffect(() => {
    if (state[title]) {
      stopAnimation(0);
    } else {
      initalStartAnimation(1);
    }
  }, []);
  useEffect(() => {
    //  from multi input only  :TODO
    if (from == 'My_Account' && isMulti) {
      setState({[title]: value ? `${value}` : ''});
      getValue({[field.fieldId]: value ? `${value}` : '', isError});
    }
  }, [value]);

  useEffect(() => {
    if (!isMulti) {
      if (props.isSubmitHit && value) {
        setTestValidations(field.validations);
        setTestValue(parseInt(value));
      }
    }
  }, [props.isSubmitHit]);

  useEffect(() => {
    dispatcher({isError: isError});
    setIsErrorOccuredNew(isError);
  }, [isError]);
  useEffect(() => {
    setIsErrorOccuredNew(isErrorOccured);
  }, [isErrorOccured]);
  useEffect(() => {
    dispatcher({isError: isErrorOccuredNew});
  }, [isErrorOccuredNew]);

  const onchangeTextHanlder = (text, name) => {
    const reg = new RegExp('^[0-9]+$|^$');
    if (text.includes('*')) {
      text = '';
    }
    if (!reg.test(text)) {
      return;
    }
    if(text.length > maxLen){
      return;
    }

    getValue({[name]: text});
    setState({[name]: text});
    setTestValidations(field.validations);

    setTestValue(parseInt(text));
    dispatcher({
      [field.fieldId]: parseInt(text),
      isSubmitHit: false,
      ...{altMobileNumber: `${375}-${text}`},
    });
  };
  const translateY = animatedValue.interpolate({
    inputRange: [0, 30],
    outputRange: [-55, 850],
    extrapolate: 'clamp',
  });
  const onFocusHandler = () => {
    startAnimation(0);
    setIsFocused(true);
    // bellow code has created cursor issue in android
    // const textLength = state[title].length || 0;
    // textLength > 0 &&
    //   focusRef?.current?.setNativeProps({
    //     selection: {
    //       start: textLength,
    //       end: textLength,
    //     },
    //   });
  };
  const onPlaceholderPress = () => {
    startAnimation(0);
    focusRef.current.focus();
    setIsFocused(true);
  };
  const onBlurHandler = () => {
    if (!state[title]) {
      startAnimation(1);
    }
    setIsFocused(false);
  };
  return (
    <View style={style.inputMainContainer}>
      <Animated.View
        style={[
          state[title] ? style.label : style.labelGray,
          {transform: [{translateY}]},
        ]}>
        <Text
          onPress={() => {
            onPlaceholderPress();
          }}
          style={
            isError || isErrorOccuredNew
              ? style.labelTextError
              : state[title] || isFocused
              ? style.labelText
              : style.labelTextGray
          }>
          {' '}
          {title}
        </Text>
      </Animated.View>
      <TouchableWithoutFeedback
        onPress={() => {
          onPlaceholderPress();
        }}>
        <View
          style={[
            isError || isErrorOccuredNew
              ? style.inputContainerError
              : style.inputContainer,
            disabled && style.disabledInputContainer,
          ]}>
          <Text style={style.NumText}>+971</Text>
          <View
            style={
              !isFocused
                ? state[title]
                  ? style.inputTextContainer
                  : style.inputTextContainerFocused
                : style.inputTextContainer
            }>
            <View>
              <TextInput
                maxLength={maxLen}
                style={[
                  style.inputTextNumber,
                  disabled && style.disabledInputTextNumber,
                ]}
                keyboardType={keyboardType ? keyboardType : 'phone-pad'}
                onChangeText={text => {
                  if (disabled) {
                    return;
                  }
                  onchangeTextHanlder(text, title);
                }}
                onFocus={() => {
                  onFocusHandler();
                }}
                onBlur={() => {
                  onBlurHandler();
                }}
                focusable={!disabled}
                ref={focusRef}
                name={title}
                value={state[title]}
                editable={!disabled}
                selectTextOnFocus={!disabled}
                key={title}
              />
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
      {isPrimary && (
        <View style={style.isPrimaryOrDeleteButton}>
          <Image
            style={{
              height: 20,
              marginHorizontal: 5,
              width: 20,
            }}
            source={require('../../../../../assets/v2/checkmark-circle.png')}
          />
          <Text style={style.primaryText}>{Strings.PRIMARY}</Text>
        </View>
      )}
      {showDeleteButton && (
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            position: 'absolute',
            left: '85%',
            marginHorizontal: 10,
            bottom: '20%',
            alignItems: 'center',
            height: 30,
            width: 30,
          }}
          onPress={() => {
            console.warn('HIT');
            deleteHandler(field);
          }}>
          <Image
            style={{
              height: 20,
              marginHorizontal: 5,
              width: 20,
            }}
            source={require('../../../../../assets/v2/trash-mobile-app.png')}
          />
        </TouchableOpacity>
      )}
      {isErrorOccuredNew &&
        ((errorOccuredMessage !== '' && errorOccuredMessage !== null) ||
          (errorMessage !== '' && errorMessage !== null)) && (
          <View>
            <Text style={style.errorMessage}>{`${
              errorMessage || errorOccuredMessage
            }`}</Text>
          </View>
        )}
    </View>
  );
};

export default InputMobileTermNumber;
