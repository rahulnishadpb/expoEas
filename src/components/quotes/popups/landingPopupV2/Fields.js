import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { ToolTip } from './ui/Tooltip.js';
import ErrorMsg from './ui/ErrorMsg';
import RangeSlider from './ui/RangeSlider';
import Tabs from './ui/Tabs';
import Checkbox from './ui/Checkbox';
import AgeInput from './ui/AgeInput.js';
import DateView from './ui/DateView.js';
import Radio from './ui/Radio.js';
import RadioGroup from './ui/RadioGroup.js';
import ButtonGroup from './ui/ButtonGroup';
import Checkbox2 from './ui/Checkbox2';
import { styles } from './Fields.styles';
import { getOptions } from '../../../v2/quotesV2/api/quoteApiCall.js';
import { useSelector } from 'react-redux';
import ValidationUtils from '../../../../utilities/ValidationUtils.js';
import { formatIncome } from '../../../../utilities/QuoteUtils.js';
import Icons from '../../../../utilities/IconsV2.js';

export const Fields = ({ field, onChange, setSliderRange = () => { }, setFocusOnField }) => {
  const { pageDetails } = useSelector(state => state.quotesReducer);

  const { enquiryId, countryProductId, refUrl } = pageDetails || {};
  const [option, setOption] = useState([]);
  const { inputType, fieldId, fetchOptions, value, error, attributes = {}, sliderRange, info, iconStart, className = '', classNamen = '', classLabel = '', noOptionSwitch } = field;
  let label = 'required' in attributes && !attributes?.required ?  `${field.label} (Optional)` : field.label;
  const selectDivRef = useRef(null);

  const [query, setQuery] = useState({});
  const [fetchOnTimeout, setFetchOnTimeout] = useState();

  const convertToCamelCase = (str) => {
    const camelCase = str.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
    return camelCase;
  };

  useEffect(() => {
    if (fetchOptions) {
      getOption(fetchOptions);
    }
  }, [query]);

  function getOption(fetchObj) {
    let { url, idKey, valueKey, constraints } = fetchObj;

    const fetchOption = () => {
      Object.entries(query).forEach(([key, value]) => url = url.replace(key, value));

      try {
        getOptions({
          ...fetchOptions,
          url: url,
        }, refUrl, enquiryId)
          .then(res => {
            const data = res?.map(item => ({ id: item[idKey], name: item[valueKey], img: item.img, option: item }));
          setOption(data);

          if (noOptionSwitch) {
            onChange(!data.length ? true : undefined, noOptionSwitch);
          }
          })
          .catch(err => {
            console.log(err);
          });
      } catch (err) {
        console.log('error while fetching options', err);
      }
    };

    if (constraints && !ValidationUtils.isConstraintValid(fetchObj, undefined, undefined, query)) {
      return;
    }

    if (!constraints) {
      fetchOption();
      return;
    }

    let timeOutId = fetchOnTimeout;

    if (timeOutId) {
      clearTimeout(timeOutId);
    }

    timeOutId = setTimeout(fetchOption, 500);

    setFetchOnTimeout(timeOutId);
  }

  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => {
    setIsFocused(true);
  };

  // Function to handle blur
  const handleBlur = () => {
    setIsFocused(false);
  };

  const handleInputChange = (value) => {
    setQuery((p) => ({ ...p, [fieldId]: value }));
  };

  const renderToolTip = (tooltip) => {
    if (!tooltip) {
      return null;
    }
    return (
        <ToolTip tooltip={tooltip} />
    );
  };

  let inputComponent = <></>;
  switch (inputType) {
    case 'dropdown':
      inputComponent = (
        <View style={[styles.dropdownContainer, className && styles[className]]}>
          {info && <Text style={styles.dropdownLabel}>{info}</Text>}
          <View style={[styles.inputControlSelect, isFocused && styles.focused, !!value && styles.valueSelected]}>
            <Text style={styles.labelControl}>{label}</Text>
            <TouchableOpacity
              style={styles.selectButton}
              onPress={() => {
                // Handle dropdown selection - you might want to use a modal or picker here
                Alert.alert('Select Option', 'Choose an option', [
                  { text: 'Cancel', style: 'cancel' },
                  ...(field?.options || option).map(opt => ({
                    text: opt.name,
                    onPress: () => onChange(opt, fieldId),
                  })),
                ]);
              }}
            >
              <Text style={styles.selectText}>
                {value ? value.name : 'Select an option'}
              </Text>
            </TouchableOpacity>
            {!!error && <ErrorMsg error={error} />}
          </View>
        </View>
      );
      break;
    case 'input':
      let inputValue = value?.id ?? value;
      let formattedInputValue = formatIncome(inputValue, attributes.saparator, attributes.displayFormat && new RegExp(attributes.displayFormat, 'g'));
      inputComponent = (
        <View style={[styles.inputControlFm, attributes.unit && styles.stickPlaceholder, className && styles[className]]}>
          {
            !!attributes?.unit && <Text style={styles.aedLabel}>{attributes?.unit}</Text>
          }
          <TextInput
            style={styles.inputSingle}
            keyboardType={attributes.type === 'number' ? 'numeric' : 'default'}
            value={attributes.formatInput ? formattedInputValue : inputValue}
            onChangeText={(text) => {
              let _value = text;
              if (attributes.fieldType === 'number' || attributes.type === 'number') {
                _value = _value === '' ? _value : Number(_value.replace(/[^0-9.]/g, ''));
              }
              onChange(_value, fieldId);
            }}
            placeholder={label}
            editable={!attributes.disabled}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
          {
            attributes.tooltip &&
            renderToolTip(attributes.tooltip)
          }
          <Text style={styles.labelControl}>
          {label}
          </Text>
          {!!error && <ErrorMsg error={error} />}
        </View>
      );
      break;

    case 'emailInput':
      inputComponent = (
        <View style={[styles.inputEmail, className && styles[className]]}>
          <Image
            source={{uri: 'https://cdnqa.policybazaar.ae/quote/new/src/assets/images/input-mail.png'}}
            style={styles.floatingIcon}
            resizeMode="contain"
          />
          <TextInput
            style={styles.inputEmailField}
            keyboardType="email-address"
            autoCapitalize="none"
            value={value}
            onChangeText={(text) => onChange(text, fieldId)}
            placeholder={label}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
          <Text style={styles.inputEmailLabel}>
           {label}
          </Text>

          {!!error && <ErrorMsg error={error} />}

        </View>
      );
      break;

    case 'tabs':
      inputComponent = (
        <View style={[styles.tabsBlock, className && styles[className]]}>
          {info &&
          <Text style={styles.fontColor}>{info}
              {attributes.tooltip ? renderToolTip(attributes.tooltip) : null}
            </Text>}
          <Tabs
            options={!option.length ? field?.options : option}
            onChange={onChange}
            fieldId={fieldId}
            value={value}
          />
          {!!error && <ErrorMsg error={error} />}
        </View>
      );
      break;

    case 'slider/input':
      const rangeConfig = { max: option[option.length - 1]?.id, min: option[0]?.id, step: option[1]?.id - option[0]?.id };
      inputComponent = (
        <View style={[styles.intBody, className && styles[className]]}>
          <RangeSlider
            label={label}
            value={value}
            fieldId={fieldId}
            onChange={onChange}
            sliderRange={sliderRange || rangeConfig}
            error={error}
            option={option}
            setSliderRange={setSliderRange}
          />
        </View>
      );
      break;

    case 'checkbox':
      inputComponent = (
        <View style={[styles.numberCheckField, className && styles[className]]}>
          {info && <Text style={styles.numberCheckLabel}>{info}</Text>}
          <Checkbox
            onChange={onChange}
            field={{
              ...field,
              options: !option.length ? field.options : option,
            }}
          />
        </View>
      );
      break;

    case 'checkbox2':
      inputComponent = (
        <View style={[styles.numberCheckField, className && styles[className]]}>
          {info && <Text style={styles.numberCheckLabel}>{info}</Text>}
          <Checkbox2
            field={{
              ...field,
              options: !option.length ? field.options : option,
            }}
            onChange={onChange}
          />
          {!!error && <ErrorMsg error={error} />}
        </View>
      );
      break;

    case 'ageInput':
      inputComponent = (
        <View style={[styles.ageMainBlock, className && styles[className]]}>
          <AgeInput
            value={value}
            fieldId={fieldId}
            onChange={(text) => onChange(text, fieldId)}
            title={label}
            format="DD/MM/YYYY"
          />
          {/* <Text style={styles.labelControl}>{label}</Text> */}
          {!!error && <ErrorMsg error={error} />}

        </View>
      );
      break;

    case 'dateOfBirth':
      inputComponent = (
        <View style={[styles.ageField, className && styles[className]]}>
          <View style={styles.ageMainBlock}>
            <DateView
              field={field}
              onChange={(value) => onChange(value, fieldId)}
              iconStart={iconStart}
            />
            {!!error && <ErrorMsg error={error} />}
          </View>
        </View>);
      break;

    case 'date':
      inputComponent = (
        <View style={[styles.ageMainBlock, className && styles[className]]}>
          <DateView
            field={field}
            onChange={onChange}
            setFocusOnField={setFocusOnField}
            iconStart={{ uri: Icons.IC_CALENDER }}
          />
          {!!error && <ErrorMsg error={error} />}
        </View>
      );
      break;

    case 'radio':
      inputComponent = (
        <View style={[className && styles[className]]}>
          {info && <Text style={styles.numberCheckLabel}>{info}</Text>}
          <Radio
            onChange={onChange}
            field={{
              ...field,
              options: !option.length ? field.options : option,
            }}
          />
          {!!error && <ErrorMsg error={error} />}
        </View>
      );
      break;

    case 'radio2':
      inputComponent = (
        <View style={[styles.trmSelect, className && styles[className]]}>
          {info && <Text style={styles.h4}>{info}</Text>}
          <RadioGroup
            value={value}
            onChange={(value) => onChange(value, fieldId)}
            name={attributes?.name}
            options={!option.length ? field.options : option}
          />
          {!!error && <ErrorMsg error={error} />}
        </View>
      );
      break;

    case 'button':
      inputComponent = (
        <View style={[className && styles[className]]}>
          <TouchableOpacity
            style={styles.btnSubmit}
            onPress={() => onChange(value, fieldId)}
            {...attributes}
          >
            <Text style={styles.btnText}>{label}</Text>
          </TouchableOpacity>
        </View>
      );
      break;

    case 'html':
      inputComponent = (
        <View style={styles.htmlContainer}>
          <Text style={className ? styles[convertToCamelCase(className)] : styles.htmlInfoText}>{info}</Text>
        </View>
      );
      break;

    case 'buttonGroup':
      inputComponent = (
        <View style={[styles.modalRow]}>
          {info && <Text style={styles.htmlInfoText}>{info}</Text>}
          <ButtonGroup
            field={field}
            onChange={onChange}
            options={!option.length ? field.options : option}
            className={className}
          />
        </View>
      );
      break;

    default:
      break;
  }
  return <>{inputComponent}</>;

};
