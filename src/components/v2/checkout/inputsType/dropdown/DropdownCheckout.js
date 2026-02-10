import React, {useState, useRef, useEffect, useMemo} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Animated,
  Image,
} from 'react-native';
import getColors from '../../../../../utilities/Color';
import {useSelector} from 'react-redux';
import createStyles from './style';

const Dropdown = ({
  options,
  value = null,
  getValue = () => {},
  placeholder = 'Select an option',
}) => {
  const Colors = getColors();
  const style = useMemo(() => createStyles(), []);
  const [visible, setVisible] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    setSelectedOption(value);
  }, [value]);

  const handlePress = () => {
    setVisible(!visible);
    if (!visible) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  };

  const handleSelect = option => {
    setSelectedOption(option);
    setVisible(false);
    getValue(option);
  };

  return (
    <View style={style.container}>
      <TouchableOpacity style={style.button} onPress={handlePress}>
        <Text style={style.buttonText}>
          {selectedOption ? selectedOption.name : placeholder}
        </Text>
        <Image
          style={[style.chevronImg, {tintColor: Colors.RIGHT_IC_BLUE11}]}
          resizeMode="contain"
          source={{
            uri: `https://cdn.policybazaar.ae/pbuae/images/down-chevron-mobile-app.png`,
          }}
        />
      </TouchableOpacity>
      {visible && (
        <Modal transparent={true} animationType="fade">
          <TouchableOpacity style={style.overlay} onPress={handlePress} />
          <Animated.View style={[style.dropdown, {opacity: fadeAnim}]}>
            {options?.map(option => (
              <TouchableOpacity
                key={option.id}
                style={style.option}
                onPress={() => handleSelect(option)}>
                <Text style={style.optionText}>{option.name}</Text>
              </TouchableOpacity>
            ))}
          </Animated.View>
        </Modal>
      )}
    </View>
  );
};

export default Dropdown;
