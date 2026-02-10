import React, {memo, useCallback, useEffect, useMemo, useState} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';

import CustomImage from '../../../../common/v2/fields/customImage/CustomImage';
import LinearGradientView from '../../../../common/LinearGradientView';
import {getProductGradient} from '../../../../utilities/GradientColors';
import createStyles from './style';
import getColors from '../../../../utilities/Color';
import {useSelector} from 'react-redux';

const RecentCard = memo(
  ({
    isCircularCheckBox = false,
    getValue = value => value,
    value = false,
    ...props
  }) => {
    const [state, setState] = useState({});
    const Colors = getColors();

    const style = useMemo(() => createStyles(), []);

    const {productName, subText, text, visitedOn, bookedOn, date} = props.cardInfo;

    // Get category tag gradient colors
    const categoryTag = getProductGradient(productName || '', text || '');

    // Format date helper
    const formatDate = dateString => {
      if (!dateString) {
        return '';
      }
      try {
        const dateObj = new Date(dateString);
        return dateObj.toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        });
      } catch (e) {
        return dateString;
      }
    };

    const dateText = formatDate(bookedOn || visitedOn || date || '');

    const onCheckBoxPressHandler = useCallback(() => {
      const newState = {[props.enquiryId]: !state[props.enquiryId]};
      setState(newState);
      getValue(
        newState[props.enquiryId]
          ? {
              enquiryId: props.enquiryId,
              productId: props.pbProductId,
              url: props.url,
            }
          : null,
      );
    }, [state, props.enquiryId, props.pbProductId, props.url, getValue]);

    useEffect(() => {
      setState({[props.enquiryId]: value});
    }, [value, props.enquiryId]);

    const RenderWrapedChild = useMemo(
      () =>
        ({isCircularCheckBox, children}) => {
          const Container = isCircularCheckBox ? TouchableOpacity : View;
          return (
            <Container
              onPress={isCircularCheckBox ? onCheckBoxPressHandler : undefined}
              style={style.cardWrapper}>
              {children}
            </Container>
          );
        },
      [isCircularCheckBox, onCheckBoxPressHandler, style.cardWrapper],
    );

    return (
      <RenderWrapedChild isCircularCheckBox={isCircularCheckBox}>
        {/* Category Tag - positioned above the card */}
        <LinearGradientView colors={categoryTag.colors} style={style.categoryTag}>
          <Text style={style.categoryTagText}>{categoryTag.label}</Text>
        </LinearGradientView>

        {/* Card Container */}
        <View style={style.cardContainer}>
          {/* Main Text */}
          <Text style={style.mainText} numberOfLines={2}>
            {text}
          </Text>

          {/* Subtitle - Visited on date */}
          {subText ? (
            <Text style={style.subtitleText} numberOfLines={1}>
              {subText}
            </Text>
          ) : null}

          {/* Date */}
          {dateText ? (
            <Text style={style.dateText}>{dateText}</Text>
          ) : null}

          {/* Chevron or Checkbox */}
          <View style={style.chevronContainer}>
            {isCircularCheckBox ? (
              <TouchableOpacity
                style={
                  state?.[props.enquiryId]
                    ? style.checkboxCheckedCricular
                    : style.checkboxUncheckedCricular
                }
                onPress={onCheckBoxPressHandler}>
                {state?.[props.enquiryId] && (
                  <View>
                    <Text style={style.checkmark}>✓</Text>
                  </View>
                )}
              </TouchableOpacity>
            ) : (
              <CustomImage
                style={style.chevronIcon}
                source={{
                  uri: 'https://cdn.policybazaar.ae/pbuae/images/arrow-forward-outline-mobile-app.svg',
                }}
                fill={Colors.IC_BLUE}
              />
            )}
          </View>
        </View>
      </RenderWrapedChild>
    );
  },
);

export default RecentCard;
