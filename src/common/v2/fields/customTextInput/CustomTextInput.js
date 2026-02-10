import {
  Animated,
  Easing,
  Keyboard,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import createStyles from './style';
import getColors from '../../../../utilities/Color';
import OptionalTag from '../../../../components/v2/proposal/src/component/optionalTag/OptionalTag';

const CustomTextInput = ({
  title = '',
  placeholder = '',
  keyboardType = 'default',
  value = '',
  disabled = false,
  multiline = false,
  numberOfLines = 0,
  onChange = () => {},
  onTypingComplete = () => {},
  errorMessageProp = '',
  isErrorProp = false,
  optional = false,
  maxLength = 1000,
  feildName = '',
  ...props
}) => {
  const [text, setText] = useState(value);
  const [inputInFocus, setInputInFocus] = useState(false);
  const animatedValue = useRef(new Animated.Value(value ? 0 : 1)).current;
  const focusRef = useRef();
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  const debounceTimeout = useRef(null);

  // Function to truncate long titles
  const truncateString = (str, maxLength = 38) => {
    if (!str) {return '';}
    return str.length > maxLength ? str.slice(0, maxLength) + '...' : str;
  };

  useEffect(() => {
    if (debounceTimeout.current) {clearTimeout(debounceTimeout.current);}
    debounceTimeout.current = setTimeout(() => {
      onTypingComplete(text);
    }, feildName == 'emiratesId' ? 0 : 200);
    return () => clearTimeout(debounceTimeout.current);
  }, [text]);

  useEffect(() => {
    if (value) {
      setText(`${value}`);
    }
  }, [value]);

  // Handle label animation
  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: text || inputInFocus ? 0 : 1,
      duration: 100,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start();
  }, [text, inputInFocus]);

  const translateY = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [-24, 0],
    extrapolate: 'clamp',
  });

  function formatToCustomPattern(input) {
    const digits = input.replace(/\D/g, '');
    const parts = [
      digits.slice(0, 3),
      digits.slice(3, 7),
      digits.slice(7, 14),
      digits.slice(14, 15),
    ];
    return parts.filter(Boolean).join('-');
  }

  const handleChangeText = useCallback(
    newText => {
      if (!maxLength || newText.length <= maxLength) {
        setText(feildName == 'emiratesId' ? formatToCustomPattern(newText) : newText);
        onChange(feildName == 'emiratesId' ? formatToCustomPattern(newText) : newText);
      }
    },
    [onChange, maxLength],
  );

  const handleOutsidePress = useCallback(() => {
    if (inputInFocus) {
      focusRef.current?.blur();
      Keyboard.dismiss();
    }
  }, [inputInFocus]);

  return (
    <TouchableWithoutFeedback onPress={handleOutsidePress}>
      <View style={style.inputMainContainer}>
        <Animated.View style={[style.label, {transform: [{translateY}]}]}>
          <TouchableOpacity onPress={() => focusRef.current?.focus()}>
            <Text
              style={[
                isErrorProp
                  ? style.labelTextError
                  : text || inputInFocus
                  ? style.labelText
                  : style.labelTextGray,
                disabled && {color: Colors.GRAY1},
                inputInFocus
                  ? isErrorProp
                    ? {color: Colors.RED1}
                    : {color: Colors.BLUE_D1}
                  : {color: text ? Colors.BLACK : Colors.GRAY1},
              ]}>
              {truncateString(title, 38)}
              {optional && <OptionalTag />}
            </Text>
          </TouchableOpacity>
        </Animated.View>

        <TextInput
          ref={focusRef}
          style={[
            multiline
              ? isErrorProp
                ? style.multiLineInputError
                : style.multiLineInput
              : isErrorProp
              ? style.inputError
              : style.input,
                inputInFocus && { borderColor: Colors.BLUE_D1 },
            {
              ...(disabled && {
                backgroundColor: Colors.DISABLE_GRAY,
                borderColor: Colors.GRAY1,
                opacity: 0.5,
              }),
            },
          ]}
          onChangeText={handleChangeText}
          onFocus={() => setInputInFocus(true)}
          onBlur={() => setInputInFocus(false)}
          editable={!disabled}
          placeholderTextColor={Colors.PLACEHOLDER_DARK}
          keyboardType={keyboardType}
          value={text}
          multiline={multiline}
          numberOfLines={multiline ? numberOfLines : 1}
          maxLength={maxLength}
          {...props}
        />

        {!!errorMessageProp && isErrorProp && (
          <Text style={style.errorMessage}>{errorMessageProp}</Text>
        )}
      </View>
    </TouchableWithoutFeedback>
  );
};

export default CustomTextInput;
