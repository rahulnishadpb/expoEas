import { View, Text } from 'react-native'
import React , { useState,useMemo, useEffect }from 'react'
import getColors from '../../../utilities/Color';
import createStyles from './style';


const CheckboxRadioFilters = ({
    label = null,
    getValue = () => {},
    url = null,
    value = false,
    countryProductId = 17,
    ...props
  }) => {
    const style = useMemo(() => createStyles(), []);
    const Colors = getColors();
    const [isSelected, setSelection] = useState(false);
    useEffect(() => {
      setSelection(value);
    }, [value]);
  
    return (
      <View style={[style.checkboxRadioFiltersContainer,!isSelected &&{backgroundColor:Colors.WHITE}]}>
       <Text style={[style.checkboxRadioFiltersLabel ,!isSelected &&{color:Colors.GRAY_TEXT}]}>{label}</Text>
      </View>
    );
  };

export default CheckboxRadioFilters