import React, {useMemo} from 'react';
import {Image} from 'react-native';
import {useSelector} from 'react-redux';
import createStyles from './style';

const TrendingNowCard = ({cardInfo, ...props}) => {
  const style = useMemo(() => createStyles(), []);
  const uniqueValue = new Date().getTime();
  return (
    <Image
      resizeMode="cover"
      style={style.coroselImg}
      source={{uri: cardInfo.imageUrl + `?${uniqueValue}`}}
    />
  );
};

export default React.memo(TrendingNowCard);
