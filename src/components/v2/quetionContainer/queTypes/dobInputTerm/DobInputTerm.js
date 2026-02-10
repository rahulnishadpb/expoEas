import React, {useState, useEffect, useRef} from 'react';
import {
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Animated,
  Easing,
  ScrollView,
  Dimensions,
  Image,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {indivisuallScreenQuetion} from '../../Reducer';
import {myAccountQuestion} from '../../../myAccount/Reducer';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import moment from 'moment';
import OptionCard from '../optionCard/OptionCard';
import {isArray} from 'lodash';
import UseError from '../../../../../utilities/customHooks/UseError';
import {quoteScreenQuestion} from '../../../../../../Reducer';
import {useIsFocused} from '@react-navigation/native';
import {useMemo} from 'react';
import createStyles from './style';
import getColors from '../../../../../utilities/Color';
const padTo2Digits = num => {
  return num.toString().padStart(2, '0');
};
const formatDate = date => {
  return [
    padTo2Digits(date.getDate()),
    padTo2Digits(date.getMonth() + 1),
    date.getFullYear(),
  ].join('/');
};

const DobInputTerm = ({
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
  const [setTestValidations, setTestValue, isError, errorMessage] = UseError();
  const [isFocused, setIsFocused] = useState(false);
  const [ageSuggestionArray, setAgeSuggestionArray] = useState([]);
  const [isErrorOccuredNew, setIsErrorOccuredNew] = useState(false);
  const [isArrowDown, setIsArrowDown] = useState(true);
  const isFocusedNew = useIsFocused();
  const Colors = getColors();
  const focusRef = useRef();
  const style = useMemo(() => createStyles(), []);
  const [state, setState] = useState({
    [field.fieldId]: value || null,
  });
  useEffect(() => {
    if (value) {
      let ageDiff = getCurrentYearDifference(value);
      ageDiff &&
        setState({
          [title]: `${ageDiff}`,
        });
    }
  }, []);
  useEffect(() => {
    let validations = [...field.validations];
    const {min = 0, max = 0} = validations.find(
      validation => validation.type == 'range',
    );
    let newAgeSuggestionArray = [];
    for (let index = min; index < max; index++) {
      const today = moment();
      // Subtract n-th years from today
      let nthYears = parseInt(index);
      const nthYearsAgo = today
        .subtract(nthYears, 'years')
        .format('DD/MM/YYYY');

      newAgeSuggestionArray.push({id: nthYearsAgo, name: index});
    }
    setAgeSuggestionArray(newAgeSuggestionArray);
  }, [isFocusedNew]);

  useEffect(() => {
    dispatcher({
      isError: isError,
    });
    setIsErrorOccuredNew(isError);
  }, [isError]);
  useEffect(() => {
    setIsErrorOccuredNew(isErrorOccured);
  }, [isErrorOccured]);
  useEffect(() => {
    dispatcher({isError: isErrorOccuredNew});
  }, [isErrorOccuredNew]);

  const dispatch = useDispatch();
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
      // setIsTop(1);
    });
  };
  const initalStartAnimation = toValue => {
    Animated.timing(animatedValue, {
      toValue,
      duration: 10,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start(() => {
      // setIsTop(1);
    });
  };
  const stopAnimation = toValue => {
    Animated.timing(animatedValue, {
      toValue,
      duration: 100,
      easing: Easing.linear,
      useNativeDriver: true,
    }).stop(() => {
      // setIsTop(0);
    });
  };

  useEffect(() => {
    if (state[title]) {
      stopAnimation(0);
    } else {
      if (!isFocused) {
        initalStartAnimation(1);
      }
    }
  }, [state[title]]);

  const animatedValue = useRef(new Animated.Value(0)).current;
  const translateY = animatedValue.interpolate({
    inputRange: [0, 30],
    outputRange: [-55, 800],
    extrapolate: 'clamp',
  });
  const onFocusHandler = () => {
    startAnimation(0);
    setIsFocused(true);
    setIsArrowDown(false);
  };
  const onPlaceholderPress = () => {
    startAnimation(0);
    focusRef.current.focus();
    setIsFocused(true);
    setIsArrowDown(false);
  };
  const onBlurHandler = () => {
    if (!state[title]) {
      startAnimation(1);
    }
    setIsFocused(false);
  };
  const onchangeTextHanlder = (text, name) => {
    const reg = new RegExp('^[0-9]+$|^$');
    if (text.includes('*')) {
      text = '';
    }
    if (!reg.test(text)) {
      return;
    }
    getValue({[name]: text});
    setState({[title]: text});
    setTestValidations(field.validations);
    const today = moment();
    // Subtract n-th years from today
    let nthYears = parseInt(text);
    const nthYearsAgo = today.subtract(nthYears, 'years').format('DD/MM/YYYY');
    setTestValue(nthYearsAgo);
    dispatcher({
      [name]: nthYearsAgo,
      isSubmitHit: false,
      isBackButtonPressed: false,
    });
  };
  const quickSuggestionPressHanlder = (nthYearsAgo, name) => {
    startAnimation(0);
    setTimeout(() => {
      setState({[title]: `${nthYearsAgo.name}`});
      getValue({[title]: `${nthYearsAgo.name}`});
      setTestValidations(field.validations);
      setTestValue(nthYearsAgo.id);
      dispatcher({
        [name]: nthYearsAgo.id,
        isSubmitHit: false,
        isBackButtonPressed: false,
      });
      focusRef.current.blur();
      setIsArrowDown(true);
    }, 100);
  };

  const getCurrentYearDifference = date => {
    const dob = moment(date, 'DD/MM/YYYY');

    // Current date
    const today = moment();

    // Calculate the age in years
    const diff = today.diff(dob, 'years');
    // const diff = new Date().getFullYear() - new Date(date).getFullYear();
    return diff;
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
      <View
        style={
          multiline
            ? isError || isErrorOccuredNew
              ? style.multiLineInputError
              : style.multiLineInput
            : isError || isErrorOccuredNew
            ? style.inputError
            : style.input
        }>
        <TextInput
          multiline={multiline}
          numberOfLines={numberOfLines}
          style={style.input1}
          onChangeText={text => {
            if (disabled) {
              return;
            }
            onchangeTextHanlder(text, field.fieldId);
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
        <TouchableOpacity
          onPress={() => {
            setIsArrowDown(!isArrowDown);
          }}
          style={{maxWidth: '10%'}}>
          <Image
            style={[
              style.chevronImg,
              {transform: [{rotate: isArrowDown ? '0deg' : '180deg'}]},
              {tintColor: Colors.BLUE_D1},
            ]}
            resizeMode="contain"
            source={{
              uri: `https://cdn.policybazaar.ae/pbuae/images/down-chevron-mobile-app.png`,
            }}
          />
        </TouchableOpacity>
      </View>
      {!isArrowDown && (
        <View style={{height: Dimensions.get('window').height * 0.25}}>
          <ScrollView
            indicatorStyle={'black'}
            nestedScrollEnabled={true}
            showsVerticalScrollIndicator>
            <View style={style.ageSuggestionContainer}>
              {ageSuggestionArray.map((item, i) => {
                return (
                  <TouchableOpacity
                    onPress={() => {
                      quickSuggestionPressHanlder(item, field.fieldId);
                    }}
                    key={item.name}
                    style={[
                      style.ageBox,
                      states[field.fieldId] == item.id && {
                        borderColor: Colors.BLUE_D1,
                      },
                    ]}>
                    <Text style={style.nameText}>{item.name}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </ScrollView>
        </View>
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

export default DobInputTerm;
