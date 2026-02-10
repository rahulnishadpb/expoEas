import React, {useState, useMemo, useEffect, useRef} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  ScrollView,
  TouchableWithoutFeedback,
  StatusBar,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import createStyles from './style'; // adjust the path if needed
import {Dimensions} from 'react-native';
import ValidationUtils from '../../../../utilities/ValidationUtils';
import getColors from '../../../../utilities/Color';

const CustomSelectDropdown = ({
  title = 'Select option',
  options = [],
  onSelect,
  value,
  errorMessageProp = '',
  isErrorProp = false,
  disabled = false,
}) => {
  const styles = useMemo(() => createStyles(), []);
  const [selected, setSelected] = useState(null);
  const [showOptions, setShowOptions] = useState(false);
  const dropdownRef = useRef(null);
  const [dropdownLayout, setDropdownLayout] = useState(null);
  const Colors = getColors();
  const handleOpenDropdown = () => {
    dropdownRef?.current?.measure((fx, fy, width, height, px, py) => {
      const screenHeight = Dimensions.get('window').height;
      const dropdownHeight = 200; // approx height of dropdown menu
      const spaceBelow = screenHeight - (py + height);
      const spaceAbove = py;

      if (spaceBelow < dropdownHeight && spaceAbove > dropdownHeight) {
        setDropdownDirection('up');
      } else {
        setDropdownDirection('down');
      }

      setDropdownLayout({x: px, y: py, width, height});
      setShowOptions(true);
    });
  };

  const statusBarOffset =
    Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0;

  useEffect(() => {
    let selectedId = ValidationUtils.checkValueExists(value?.id)
      ? value?.id
      : value;

    let selectedObj = options?.find(item => item?.id == selectedId);
    if (selectedObj) {
      setSelected(selectedObj);
    } else {
      setSelected(null);
    }
  }, [value, options]);

  const handleSelect = item => {
    setSelected(item);
    setShowOptions(false);
    if (onSelect) onSelect(item?.id);
  };
  const [dropdownDirection, setDropdownDirection] = useState('down'); // or 'up'

  return (
    <View style={[styles.container1, {position: 'relative', zIndex: 999}]}>
      <View style={styles.labelWrapper}>
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={[
              styles.label,
              (selected || showOptions) ? styles.labelFloat : null,
              isErrorProp && (selected || showOptions)
                ? {color: Colors.RED}
                : showOptions
                ? {color: Colors.BLUE_D1}
                : selected
                ? {color: Colors.BLACK}
                : {color: Colors.GRAY1},
            ]}>
            {title || 'Select'}
          </Text>
      </View>
      <TouchableOpacity
        disabled={disabled}
        ref={dropdownRef}
        onPress={handleOpenDropdown}
        style={[
          styles.dropdown,
          showOptions && styles.dropdownActive,
          isErrorProp && {borderColor: Colors.RED, borderWidth: 0.8},
          disabled && {
            backgroundColor: Colors.DISABLE_GRAY,
            borderColor: Colors.GRAY1,
            opacity: 0.5,
          },
        ]}
        activeOpacity={0.8}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <Text
            numberOfLines={1}
            style={[
              styles.selectedText, 
              {flex: 1, paddingRight: 8},
              !selected && !showOptions ? {color: Colors.GRAY1} : null,
              disabled && {color: Colors.GRAY1},
            ]}>
            {selected ? selected.name : ''}
          </Text>
          <Icon
            name={showOptions ? 'chevron-up' : 'chevron-down'}
            size={20}
            color={disabled ? Colors.GRAY1 : "#888"}
          />
        </View>
      </TouchableOpacity>
      {showOptions && dropdownLayout && (
        <Modal transparent animationType="fade" visible={showOptions}>
          <TouchableWithoutFeedback onPress={() => setShowOptions(false)}>
            <View style={{flex: 1}}>
              <View
                style={{
                  position: 'absolute',
                  top:
                    dropdownDirection === 'down'
                      ? dropdownLayout.y +
                        dropdownLayout.height -
                        statusBarOffset
                      : dropdownLayout.y - 100 - statusBarOffset,
                  left: dropdownLayout.x,
                  width: dropdownLayout.width,
                  backgroundColor: Colors.WHITE,
                  borderRadius: 10,
                  borderWidth: 0.8,
                  borderColor: Colors.Border_Gray,
                  elevation: 5,
                  shadowColor: '#000',
                  shadowOffset: {width: 0, height: 2},
                  shadowOpacity: 0.2,
                  shadowRadius: 4,
                  maxHeight: 200,
                  zIndex: 9999,
                }}>
                <ScrollView>
                  {options.map((item, index) => (
                    <TouchableOpacity
                      key={index}
                      style={styles.option}
                      onPress={() => handleSelect(item)}>
                      <Text style={styles.optionText}>{item.label}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </Modal>
      )}
      {/* Error message section */}
      {!!errorMessageProp && isErrorProp && (
        <Text style={styles.errorMessage}>{errorMessageProp}</Text>
      )}
    </View>
  );
};

export default CustomSelectDropdown;
