import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { MultiSelect } from 'react-native-element-dropdown';

const data = [
  { label: 'React Native', value: 'react-native' },
  { label: 'Flutter', value: 'flutter' },
  { label: 'Swift', value: 'swift' },
  { label: 'Kotlin', value: 'kotlin' },
];

const MultiDropdown = () => {
  const [selected, setSelected] = useState([]);

  return (
    <View style={styles.container}>
    <MultiSelect
  style={styles.dropdown}
  placeholderStyle={styles.placeholderStyle}
  selectedTextStyle={styles.selectedTextStyle}
  inputSearchStyle={styles.inputSearchStyle}
  iconStyle={styles.iconStyle}
  data={data}
  labelField="label"
  valueField="value"
  placeholder="Select items"
  search // ✅ Enable search here
  searchPlaceholder="Search..."
  value={selected}
  onChange={item => {
    setSelected(item);
  }}
  selectedStyle={styles.selectedStyle}
/>

    </View>
  );
};

export default MultiDropdown;

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  dropdown: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  placeholderStyle: {
    color: '#888',
  },
  selectedTextStyle: {
    fontSize: 14,
    color: '#333',
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 14,
  },
  selectedStyle: {
    borderRadius: 12,
    backgroundColor: '#E0E0E0',
    padding: 4,
    marginTop: 5,
  },
});
