import React, {useEffect, useState, useRef, useMemo} from 'react';
import {View, Text, TextInput, Animated, Easing} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {indivisuallScreenQuetion} from '../../Reducer';
import {myAccountQuestion} from '../../../myAccount/Reducer';
import UseError from '../../../../../utilities/customHooks/UseError';
import createStyles from './style';
import {
  isMaskedAsteriskPresent,
  updateFieldValidationForAsterisk,
} from '../../../../../utilities/Utils2';

function isNumeric(str) {
  if (typeof str != 'string') return false; // we only process strings!
  return (
    !isNaN(str) && // use type coercion to parse the _entirety_ of the string (`parseFloat` alone does not do this)...
    !isNaN(parseFloat(str))
  ); // ...and ensure strings of whitespace fail
}
const InputTermText = ({
  title = 'Your Name',
  placeholder = 'Your Name',
  keyboardType = 'default',
  value = null,
  getValue = value => value,
  onChangeHanlder = null,
  field = null,
  from = null,
  disabled = false,
  numberOfLines = 4,
  multiline = false,
  isErrorOccured = false,
  errorOccuredMessage = '',
  ...props
}) => {
  const [state, setState] = useState({[title]: value ? `${value}` : ''});
  const [isTop, setIsTop] = useState(false);
  const [isErrorOccuredNew, setIsErrorOccuredNew] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const style = useMemo(() => createStyles(), []);
  const dispatch = useDispatch();
  const [setTestValidations, setTestValue, isError, errorMessage] = UseError();
  const states = useSelector(state => {
    return from == 'My_Account' ? state.myaccount : state.quetion;
  });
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
    setState({[title]: value ? `${value}` : ''});
  }, [value]);

  useEffect(() => {
    if (props.isSubmitHit) {
      setTestValidations(field.validations);
      setTestValue(value ? (isNumeric(value) ? parseInt(value) : value) : '');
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

  const translateY = animatedValue.interpolate({
    inputRange: [0, 30],
    outputRange: [-55, 800],
    extrapolate: 'clamp',
  });

  const onchangeTextHanlder = (text, name) => {
    let fieldValidations = [...field.validations];
    if (isMaskedAsteriskPresent(text)) {
      text = '';
      fieldValidations = updateFieldValidationForAsterisk(field);
    }
    if (onChangeHanlder) {
      return onChangeHanlder(text, name);
    } else {
      const reg = new RegExp('^[0-9]+$|^$');
      if (!reg.test(text) && keyboardType == 'numeric') {
        return;
      }
      getValue({[name]: text});
      setState({[name]: text});
      setTestValidations(fieldValidations);
      setTestValue(isNumeric(text) ? parseInt(text) : text);
      dispatcher({
        [field.fieldId]: isNumeric(text) ? parseInt(text) : text,
        isSubmitHit: false,
      });
    }
  };
  const onFocusHandler = () => {
    startAnimation(0);
    setIsFocused(true);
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
          {title}
        </Text>
      </Animated.View>
      <View>
        <TextInput
          multiline={multiline}
          numberOfLines={numberOfLines}
          style={
            multiline
              ? isError || isErrorOccuredNew
                ? style.multiLineInputError
                : style.multiLineInput
              : isError || isErrorOccuredNew
              ? style.inputError
              : style.input
          }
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
          editable={!disabled}
          selectTextOnFocus={!disabled}
          ref={focusRef}
          keyboardType={keyboardType ? keyboardType : 'default'}
          name={title}
          focusable={!disabled}
          value={state[title]}
        />
      </View>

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

export default InputTermText;
