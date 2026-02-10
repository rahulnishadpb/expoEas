
import { StyleSheet, Text, View, Button, TouchableOpacity } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { useQuery } from 'react-query';
import React, { forwardRef, memo, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { OTHER_OPTION, TWENTY_FOUR_HOURS } from '../../../../../../lib/constant';
import { getRequest } from '../../../../../../services/common.service';
import ErrorMsg from '../../../../../errorMsg/ErrorMsg';
import OptionalTag from '../../../../../optionalTag/OptionalTag';
import Tooltip from '../../../../../tooltip/Tooltip';
import { useForm } from '../../../FormContext';
import getColors from '../../../../../../../../../../utilities/Color';
import createStyles from './style';

const DropdownComponent = forwardRef(({ field, handleChange, value, error, oldValue }, ref) => {
  const styles = useMemo(() => createStyles(), []);
  const [isFocus, setIsFocus] = useState(false);
  const { label, fieldId, fetchOptions, info, fetch, attributes, validations } = field;
  const [inputValue, setInputValue] = React.useState('');
  const [filter, setFilter] = useState(null);

  const { enquiryData = [], plans = {} } = useSelector(state => state.enquiry);
  const { formState } = useForm();

  const proposalData = { ...enquiryData[0], ...plans };


  const url = getFetchUrl();

  const { isLoading, isFetched, data = [] } = useQuery({
    queryKey: [url],
    queryFn: () => getRequest(url),
    enabled: attributes.autoComplete ? inputValue.length >= 3 : true,
    staleTime: TWENTY_FOUR_HOURS,
  }
  );

  let options = isFetched ? data : [];

  useEffect(() => {
    value?.name && setInputValue(value?.name.toString());
  }, [value]);

  useEffect(() => {
    if (value && options.length) {
      if (typeof value === 'string') {
        const searchStrArr = value.split(' ');
        const firstOption = options.find(option => searchStrArr.some((str) => option.name.toLowerCase().includes(str.toLowerCase())));
        if (firstOption) {
          setFilter(searchStrArr);
          handleChange(firstOption, fieldId);
        }
      } else {
        const valueInOptions = options.find(option => option.id === value.id);
        if (!valueInOptions) { handleChange(null, fieldId); }
      }
    }
  }, [value, isFetched]);

  function getFetchUrl() {
    let url = fetch ? fetchOptions?.url : null;

    if (!!fetch && url) {

      if (!!field.fetchOptions.param.length && proposalData) {

        for (const key of field.fetchOptions.param) {
          const paramData = formState[key] ? formState[key].value : proposalData[key];

          if (!paramData) {
            url = null;
            break;
          }
          if (typeof paramData !== 'object') {
            url = url.replace(`:${key}`, paramData);

          } else {
            url = url.replace(`:${key}`, paramData.id);

          }
        }
      }
      if (inputValue && attributes.autoComplete) {
        url = url + `?query=${inputValue}`;
      }
    }
    return url;
  }

  /**
   * Handle the other option when the option is not available in the list
   */
  function handleOtherOption() {
    if (fieldId === 'companyId') {
      handleChange(OTHER_OPTION(fieldId), fieldId);
      setInputValue('');
    }
  }

  /**
   * Check if the option is available in the list handled for error boundary
   * when the option doesn't match the list or the list is empty
   * @return {false|string|string}
   */
  function isOptionAvailable() {
    if (!(attributes.autoComplete && !!inputValue)) { return ''; }

    let option = options.filter(option => option.name === inputValue);
    return !option.length && 'show-errorBoundary';
  }

  const filterOptions = (options) => {
    if (!filter) { return options; }
    return options.filter(option => filter.some((str) => option?.name?.toLowerCase().includes(str.toLowerCase())));
  };

  let isRequired = validations?.filter((v) => v.type === 'required')?.length;

  const selectedOption = typeof value === 'object' && value !== null && options
    ? options?.find(option => option?.id === value?.id) || value
    : options?.find(option => option?.id === value) || value;


  const renderLabel = () => {
    if (value || isFocus) {
      return (
        <View style={[styles.label, { flexDirection: 'row' }]}>
          <Text
            style={[
              styles.labelText, // default style (like a base class)
              isFocus && styles.focusedLabel, // conditional "class"
            ]}
          >
            {label.replace(/\n/g, ' ').slice(0, 20) + (inputValue.length > 25 ? "..." : "")}
          </Text>
          {
            !isRequired && <OptionalTag />
          }
          {info && <Tooltip info={info} />}
        </View>
      );
    }
    return null;
  };


  const placeholderValue = inputValue ? inputValue.replace(/\n/g, ' ').slice(0, 25) + (inputValue.length > 25 ? "..." : "") : `${label.replace(/\n/g, ' ').slice(0, 25) + (inputValue.length > 25 ? "..." : "")}${!isRequired ? ' (Optional)' : ''}`;

  return (
    <View style={styles.rootContainer} >
      <View style={styles.container} ref={ref}>
        {renderLabel()}
        <Dropdown
          style={[styles.dropdown, isFocus && { borderColor: Colors.SELECT_BLUE }]}
          containerStyle={styles.dropdownListContainer}
          itemContainerStyle={styles.dropdownItemContianer}
          itemTextStyle={styles.dropdownItemText}
          renderItem={(item, selected) => (
            <View style={[styles.dropdownItem, selected && styles.selectedItem]}>
              <Text style={[styles.dropdownItemText, selected && styles.selectedItemText]}>
                {item.name}
              </Text>
            </View>
          )}
          isLoading={isLoading}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          inputSearchStyle={styles.inputSearchStyle}
          iconStyle={styles.iconStyle}
          data={filterOptions(options)}
          search={true}
          maxHeight={300}
          labelField="name"
          valueField="name"
          placeholder={placeholderValue}
          searchPlaceholder="Search..."
          value={selectedOption}
          onFocus={() => setIsFocus(true)}
          onBlur={() => setIsFocus(false)}
          onChange={(newValue) => {
            handleChange(newValue, fieldId);
          }}
          onChangeText={(newValue) => {
            setInputValue(newValue);
          }}
        />

        {!!error && <View style={{ marginTop: 5 }}><ErrorMsg msg={error} /></View>}

        {oldValue && (
          <TouchableOpacity
            onPress={() => handleChange(oldValue, fieldId)}
            style={styles.oldValueContainer}
          >
            <Text>Last value:</Text>
            <Text style={styles.oldValueText}>{`${oldValue?.name}`}</Text>
          </TouchableOpacity>
        )}

        {attributes.autoComplete && isFetched && !options.length && (
          <View style={styles.optionMismatch}>
            <Text>Above company name not found in our list. Please</Text>
            <Button onPress={handleOtherOption} title="Click here" />
          </View>
        )}
      </View>
    </View>
  );
});

export default DropdownComponent;
const Colors = getColors();
