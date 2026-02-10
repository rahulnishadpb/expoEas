import React, {useEffect, useState, useRef, useMemo} from 'react';
import {
  View,
  Text,
  TextInput,
  Animated,
  Image,
  TouchableOpacity,
  Easing,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {indivisuallScreenQuetion} from '../../Reducer';
import {myAccountQuestion} from '../../../myAccount/Reducer';
import UseError from '../../../../../utilities/customHooks/UseError';
import style from './style';
import createStyles from './style';
import getColors from '../../../../../utilities/Color';
import {quoteScreenQuestion} from '../../../../../../Reducer';

function isNumeric(str) {
  if (typeof str != 'string') return false; // we only process strings!
  return (
    !isNaN(str) && // use type coercion to parse the _entirety_ of the string (`parseFloat` alone does not do this)...
    !isNaN(parseFloat(str))
  ); // ...and ensure strings of whitespace fail
}
const InputMultiText = ({
  title = 'Your Name',
  placeholder = 'Your Name',
  keyboardType = 'default',
  value = null,
  getValue = value => value,
  deleteHandler = value => value,
  field = null,
  isPrimary = false,
  showDeleteButton = false,
  from = null,
  disabled = false,
  isMulti = false,
  multiline = false,
  numberOfLines = 4,
  onChangeHanlder,
  ...props
}) => {
  const [state, setState] = useState({[title]: value ? `${value}` : ''});
  const [isTop, setIsTop] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();

  const dispatch = useDispatch();
  const [setTestValidations, setTestValue, isError, errorMessage] = UseError();

  const animatedValue = useRef(new Animated.Value(0)).current;
  const focusRef = useRef();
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
  }, [state[title]]);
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
    if (from == 'My_Account' && isMulti) {
      value && dispatcher({isError: isError});
    } else {
      dispatcher({isError: isError});
    }
  }, [isError]);

  const translateY = animatedValue.interpolate({
    inputRange: [0, 30],
    outputRange: [-55, 800],
    extrapolate: 'clamp',
  });
  const onchangeTextHanlder = (text, name) => {
    if (onChangeHanlder) {
      return onChangeHanlder(text, name);
    } else {
      const reg = new RegExp('^[0-9]+$|^$');
      if (!reg.test(text) && keyboardType == 'numeric') {
        return;
      }
      if (text.includes('*')) {
        text = '';
      }
      getValue({[name]: text});
      setState({[name]: text});
      setTestValidations(field.validations);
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
    <View
      style={
        props?.isFromInvestmentPopup
          ? style.inputInvestMainContainer
          : style.inputMainContainer
      }>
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
            isError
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
          style={[
            multiline
              ? isError
                ? style.multiLineInputError
                : style.multiLineInput
              : isError
              ? style.inputError
              : style.input,
            {
              backgroundColor: disabled ? Colors.DISABLE_GRAY : Colors.WHITE,
              color: disabled ? Colors.GRAY : Colors.WHITE,
              borderColor: disabled ? Colors.GRAY : Colors.BLUE_D1,
            },
          ]}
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
          placeholderTextColor={Colors.PLACEHOLDER_DARK}
          editable={!disabled}
          selectTextOnFocus={!disabled}
          ref={focusRef}
          keyboardType={keyboardType ? keyboardType : 'default'}
          name={title}
          focusable={!disabled}
          value={state[title]}
        />
        {isPrimary ? (
          <View style={style.isPrimaryOrDeleteButton}>
            <Image
              style={{
                height: 20,
                marginHorizontal: 5,
                width: 20,
              }}
              source={require('../../../../../assets/v2/checkmark-circle.png')}
            />
            <Text style={style.primaryText}>Primary</Text>
          </View>
        ) : (
          showDeleteButton && (
            <TouchableOpacity
              style={style.isPrimaryOrDeleteButton}
              onPress={() => {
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
          )
        )}
      </View>

      {errorMessage !== '' && errorMessage !== null && (
        <View>
          <Text style={style.errorMessage}>{`${errorMessage}`}</Text>
        </View>
      )}
    </View>
  );
};

export default InputMultiText;
