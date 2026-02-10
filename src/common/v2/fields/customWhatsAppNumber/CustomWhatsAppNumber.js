import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  FlatList,
} from 'react-native';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import createStyles from './style';
import getColors from '../../../../utilities/Color';
import StorageUtils from '../../../../utilities/StorageUtils';
import {getCountryList} from '../../../../api/GenericService';
import CustomImage from '../customImage/CustomImage';
import Strings from '../../../../utilities/Strings';

const CustomWhatsAppNumber = ({
  title = '',
  placeholder = '',
  keyboardType = 'default',
  value = '',
  disabled = false,
  onChange = () => {},
  onTypingComplete = () => {},
  errorMessageProp = '',
  isErrorProp = false,
}) => {
  const style = useMemo(()=>createStyles(),
  []);
  const Colors = getColors();
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [callingCode, setCallingCode] = useState('971'); // Default to UAE
  const [pbCountryId, setPbCountryId] = useState('971'); // Default to UAE
  const [countryFlag, setCountryFlag] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [countryList, setCountryList] = useState([]);
  const [searchText, setSearchText] = useState('');

  const textRef = useRef();

  // initialize from prop value
  const initializeValueFromProp = (val, countries) => {
    if (val && val !== 'undefined' && val !== 'null' && val.includes('-')) {
      const [code, num] = val.split('-');
      if (code && num && code !== 'undefined' && num !== 'undefined') {
        setPbCountryId(code);
        setWhatsappNumber(num);
        const country = countries.find(c => c.pbCountryId == code);
        if (country) {
          setCallingCode(country.callingCode);
          setCountryFlag(country.img);
        }
      }
    } else if (val && val !== 'undefined' && val !== 'null') {
      setWhatsappNumber(val);
    } else {
      setWhatsappNumber('');
    }
  };

  useEffect(() => {
    if (value && value !== 'undefined' && value !== 'null') {
      if (value.includes('-')) {
        const [code, num] = value.split('-');
        setPbCountryId(code);
        setWhatsappNumber(num);
      } else {
        setWhatsappNumber(value);
      }
    } else {
      setWhatsappNumber('');
    }
  }, [value]);

  useEffect(() => {
    if (countryList?.length && value !== undefined) {
      initializeValueFromProp(value, countryList);
    }
  }, [value, countryList]);

  // fetch country list on mount
  useEffect(() => {
    const fetchCountryList = async () => {
      const cacheKey = 'COUNTRY_LIST_CACHE';
      try {
        const cached = StorageUtils.getDataFromStorage(cacheKey);
        let list = cached?.length ? cached : [];
        if (!list.length) {
          list = await getCountryList();
          StorageUtils.saveDataToStorage(cacheKey, list, 60 * 24);
        }

        if (list?.length) {
          setCountryList(list);

          // set default country
          const defaultCountry =
            list.find(c => c.pbCountryId == '971') || list[0];
          if (defaultCountry) {
            setCallingCode(defaultCountry.callingCode);
            setPbCountryId(defaultCountry.pbCountryId);
            setCountryFlag(defaultCountry.img);
          }

          // initialize from prop
          if (value) {
            initializeValueFromProp(value, list);
          }
        }
      } catch (e) {
        console.log('Error loading country list', e);
      }
    };

    fetchCountryList();
  }, []);

  // keep value in sync with parent
  useEffect(() => {
    if (countryList?.length && value !== undefined) {
      initializeValueFromProp(value, countryList);
    }
  }, [value, countryList]);

  const handleTextChange = text => {
    const onlyNums = /^[0-9]*$/;

    if (whatsappNumber.includes('*')) {
      setWhatsappNumber('');
      onChange('');
      return;
    }
    if (!onlyNums.test(text)) return;

    setWhatsappNumber(text);

    if (pbCountryId && pbCountryId !== 'undefined' && pbCountryId !== 'null') {
      onChange(`${pbCountryId}-${text}`);
    }
  };
  useEffect(() => {
    const delay = setTimeout(() => {
      if (whatsappNumber) {
        onTypingComplete(`${pbCountryId}-${whatsappNumber}`);
      }
    }, 500);
    return () => clearTimeout(delay);
  }, [whatsappNumber, pbCountryId, onTypingComplete]);

  const filteredList = countryList.filter(c =>
    c.name?.toLowerCase().includes(searchText.toLowerCase()),
  );

  const handleCountrySelect = country => {
    setCallingCode(country.callingCode);
    setPbCountryId(country.pbCountryId);
    setCountryFlag(country.img);
    if (
      whatsappNumber &&
      whatsappNumber !== 'undefined' &&
      whatsappNumber !== 'null'
    ) {
      onChange(`${country.pbCountryId}-${whatsappNumber}`);
    }
    setShowModal(false);
  };

  const renderCountryItem = ({item}) => (
    <TouchableOpacity
      key={item.callingCode}
      style={style.countryItem}
      onPress={() => handleCountrySelect(item)}>
      <View style={style.countryDetails}>
        {item.img ? (
          <CustomImage
            source={{uri: item.img}}
            style={{width: 24, height: 16}}
          />
        ) : null}
        <Text style={style.countryText}>{item.name}</Text>
      </View>
      <Text style={style.callingCodeText}>+{item.callingCode}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={style.inputMainContainer}>
      <View style={style.inputWrapper}>
        {!!title && (
          <Text
            style={[
              style.inlineTitle,
              (isErrorProp || disabled) && {
                color: isErrorProp ? Colors.RED : Colors.GRAY1,
              },
            ]}>
            {title}
          </Text>
        )}

        <View
          style={[
            style.boxContainer,
            isErrorProp && {borderColor: Colors.RED},
            disabled && {
              backgroundColor: Colors.DISABLE_GRAY,
              borderColor: Colors.GRAY1,
              opacity: 0.6,
            },
          ]}>
          <TouchableOpacity
            onPress={() => !disabled && setShowModal(true)}
            style={style.countryCodeContainer}
            activeOpacity={0.7}>
            {countryFlag ? (
              <CustomImage
                source={{uri: countryFlag}}
                style={style.countryFlagLogo}
              />
            ) : null}
            <Text style={style.countryCodeText}>+{callingCode}</Text>
            <CustomImage
              source={{
                uri: 'https://cdn.policybazaar.ae/pbuae/images/right-mobile-app-chevron.png',
              }}
              style={style.chevronImg}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <View style={style.dividerLine} />

          <TextInput
            ref={textRef}
            style={style.whatsappInput}
            placeholder={placeholder}
            value={whatsappNumber}
            onChangeText={handleTextChange}
            placeholderTextColor={Colors.PLACEHOLDER_DARK}
            keyboardType={keyboardType}
            editable={!disabled}
          />
        </View>

        {!!errorMessageProp && isErrorProp && (
          <Text style={style.errorMessage}>{errorMessageProp}</Text>
        )}
      </View>

      {showModal && (
        <Modal visible={showModal} animationType="slide">
          <View style={style.modalContainer}>
            <View style={style.modalHeader}>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <CustomImage
                  source={require('../../../../assets/v2/arrow-back.png')}
                  style={style.backIcon}
                />
              </TouchableOpacity>
              <Text style={style.modalTitle}>{Strings.SELECT_COUNTRY}</Text>
            </View>

            <View style={style.searchBox}>
              <CustomImage
                source={{
                  uri: 'https://cdn.policybazaar.ae/pbuae/images/icon-search-mobile-app.svg',
                }}
                style={style.searchIcon}
              />
              <TextInput
                placeholder="Search country"
                onChangeText={setSearchText}
                value={searchText}
                placeholderTextColor={Colors.PLACEHOLDER_DARK}
                style={style.searchInput}
              />
            </View>

            <FlatList
              data={filteredList}
              renderItem={renderCountryItem}
              keyExtractor={item => item.callingCode}
              keyboardShouldPersistTaps="handled"
            />
          </View>
        </Modal>
      )}
    </View>
  );
};

export default CustomWhatsAppNumber;
