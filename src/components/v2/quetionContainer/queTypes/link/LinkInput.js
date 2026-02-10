import React, { useMemo } from 'react'
import { View, Text} from 'react-native'
import style from './style'
import { useSelector } from 'react-redux';
import createStyles from './style';
const LinkInput = ({title = 'Link', getValue = value => value}) => {
  const style = useMemo(() => createStyles(), []);
  return (
         <View style={style.container}>
      <Text style={style.text}>{title}</Text>
    </View>
   
  )
}

export default LinkInput