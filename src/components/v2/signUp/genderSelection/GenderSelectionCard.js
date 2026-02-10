import React, {useMemo, useState} from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import createStyles from './style';

const GenderSelectionCard = () => {
  const style = useMemo(() => createStyles(), []);
  const [selectedGender, setSelectedGender] = useState(null);

  const genderOptions = [
    {
      label: 'Male',
      imageUri:
        'https://cdn.policybazaar.ae/pbuae/images/img-male-mobile-app.png',
    },
    {
      label: 'Female',
      imageUri:
        'https://cdn.policybazaar.ae/pbuae/images/imh-female-mobile-app.png',
    },
  ];

  return (
    <View style={style.genderContainer}>
      {genderOptions.map((option, index) => (
        <TouchableOpacity
          key={index}
          style={[
            style.optionCard,
            selectedGender === option.label && style.selectedCard,
          ]}
          onPress={() => setSelectedGender(option.label)}>
          <Image
            resizeMode="contain"
            style={style.iconImg}
            source={{uri: option.imageUri}}
          />
          <Text
            style={[
              style.optionText,
              selectedGender === option.label && style.selectedText,
            ]}>
            {option.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default GenderSelectionCard;
