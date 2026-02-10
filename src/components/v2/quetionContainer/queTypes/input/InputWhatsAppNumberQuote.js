import {
  Animated,
  Easing,
  Image,
  Modal,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import React, {useEffect, useMemo, useRef, useState} from 'react';

import DropdownCard from '../dropdownOptionCard/DropdownCard';
import {SvgUri} from 'react-native-svg';
import UseError from '../../../../../utilities/customHooks/UseError';
import createStyles from './style';
import getColors from '../../../../../utilities/Color';
import {useSelector} from 'react-redux';
import StorageUtils from '../../../../../utilities/StorageUtils';

const InputWhatsAppNumberQuote = ({
  title = 'WhatsApp Mobile Number',
  placeholder = 'WhatsApp Number',
  value = null,
  calligCodePin = 971,
  maxLen = 14,
  getValue = () => {},
  field = null,
  onChangeText = () => {},
  ...props
}) => {
  const [setTestValidations, setTestValue, isError, errorMessage] = UseError();
  const [isChevronDown, setIsChevronDown] = useState(true);
  const [calligCode, setCalligCode] = useState(calligCodePin);
  const [pbCountryId, setPbCountryId] = useState(props.pbCountryId || null);
  const [countryFlagLogo, setCountryFlagLogo] = useState(null);
  const [whatsappNumber, setWhatsappNumber] = useState(value || '');
  const [optionData, setOptionData] = useState([]);
  const [filteredCard, setFilteredCard] = useState({});
  const [selectedCard, setSelectedCard] = useState({});
  const [isTop, setIsTop] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [selction, setSelction] = useState(undefined);

  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();

  const animatedValue = useRef(new Animated.Value(0)).current;
  const focusRef = useRef();

  const {getCountryList} = props;

  // Dynamic maxLength based on calling code
  const maxLength = useMemo(() => {
    if (calligCode === '971') {
      return 9;
    } else {
      return 13;
    }
  }, [calligCode]);

  const animateLabel = toValue =>
    Animated.timing(animatedValue, {
      toValue,
      duration: 400,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start(() => setIsTop(toValue === 0 ? 0 : 1));

  const initLabel = () =>
    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 10,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start(() => setIsTop(1));

  useEffect(() => {
    if (whatsappNumber) animateLabel(0);
    else initLabel();
  }, [whatsappNumber]);

  useEffect(() => {
    let newValue = value?.includes('375-') ? value?.split('375-')[1] : value;
    setWhatsappNumber(`${newValue}`);
  }, [value]);

  useEffect(() => {
    setCountryList();
  }, [calligCode]);

  const setCountryList = async () => {
    const cacheKey = field?.fetchOptions?.url;
    if (!cacheKey) {
      return;
    }
    const cachedData = StorageUtils.getDataFromStorage(cacheKey);
    const applyCountryData = data => {
      const countryObj = data.find(c => c.pbCountryId == pbCountryId);
      if (countryObj) {
        setPbCountryId(countryObj.pbCountryId);
        setCalligCode(countryObj.callingCode);
        setCountryFlagLogo(countryObj.img);
      }
      setOptionData(data || []);
    };

    if (cachedData) {
      applyCountryData(cachedData);
    } else {
      try {
        const res = await getCountryList(field.fetchOptions.url, props.refUrl);
        StorageUtils.saveDataToStorage(field.fetchOptions.url, res, 60 * 24);
        applyCountryData(res);
      } catch (err) {
        console.log(err);
      }
    }
  };

  const handleChangeText = text => {
    const reg = /^[0-9]*$/;
    if (!reg.test(text)) return;

    // Strict length validation based on calling code - prevent input if exceeds limit
    // For UAE, strictly enforce 9 digits maximum
    if (calligCode === '971' && text.length > 9) {
      return; // Don't update state if exceeds 9 digits for UAE
    }

    // For other countries, enforce 13 digits maximum
    if (calligCode !== '971' && text.length > 13) {
      return; // Don't update state if exceeds 13 digits for other countries
    }

    // UAE mobile number validation for calling code 971
    if (calligCode === '971' && text.length > 0) {
      const uaeRegex = /^(?:5{1}[0|2|4|5|6|8]{1}[0-9]{7}$)|(?:^\*{5}[0-9]{4}$)/;
      if (text.length === 9 && !uaeRegex.test(text)) {
        console.warn('UAE mobile number format is invalid');
      }
    }

    setWhatsappNumber(text);
    getValue({countryCode: `${calligCode}`, mobileNumber: text, pbCountryId});
    onChangeText(text); // behaves like CustomInputText
  };

  const handleCardClick = card => {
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

  const filteredList = optionData.filter(card =>
    filteredCard.name
      ? card.name.toLowerCase().includes(filteredCard.name.toLowerCase())
      : true,
  );

  const translateY = animatedValue.interpolate({
    inputRange: [0, 30],
    outputRange: [-55, 850],
    extrapolate: 'clamp',
  });

  const handleFocus = () => {
    animateLabel(0);
    setIsFocused(true);
  };

  const handleBlur = () => {
    if (!whatsappNumber) animateLabel(1);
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
            animateLabel(0);
            focusRef.current?.focus();
            setIsFocused(true);
          }}
          style={
            isError
              ? style.labelTextError
              : whatsappNumber || isFocused
              ? style.labelText
              : [style.labelTextGray, {width: '100%'}]
          }>
          {title}
        </Text>
      </Animated.View>

      <TouchableWithoutFeedback onPress={handleFocus}>
        <View
          style={isError ? style.inputContainerError : style.inputContainer}>
          <TouchableOpacity
            onPress={() => setIsChevronDown(false)}
            style={style.inputWhatappTextContainer}>
            {countryFlagLogo?.includes('svg') && (
              <SvgUri {...style.countryFlagLogo} uri={countryFlagLogo} />
            )}
            <Text style={style.NumText}>+{calligCode}</Text>
            <Image
              style={[style.chevronImg, {tintColor: Colors.RIGHT_IC_BLUE11}]}
              resizeMode="contain"
              source={{
                uri: isChevronDown
                  ? 'https://cdn.policybazaar.ae/pbuae/images/right-mobile-app-chevron.png'
                  : 'https://cdn.policybazaar.ae/pbuae/images/up-chevron-mobile-app.png',
              }}
            />
            <View style={style.whatsappDivider} />
          </TouchableOpacity>

          <TextInput
            key={`whatsapp-input-quote-${calligCode}`}
            maxLength={maxLength}
            selection={selction}
            placeholderTextColor={Colors.PLACEHOLDER_DARK}
            style={style.inputWhatappNumber}
            keyboardType="numeric"
            onChangeText={handleChangeText}
            onFocus={handleFocus}
            onBlur={handleBlur}
            ref={focusRef}
            value={whatsappNumber}
          />
        </View>
      </TouchableWithoutFeedback>

      {!isChevronDown && (
        <Modal>
          <ScrollView
            indicatorStyle={'black'}
            showsVerticalScrollIndicator={false}
            style={style.screen}>
            <View style={{top: Platform.OS === 'ios' ? 40 : 0}}>
              <View style={style.modalCloseSection}>
                <TouchableOpacity onPress={() => setIsChevronDown(true)}>
                  <Image
                    style={[style.chevronImgRight, {tintColor: Colors.IC_BLUE}]}
                    source={require('../../../../../assets/v2/arrow-back.png')}
                  />
                </TouchableOpacity>
                <Text style={style.modalCloseSectionText}>Country List</Text>
              </View>

              {optionData.length > 3 && (
                <View style={style.textInputModalSection}>
                  <SvgUri
                    {...style.searchIcon}
                    uri={
                      'https://cdn.policybazaar.ae/pbuae/images/icon-search-mobile-app.svg'
                    }
                  />
                  <TextInput
                    autoFocus
                    onChangeText={text => setFilteredCard({name: text, id: -1})}
                    placeholder={placeholder}
                    placeholderTextColor={Colors.PLACEHOLDER_DARK}
                    style={style.textDobTextSection}
                    value={filteredCard.name}
                  />
                </View>
              )}

              {filteredList.map((card, i) => (
                <TouchableOpacity
                  key={card.id}
                  onPress={() => handleCardClick(card)}
                  style={{width: '90%', alignSelf: 'center'}}>
                  <DropdownCard
                    isDropDwonCard
                    iconUrl={card.img}
                    isActive={
                      selectedCard?.name?.toLowerCase() ===
                      card.name?.toLowerCase()
                    }
                    text={card.name}
                    text2={`+${card.callingCode}`}
                  />
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </Modal>
      )}

      {errorMessage !== '' && (
        <Text style={style.errorMessage}>{errorMessage}</Text>
      )}
    </View>
  );
};

export default InputWhatsAppNumberQuote;
