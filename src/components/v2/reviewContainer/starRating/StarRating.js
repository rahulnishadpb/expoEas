import React, { useMemo } from 'react';
import { View } from 'react-native';
import { useSelector } from 'react-redux';
import createStyles from './style';
import {SvgUri} from 'react-native-svg';

const StarRating = ({ rating, maxRating = 5 }) => {
  const starArray = [...Array(maxRating).keys()].map(i => i + 1);
  const style = useMemo(() => createStyles(), []);

  return (
    <View style={style.container}>
      {starArray.map((star, i) => (
        rating >= star ? (
          <SvgUri key={i} uri={'https://cdn.policybazaar.ae/pbuae/images/star-full.svg'} height={18} width={18}/>
        ) : rating > star - 1 && rating < star ? (
          <SvgUri key={i} uri={'https://cdn.policybazaar.ae/pbuae/images/star-half.svg'} height={20} width={20} style={style.iconHalf} />
        ) : (
          <SvgUri key={i} uri={'https://cdn.policybazaar.ae/pbuae/images/star-empty.svg'} height={18} width={18} />
        )
      ))}
    </View>
  );
};

export default React.memo(StarRating);
