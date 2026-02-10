import React, { useEffect, useRef, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
  FlatList,
} from 'react-native';
import { SvgUri } from 'react-native-svg';
import { useSelector } from 'react-redux';
import createStyles from './style';

const CountryCode = ({
  closeCountryCode,
  filterCountryList,
  options,
  updateCountryCode,
}) => {
  const containerRef = useRef(null);
  const styles = useMemo(() => createStyles(), []);

  // Handle outside click using keyboard dismiss (optional)
  const handleOutsidePress = () => {
    Keyboard.dismiss();
    closeCountryCode();
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.item} onPress={() => updateCountryCode(item)}>
      <View style={styles.flagSection}>
        <SvgUri uri = {item.img } height={30} width={35} />
      </View>
      <Text style={styles.countryText}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <TouchableWithoutFeedback onPress={handleOutsidePress}>
      <View style={styles.container} ref={containerRef}>
        <TextInput
          style={styles.input}
          placeholder="Search"
          onChangeText={filterCountryList}
        />

        <FlatList
          data={options}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          keyboardShouldPersistTaps="handled"
        />
      </View>
    </TouchableWithoutFeedback>
  );
};

export default CountryCode;
