import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Dropdown as RNDropdown} from 'react-native-element-dropdown';
import getColors from '../utilities/Color';
import {margin, padding} from '../utilities/Style';
import Service from '../api/Services';
import {getRequestHeaders} from '../api/MobileDeviceService';

const Dropdown = props => {
  const {field, onChange, commonStyle = {}} = props;
  const Colors = getColors();
  const [options, setOptions] = useState(field?.options || []);
  const [loading, setLoading] = useState(false);

  const isOptional =
    field?.attributes?.required === false ||
    field?.attributes?.optional === true;

  useEffect(() => {
    let isMounted = true;
    const idKey = field?.fetchOptions?.idKey || 'id';
    const valueKey = field?.fetchOptions?.valueKey || 'name';

    const fetchDropdownOptions = async () => {
      try {
        if (isMounted) {
          setLoading(true);
        }
        const headers = {...(getRequestHeaders())};
        const data = await Service.getInstance.get(field.fetchOptions.url, {
          isHandlerEnabled: true,
          headers: {...headers},
        });
        if (!isMounted) {
          return;
        }

        if (Array.isArray(data)) {
          const mappedOptions = data.map(item => ({
            id: item[idKey],
            name: item[valueKey],
          }));
          setOptions(mappedOptions);
        } else if (data?.data && Array.isArray(data.data)) {
          const mappedOptions = data.data.map(item => ({
            id: item[idKey],
            name: item[valueKey],
          }));
          setOptions(mappedOptions);
        }
      } catch (error) {
        const errorMsg = typeof error === 'string' ? error : (error?.message || 'Unknown error');
        console.error('Error fetching dropdown options:', errorMsg);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    if (field?.fetch && field?.fetchOptions?.url) {
      fetchDropdownOptions();
    }

    return () => {
      isMounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [field?.fetch, field?.fetchOptions?.url]);

  // Get the current value - handle type mismatch between string/number ids
  const getCurrentValue = () => {
    const fieldValue = field?.value;
    if (!fieldValue || !fieldValue.id) {
      return null;
    }

    // Find matching option by comparing both as strings
    const matchingOption = options.find(
      opt => String(opt.id) === String(fieldValue.id)
    );

    return matchingOption || fieldValue;
  };

  const handleChange = item => {
    onChange(item);
  };

  const styles = createStyles(Colors);

  return (
    <View style={[styles.container, commonStyle.container]}>
      <View style={styles.labelContainer}>
        <Text style={[styles.label, commonStyle.label]}>
          {field?.label}
          {isOptional ? ' (Optional)' : ''}
        </Text>
      </View>
      <RNDropdown
        style={[styles.dropdown, commonStyle.dropdown]}
        containerStyle={styles.dropdownContainer}
        placeholderStyle={[styles.placeholderStyle, commonStyle.placeholder]}
        selectedTextStyle={[
          styles.selectedTextStyle,
          commonStyle.selectedText,
        ]}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        data={options}
        search={field?.isSearchable}
        maxHeight={200}
        labelField={field?.optionLabel || 'name'}
        valueField={field?.optionValue || 'id'}
        placeholder={loading ? 'Loading...' : field?.placeholder}
        searchPlaceholder="Search..."
        value={getCurrentValue()}
        onChange={handleChange}
        disable={loading}
        dropdownPosition="auto"
      />
    </View>
  );
};

const createStyles = Colors =>
  StyleSheet.create({
    container: {
      ...margin('1.5%', '4.5%', '1.5%', '4.5%'),
    },
    labelContainer: {
      marginLeft: 4,
      marginBottom: 6,
    },
    label: {
      color: Colors.V2_Text,
      fontSize: 15,
      fontWeight: '400',
    },
    dropdown: {
      backgroundColor: Colors.WHITE,
      borderWidth: 2,
      borderColor: Colors.LIGHT_BLUE_BORDER,
      borderRadius: 10,
      ...padding('4%'),
    },
    dropdownContainer: {
      backgroundColor: Colors.WHITE,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: Colors.LIGHT_BLUE_BORDER,
      shadowColor: '#000',
      shadowOffset: {width: 0, height: 2},
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 10,
      zIndex: 9999,
      marginBottom: 60,
    },
    placeholderStyle: {
      color: Colors.PLACEHOLDER_DARK || '#999',
      fontSize: 14,
    },
    selectedTextStyle: {
      color: Colors.V2_Text,
      fontSize: 14,
    },
    inputSearchStyle: {
      height: 40,
      fontSize: 14,
      borderRadius: 8,
    },
    iconStyle: {
      width: 20,
      height: 20,
    },
  });

export default Dropdown;
