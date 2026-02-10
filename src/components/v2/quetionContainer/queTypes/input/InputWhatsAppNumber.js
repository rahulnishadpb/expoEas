import React, {useEffect, useState, useRef, useMemo} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Modal,
  ScrollView,
  Platform,
  Animated,
  Easing,
  TouchableWithoutFeedback,
} from 'react-native';
import {SvgUri} from 'react-native-svg';
import DropdownCard from '../dropdownOptionCard/DropdownCard';
import UseError from '../../../../../utilities/customHooks/UseError';
import {useSelector} from 'react-redux';
import createStyles from './style';
import getColors from '../../../../../utilities/Color';

const InputWhatsAppNumber = ({
  title = 'WhatsApp Mobile Number',
  placeholder = 'WhatsApp Number',
  value = null,
  calligCodePin = 971,
  maxLen = 14,
  getValue = value => value,
  field = null,
  ...props
}) => {
  const [setTestValidations, setTestValue, isError, errorMessage] = UseError();
  const [isChevronDown, setIsChevronDown] = useState(true);
  const [calligCode, setCalligCode] = useState(calligCodePin);
  const [pbCountryId, setPbCountryId] = useState('375');
  const [countryFlagLogo, setCountryFlagLogo] = useState(null);
  const [whatsappNumber, setWhatsappNumber] = useState(value || '');
  const [optionData, setOptionData] = useState([]);
  const [filteredCard, setFilteredCard] = useState({});
  const [selectedCard, setSelectedCard] = useState({});
  const [isTop, setIsTop] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [selction, setSelction] = useState(undefined);
  const {getCountryList, updateWhatsappNumber, isValidWhatsapp} = props;
  const style = useMemo(() => createStyles(), []);
  const animatedValue = useRef(new Animated.Value(0)).current;
  const focusRef = useRef();
  const Colors = getColors();

  // Dynamic maxLength based on calling code
  const maxLength = useMemo(() => {
    if (calligCode === '971') {
      return 9;
    } else {
      return 13;
    }
  }, [calligCode]);
  const startAnimation = toValue => {
    Animated.timing(animatedValue, {
      toValue,
      duration: 400,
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
      duration: 1000,
      easing: Easing.linear,
      useNativeDriver: true,
    }).stop(() => {
      setIsTop(0);
    });
  };

  useEffect(() => {
    if (whatsappNumber) {
      stopAnimation(0);
    } else {
      initalStartAnimation(1);
    }
  }, []);

  useEffect(() => {
    Platform.OS == 'ios'
      ? focusRef?.current?.focus()
      : setTimeout(() => {
          focusRef?.current?.focus();
        }, 1000);
  }, []);

  useEffect(() => {
    setCountryList();
  }, [countryFlagLogo]);

  const setCountryList = () => {
    getCountryList(props.refUrl)
      .then(res => {
        if (res.find(countryObj => countryObj.callingCode == calligCode)) {
          let countryObj = res.find(
            countryObj => countryObj.callingCode == calligCode,
          );
          setPbCountryId(countryObj.pbCountryId);
          setCountryFlagLogo(countryObj.img);
        }

        setOptionData(res);
      })
      .catch(err => console.log(err));
  };
  const onChangeTextInputHandler = (text, name) => {
    const reg = new RegExp('^[0-9]+$|^$');
    if (!reg.test(text)) {
      return;
    }
    if ((calligCode === '971' || calligCode === 971) && text.length > 9) {
      return;
    }
    // For other countries, enforce 13 digits maximum
    if (calligCode !== '971' && calligCode !== 971 && text.length > 13) {
      return;
    }
    // UAE mobile number validation for calling code 971
    if ((calligCode === '971' || calligCode === 971) && text.length > 0) {
      const uaeRegex = /^(?:5{1}[0|2|4|5|6|8]{1}[0-9]{7}$)|(?:^\*{5}[0-9]{4}$)/;
      if (text.length === 9 && !uaeRegex.test(text)) {
      }
    }

    setWhatsappNumber(text);
    getValue({
      countryCode: `${calligCode}`,
      mobileNumber: text,
      pbCountryId: pbCountryId,
    });
    // setTestValidations(field.validations);
    // setTestValue(parseInt(text));
  };

  const cardClickHandler = (card, name) => {
    setCountryFlagLogo(card.img);
    setCalligCode(card.callingCode);
    setPbCountryId(card.pbCountryId);
    setSelectedCard(card);
    setIsChevronDown(true);
    setFilteredCard({});
    setWhatsappNumber('');
    getValue({
      countryCode: `${card.callingCode}`,
      mobileNumber: '',
      pbCountryId: card.pbCountryId,
    });
  };
  const onSearchCountryTextInputHandler = text => {
    setFilteredCard({name: text, id: -1});
  };
  const translateY = animatedValue.interpolate({
    inputRange: [0, 30],
    outputRange: [-55, 850],
    extrapolate: 'clamp',
  });
  const onBlurHandler = () => {
    startAnimation(0);
    setIsFocused(true);
  };
  const onPlaceholderPress = () => {
    startAnimation(0);
    if (!isFocused) {
      focusRef.current.focus();
      setIsFocused(true);
    }
  };
  const onFocusHandler = () => {
    if (!(whatsappNumber || calligCode)) {
      startAnimation(1);
    }
    setIsFocused(false);
  };
  return (
    <View style={style.inputWhatappMainContainer}>
      <Animated.View
        style={[
          whatsappNumber || calligCode ? style.label : style.labelGray,
          {transform: [{translateY}]},
        ]}>
        <Text
          onPress={() => {
            onPlaceholderPress();
          }}
          style={
            isError
              ? style.labelTextError
              : whatsappNumber || calligCode || isFocused
              ? style.labelText
              : style.labelTextGray
          }>
          {title}
        </Text>
      </Animated.View>
      <TouchableWithoutFeedback
        onPress={() => {
          onPlaceholderPress();
        }}>
        <View
          style={isError ? style.inputContainerError : style.inputContainer}>
          <View style={style.inputWhatappTextContainer}>
            <View>
              {countryFlagLogo && countryFlagLogo.includes('svg') && (
                <SvgUri
                  onPress={() => {
                    setIsChevronDown(false);
                  }}
                  key={countryFlagLogo}
                  {...style.countryFlagLogo}
                  uri={countryFlagLogo}
                />
              )}
            </View>
            <Text
              onPress={() => {
                setIsChevronDown(false);
              }}
              style={style.NumText}>
              +{calligCode}
            </Text>
            <TouchableOpacity
              onPress={() => {
                setIsChevronDown(false);
              }}>
              {isChevronDown ? (
                <Image
                  style={[
                    style.chevronImg,
                    {tintColor: Colors.RIGHT_IC_BLUE11},
                  ]}
                  resizeMode="contain"
                  source={{
                    uri: `https://cdn.policybazaar.ae/pbuae/images/right-mobile-app-chevron.png`,
                  }}
                />
              ) : (
                <Image
                  style={[
                    style.chevronImg,
                    {tintColor: Colors.RIGHT_IC_BLUE11},
                  ]}
                  resizeMode="contain"
                  source={{
                    uri: `https://cdn.policybazaar.ae/pbuae/images/up-chevron-mobile-app.png`,
                  }}
                />
              )}
            </TouchableOpacity>
            <View style={style.whatsappDivider}></View>
          </View>
          <View style={{width: '100%'}}>
            <TextInput
              key={`whatsapp-input-${calligCode}`}
              maxLength={maxLength}
              selection={selction}
              style={style.inputWhatappNumber}
              keyboardType="numeric"
              placeholderTextColor={Colors.PLACEHOLDER_DARK}
              onChangeText={text => {
                onChangeTextInputHandler(text, title);
              }}
              onFocus={() => {
                onFocusHandler();
              }}
              onBlur={() => {
                onBlurHandler();
              }}
              ref={focusRef}
              name={title}
              value={whatsappNumber}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>

      {!isChevronDown && (
        <Modal>
          <ScrollView
            indicatorStyle={'black'}
            showsVerticalScrollIndicator={false}>
            <View
              style={{
                top: Platform.OS == 'ios' ? 40 : 0,
                backgroundColor: Colors.WHITE,
              }}>
              <View style={style.modalCloseSection}>
                <TouchableOpacity
                  onPress={() => {
                    setIsChevronDown(true);
                  }}
                  style={style.modalCloseSection}>
                  <Image
                    style={[style.chevronImg1, {tintColor: Colors.IC_BLUE}]}
                    resizeMode="contain"
                    source={{
                      uri: `https://cdn.policybazaar.ae/pbuae/images/back-chevron-mobile-app.png`,
                    }}
                  />
                  <Text style={style.modalCloseSectionText}>
                    {'Country List'}
                  </Text>
                </TouchableOpacity>
              </View>
              {optionData && optionData.length > 3 && (
                <View style={style.textInputModalSection}>
                  <SvgUri
                    {...style.searchIcon}
                    uri={
                      'https://cdn.policybazaar.ae/pbuae/images/icon-search-mobile-app.svg'
                    }
                  />
                  <TextInput
                    autoFocus={true}
                    onFocus={() => {
                      setIsChevronDown(false);
                    }}
                    onChangeText={text => {
                      onSearchCountryTextInputHandler(text);
                    }}
                    placeholder={placeholder}
                    placeholderTextColor={Colors.PLACEHOLDER_DARK}
                    style={style.textDobTextSection}
                    value={filteredCard.name}></TextInput>
                </View>
              )}
              {optionData
                .filter(card =>
                  filteredCard.name !== '' &&
                  filteredCard.name !== null &&
                  filteredCard.name !== undefined
                    ? card.name
                        .toLowerCase()
                        .includes(filteredCard?.name?.toLowerCase())
                    : card,
                )
                .map((card, i) => {
                  return (
                    <TouchableOpacity
                      key={card.id}
                      onPress={() => {
                        cardClickHandler(card, title);
                        setIsChevronDown(true);
                      }}
                      style={{width: '90%', alignSelf: 'center'}}>
                      <DropdownCard
                        isDropDwonCard={true}
                        iconUrl={card.img}
                        isActive={
                          selectedCard &&
                          selectedCard.name !== undefined &&
                          card.name.toLowerCase() ===
                            selectedCard.name.toLowerCase()
                        }
                        key={i}
                        text={card.name}
                        text2={`+${card.callingCode}`}
                      />
                    </TouchableOpacity>
                  );
                })}
            </View>
          </ScrollView>
        </Modal>
      )}
      {errorMessage !== '' && (
        <View>
          <Text style={style.errorMessage}>{`${errorMessage}`}</Text>
        </View>
      )}
    </View>
  );
};

export default InputWhatsAppNumber;
