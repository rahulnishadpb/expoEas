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
import {quoteScreenQuestion} from '../../../../../../Reducer';
import createStyles from './style';
import getColors from '../../../../../utilities/Color';

function isNumeric(str) {
  if (typeof str != 'string') return false; 
  return (
    !isNaN(str) && 
    !isNaN(parseFloat(str))
  );
}
const InputText = ({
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
  ...props
}) => {
  const [state, setState] = useState({[title]: value ? `${value}` : ''});
  const [isTop, setIsTop] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const dispatch = useDispatch();
  const [setTestValidations, setTestValue, isError, errorMessage] = UseError();
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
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
  }, []);

  const dependencyValues = useMemo(
  () => (field?.dependsOn|| [])?.map(dep => states[dep]?.id ?? states[dep]),
  [field.dependsOn, states]
);
useEffect(() => {
  console.warn('Debug Info:', {
    isMulti,
    isSubmitHit: props.isSubmitHit,
    value,
    validations: field.validations,
  });
  if (dependencyValues.length > 0) {
      setTestValidations(field.validations);

  const formattedValue = value
    ? isNumeric(value)
      ? parseInt(value)
      : value
    : '';

  setTestValue(formattedValue);
  }


}, [dependencyValues]);

  useEffect(() => {
    if (from === 'My_Account' && isMulti) {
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
    const reg = new RegExp('^[0-9]+$|^$');
    if (!reg.test(text) && keyboardType === 'numeric') {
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
              backgroundColor: disabled ? Colors.LIGHT_GRAY : Colors.WHITE,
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
          editable={!disabled}
          selectTextOnFocus={!disabled}
          placeholderTextColor={Colors.SORT_SHADE}
          ref={focusRef}
          keyboardType={keyboardType ? keyboardType : 'default'}
          name={title}
          focusable={!disabled}
          value={state[title]}
        />
      </View>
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
          <Text style={style.primaryText}>Primary</Text>
        </View>
      )}
      {showDeleteButton && (
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            position: 'absolute',
            left: '85%',
            marginHorizontal: 10,
            bottom: isError ? '35%' : '20%',
            alignItems: 'center',
            height: 30,
            width: 30,
          }}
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
      )}
      {errorMessage !== '' && errorMessage !== null && (
        <View>
          <Text style={style.errorMessage}>{`${errorMessage}`}</Text>
        </View>
      )}
    </View>
  );
};

export default InputText;
