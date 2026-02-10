import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  ScrollView,
  TouchableWithoutFeedback,
  StatusBar,
  Platform,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import styles from './DropdownCommon.styles';

function MonthDropdown({ onMonthYearChange, monthYear, options }) {
  const [showOptions, setShowOptions] = useState(false);
  const [dropdownLayout, setDropdownLayout] = useState(null);
  const [dropdownDirection, setDropdownDirection] = useState('down');
  const dropdownRef = useRef(null);

  let selectedMonthOpt = monthYear.year?.id && options
    .find(
      (opt) => opt.id === monthYear.year?.id)
    ?.monthOptions;

  let selectedMonth = selectedMonthOpt
    && selectedMonthOpt
      .find(
        (month) => month.id === monthYear.month);

  const handleOpenDropdown = () => {
    if (!selectedMonthOpt || selectedMonthOpt.length === 0) {
      return; // Don't open if no year is selected
    }

    if (!dropdownRef.current) {
      console.log('MonthDropdown: dropdownRef is not available');
      return;
    }

    dropdownRef.current.measure((fx, fy, width, height, px, py) => {
      if (px === undefined || py === undefined) {
        console.log('MonthDropdown: measure failed, retrying...');
        // Retry after a small delay
        setTimeout(() => {
          dropdownRef.current?.measure((fx2, fy2, width2, height2, px2, py2) => {
            if (px2 !== undefined && py2 !== undefined) {
              const screenHeight = Dimensions.get('window').height;
              const dropdownHeight = 200;
              const spaceBelow = screenHeight - (py2 + height2);
              const spaceAbove = py2;

              if (spaceBelow < dropdownHeight && spaceAbove > dropdownHeight) {
                setDropdownDirection('up');
              } else {
                setDropdownDirection('down');
              }

              setDropdownLayout({ x: px2, y: py2, width: width2, height: height2 });
              setShowOptions(true);
            }
          });
        }, 50);
        return;
      }

      const screenHeight = Dimensions.get('window').height;
      const dropdownHeight = 200;
      const spaceBelow = screenHeight - (py + height);
      const spaceAbove = py;

      if (spaceBelow < dropdownHeight && spaceAbove > dropdownHeight) {
        setDropdownDirection('up');
      } else {
        setDropdownDirection('down');
      }

      setDropdownLayout({ x: px, y: py, width, height });
      setShowOptions(true);
    });
  };

  const handleSelect = (item) => {
    onMonthYearChange(item.id, 'month');
    setShowOptions(false);
  };

  const statusBarOffset =
    Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0;

  return (
    <View style={styles.dropdownContainer}>
      <View ref={dropdownRef} collapsable={false}>
        <TouchableOpacity
          onPress={handleOpenDropdown}
          style={[
            styles.dropdown,
            styles.rightDropdown,
            showOptions && styles.dropdownActive,
            (!selectedMonthOpt || selectedMonthOpt.length === 0) && styles.disabledDropdown,
          ]}
          activeOpacity={0.8}
          disabled={!selectedMonthOpt || selectedMonthOpt.length === 0}>
          <View style={styles.dropdownContent}>
            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              style={[
                styles.selectedText,
                (!selectedMonthOpt || selectedMonthOpt.length === 0) && styles.disabledText,
              ]}>
              {selectedMonth ? selectedMonth.name : 'Select Month'}
            </Text>
            <Icon
              name={showOptions ? 'chevron-up' : 'chevron-down'}
              size={18}
              color="#888"
            />
          </View>
        </TouchableOpacity>
      </View>

      {showOptions && dropdownLayout && selectedMonthOpt && (
        <Modal transparent animationType="fade" visible={showOptions}>
          <TouchableWithoutFeedback onPress={() => setShowOptions(false)}>
            <View style={{ flex: 1 }}>
              <View
                style={[
                  styles.optionsContainer,
                  {
                    top:
                      dropdownDirection === 'down'
                        ? dropdownLayout.y +
                          dropdownLayout.height -
                          statusBarOffset
                        : dropdownLayout.y - 200 - statusBarOffset,
                    left: dropdownLayout.x,
                    width: dropdownLayout.width,
                  },
                ]}>
                <ScrollView>
                  {selectedMonthOpt.map((item, index) => (
                    <TouchableOpacity
                      key={index}
                      style={[
                        styles.option,
                        selectedMonth?.id === item.id && styles.selectedOption,
                      ]}
                      onPress={() => handleSelect(item)}>
                      <Text
                        style={[
                          styles.optionText,
                          selectedMonth?.id === item.id && styles.selectedOptionText,
                        ]}>
                        {item.name}
                      </Text>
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
}

export default MonthDropdown;
