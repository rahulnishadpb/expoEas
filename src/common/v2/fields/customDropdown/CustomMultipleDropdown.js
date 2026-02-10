import React, {useState, useMemo, useEffect, useRef} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  ScrollView,
  TouchableWithoutFeedback,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import createStyles from './style';
import {Dimensions} from 'react-native';
import ValidationUtils from '../../../../utilities/ValidationUtils';
import getColors from '../../../../utilities/Color';

const CustomMultipleDropdown = ({
  title = 'Select option',
  options = [],
  onSelect,
  value,
  fieldId,
}) => {
  const style = useMemo(() => createStyles(), []);
  const [selectedItems, setSelectedItems] = useState([]);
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

  useEffect(() => {
    if (Array.isArray(value)) {
      let selectedVal = value?.map(val =>
        ValidationUtils.checkValueExists(val.id) ? val.id : val,
      );

      const matched = options.filter(opt => selectedVal.includes(opt.id));
      setSelectedItems(matched);
    }
  }, [value, options]);

  const handleSelect = item => {
    const exists = selectedItems?.find(i => i.id === item.id);
    if (exists) {
      setSelectedItems(selectedItems?.filter(i => i.id !== item.id));
    } else {
      setSelectedItems([...selectedItems, item]);
    }
    if (onSelect) onSelect([...selectedItems.map(i => i.id), item.id]);
  };
  const handleRemove = item => {
    const updated = selectedItems.filter(i => i.id !== item.id);
    setSelectedItems(updated);
    if (onSelect) onSelect(updated.map(i => i.id));
  };
  const [dropdownDirection, setDropdownDirection] = useState('down'); // or 'up'

  return (
    <View style={[style.container, {position: 'relative', zIndex: 999}]}>
      <TouchableOpacity
        ref={dropdownRef}
        onPress={handleOpenDropdown}
        style={[style.dropdowMulti, showOptions && style.dropdownActive]}
        activeOpacity={0.8}>
        <View style={style.labelWrapperMulti}>
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={[
              style.labelMulti,
              selectedItems.length || showOptions
                ? style.labelFloatMulti
                : null,
            ]}>
            {title}
          </Text>
        </View>
        <View
          style={style.selectedContainer}>
          {selectedItems.map((item, index) => (
            <View key={index} style={style.pill}>
              <Text style={style.pillText}>{item.label}</Text>
              <TouchableOpacity onPress={() => handleRemove(item)}>
                <Icon name="x" size={14} color="#888" />
              </TouchableOpacity>
            </View>
          ))}
        </View>
        {/* Down arrow */}
        <View style={{position: 'absolute', right: 16, top: 20}}>
          <Icon
            name={showOptions ? 'chevron-up' : 'chevron-down'}
            size={20}
            color="#888"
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
                      ? dropdownLayout.y + dropdownLayout.height
                      : dropdownLayout.y - 100, // height of dropdown
                  left: dropdownLayout.x,
                  width: dropdownLayout.width,
                  backgroundColor: Colors.WHITE,
                  borderRadius: 8,
                  borderWidth: 1,
                  borderColor: '#ccc',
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
                      style={style.option}
                      onPress={() => handleSelect(item)}>
                      <Text style={style.optionText}>{item.label}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </Modal>
      )}
    </View>
  );
};

export default CustomMultipleDropdown;
