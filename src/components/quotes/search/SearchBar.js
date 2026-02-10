import React from 'react';
import { View, TextInput, TouchableOpacity, Image } from 'react-native';
import { styles } from './SearchBarStyle';
import Icons from '../../../utilities/IconsV2.js';

const SearchBar = (props) => {
  const [searchInput, setSearchInput] = React.useState('');

  return (
    <View style={styles.searchSection}>
      <TextInput
        style={styles.searchInput}
        placeholder="Search"
        placeholderTextColor="#999999"
        onChangeText={handleChange}
        value={searchInput || props.searchText}
        autoCapitalize="none"
        autoCorrect={false}
      />
      <TouchableOpacity style={styles.filterButton} activeOpacity={0.7}>
        <Image
          source={Icons.IC_FILTER}
          style={styles.filterIcon}
          resizeMode="contain"
        />
      </TouchableOpacity>
    </View>
  );

  function handleChange(text) {
    setSearchInput(text);
    if (props.setQuickSearch) {
      props.setQuickSearch(text);
    }
  }
}
 
export default SearchBar;