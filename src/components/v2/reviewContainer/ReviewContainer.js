import React, { useMemo } from 'react';
import { View, Text, ScrollView } from 'react-native';
import createStyles from './style';
import {SvgUri} from 'react-native-svg';
import StarRating from './starRating/StarRating';
import ReviewCard from '../card/reviewCard/ReviewCard';

const ReviewContainer = props => {
  const {rating, reviews }  = props;
  const style = useMemo(() => createStyles(), []);
  
  return (
    <View style={style.cardMainContainer}>
        <View style={style.sectionHeading}>
            <Text style={style.raviewUsersTitle}>Trusted by 1.5 Million Users</Text>
        </View>
        <View style={style.ratingContainer}>
            <View>
                <SvgUri {...style.googleIcon} uri={'https://cdn.policybazaar.ae/pbuae/images/google-icon-small.svg'} />
            </View>
            <View style={style.ratingSection}>
                <Text style={style.ratingCurrent}>{rating}</Text>
                <Text style={style.ratingTotal}>/5</Text>
            </View>
            <View>
                <StarRating rating={rating}/>
            </View>
        </View>
        <ScrollView
            indicatorStyle={'black'}
            horizontal
            showsHorizontalScrollIndicator={false}
        >
            <View style={style.reviewCardContainer}>
                {
                    reviews.map((review) => {
                        return(
                            <ReviewCard key={review.key} review={review}/>
                        )
                    })
                }
            </View>
        </ScrollView>
    </View>
  );
};

export default React.memo(ReviewContainer);
