import React, { useState, useRef, useEffect } from 'react';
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

function YearDropdown({ onMonthYearChange, monthYear, options }) {
  const [showOptions, setShowOptions] = useState(false);
  const [dropdownLayout, setDropdownLayout] = useState(null);
  const [dropdownDirection, setDropdownDirection] = useState('down');
  const dropdownRef = useRef(null);

  const selectedYear = monthYear.year && options.find((year) => year.id === monthYear.year?.id);

  const handleOpenDropdown = () => {
    if (!dropdownRef.current) {
      return;
    }

    dropdownRef.current.measure((fx, fy, width, height, px, py) => {
      if (px === undefined || py === undefined) {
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
    onMonthYearChange(item, 'year');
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
            styles.leftDropdown,
            showOptions && styles.dropdownActive,
          ]}
          activeOpacity={0.8}>
          <View style={styles.dropdownContent}>
            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              style={styles.selectedText}>
              {selectedYear ? selectedYear.name : 'Select Year'}
            </Text>
            <Icon
              name={showOptions ? 'chevron-up' : 'chevron-down'}
              size={18}
              color="#888"
            />
          </View>
        </TouchableOpacity>
      </View>

      {showOptions && dropdownLayout && (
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
                  {options.map((item, index) => (
                    <TouchableOpacity
                      key={index}
                      style={[
                        styles.option,
                        selectedYear?.id === item.id && styles.selectedOption,
                      ]}
                      onPress={() => handleSelect(item)}>
                      <Text
                        style={[
                          styles.optionText,
                          selectedYear?.id === item.id && styles.selectedOptionText,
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

export default YearDropdown;
