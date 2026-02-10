import React from 'react';
import {View, Text, Switch, StyleSheet} from 'react-native';
import getColors from '../utilities/Color';
import {margin, padding} from '../utilities/Style';

const Toggle = props => {
  const {field, onChange, commonStyle = {}} = props;
  const Colors = getColors();
  const styles = createStyles(Colors);

  return (
    <View style={[styles.container, commonStyle.container]}>
      <Text style={[styles.label, commonStyle.label]}>{field?.label}</Text>
      <Switch
        trackColor={{
          false: Colors.GRAY5 || '#767577',
          true: Colors.SELECT_BLUE || '#0065ff',
        }}
        thumbColor={field?.value ? Colors.WHITE : '#f4f3f4'}
        ios_backgroundColor={Colors.GRAY5 || '#3e3e3e'}
        onValueChange={onChange}
        value={field?.value}
      />
    </View>
  );
};

const createStyles = Colors =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: Colors.WHITE,
      borderWidth: 2,
      borderColor: Colors.LIGHT_BLUE_BORDER || '#E0E7FF',
      borderRadius: 10,
      ...padding('4%'),
      ...margin('1.5%', '4.5%', '1.5%', '4.5%'),
    },
    label: {
      color: Colors.V2_Text,
      fontSize: 15,
      fontWeight: '400',
      flex: 1,
      marginRight: 10,
    },
  });

export default Toggle;
