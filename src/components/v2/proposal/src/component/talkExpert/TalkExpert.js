import React, { useMemo } from "react";
import { Image, Pressable, Text, View } from "react-native";
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import getColors from "../../../../../../utilities/Color";
import createStyles from "./style";
import { useNavigation } from "@react-navigation/native";


const TalkExpert = (props) => {

  const Colors = getColors();
  const style = createStyles();
  const navigation = useNavigation();

  const handleClick = () => {
    navigation.navigate('TalkToExpertPage');
  };

  return (
    <>
      <View>
        <Pressable style={[style.clBtnHed, { color: Colors.CHECK_BLUE }]} onPress={handleClick}>
          <MaterialIcons name="call" size={20} color={Colors.CHECK_BLUE} />
        </Pressable>
      </View>
    </>
  );
};

export default TalkExpert;
