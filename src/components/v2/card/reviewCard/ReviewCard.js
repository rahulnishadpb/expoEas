import React, { useMemo } from 'react';
import { View, Text, Image } from 'react-native';
import createStyles from './style';
import { useSelector } from 'react-redux';
import {SvgUri} from 'react-native-svg';

const ReviewCard = props => {
  const style = useMemo(() => createStyles(), []);
  return (
    <View style={style.cardMainContainer}>
        <View>
            {props?.review?.imageUrl.includes('svg') ? (
                <SvgUri {...style.reviewProfile} uri={props?.review?.imageUrl} />
            ) : (
                <Image
                    resizeMode="contain"
                    style={style.reviewProfile}
                    source={{uri: props?.review?.imageUrl}}
                />
            )}
        </View>
        <View style={style.descText}>
            <Text style={style.reviewText}>{props?.review?.desc}</Text>
        </View>
    </View>
  );
};

export default React.memo(ReviewCard);
