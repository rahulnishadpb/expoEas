import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import CompareCard from '../../comparsion/CompareCard';
import {useSelector} from 'react-redux';
import createStyles from './style';
import Strings from '../../../../utilities/Strings';
import {useIsFocused} from '@react-navigation/native';
import getColors from '../../../../utilities/Color';
// const {height, width} = Dimensions.get('window');
const ComparePopup = ({
  comparsionDetailsPopupHandler = () => {},
  compareQuotesArray,
  onViewHandler,
  onClosePress,
  isCircularCheckBox = false,
  isRemovable = true,
  quotes,
  setCompareQuotesArray,
  popupscreen,
  isVisible = false,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const Color = getColors();
  const [compareQuotes, setCompareQuotes] = useState([]);
  const [isPortraitOrientation, setIsPortraitOrientation] = useState(false);
  const [screenDimensions, setScreenDimensions] = useState(
    Dimensions.get('window'),
  );
  const isFocused = useIsFocused();

  useEffect(() => {
    const updateDimensions = () => {
      const {height, width} = Dimensions.get('window');
      setScreenDimensions({height, width});
    };

    // Add event listener for dimension changes
    const dimensionChangeListener = Dimensions.addEventListener(
      'change',
      updateDimensions,
    );

    // Cleanup the event listener on component unmount
    return () => {
      dimensionChangeListener.remove();
    };
  }, []);
  useEffect(() => {
    if (props?.orientation && isVisible) {
      if (props?.orientation == 'PORTRAIT') {
        setIsPortraitOrientation(true);
      } else {
        setIsPortraitOrientation(false);
      }
    } else {
      setIsPortraitOrientation(true);
    }
  }, [props?.orientation, isVisible, isFocused]);

  useEffect(() => {
    setCompareQuotes([...compareQuotesArray]);
  }, [compareQuotesArray.length]);
  const onRemoveCardHandler = planId => {
    if (popupscreen == 'comparePopup') {
      return onClosePress();
    }
    if (compareQuotes.length <= 0) {
      return;
    }
    let newCompareQuotesArray = [...compareQuotes];
    newCompareQuotesArray = newCompareQuotesArray.filter(
      singleQuote => singleQuote.planId != planId,
    );
    newCompareQuotesArray.length == 0 && onClosePress();
    setCompareQuotes(newCompareQuotesArray);
    setCompareQuotesArray(newCompareQuotesArray);
  };
  const onComparePlanCloseHandler = () => {
    if (popupscreen == 'comparePopup') {
      onClosePress();
    } else {
      onClosePress();
      setCompareQuotesArray(compareQuotes);
    }
  };
  const onCompareNowButtonPressHandler = () => {
    setCompareQuotesArray(compareQuotes);
    popupscreen == 'comparePopup'
      ? onViewHandler(compareQuotes)
      : onViewHandler();
  };
  const onCheckBoxPressHandler = selectedQuote => {
    let newCompareQuotesArray = [...compareQuotes];
    if (
      newCompareQuotesArray.find(
        singleQuote => singleQuote.planId == selectedQuote.planId,
      ) &&
      compareQuotes.length > 1
    ) {
      newCompareQuotesArray = newCompareQuotesArray.filter(
        singleQuote => singleQuote.planId != selectedQuote.planId,
      );
    } else {
      compareQuotes.length < 5 && newCompareQuotesArray.push(selectedQuote);
    }

    // newCompareQuotesArray.length == 0 && setIsShowCompareDetails(false);
    setCompareQuotes(newCompareQuotesArray);
  };
  const isMaxSelectionReached = compareQuotes.length >= 5;
  const {height, width} = screenDimensions;

  return (
    <View
      style={[
        style.screen,
        !isPortraitOrientation &&
          popupscreen == 'comparePopup' && {backgroundColor: Color.WHITE},
      ]}>
      <TouchableOpacity
        onPress={() => {
          onComparePlanCloseHandler();
        }}
        activeOpacity={1}
        style={[style.backdrop]}
      />
      <View style={style.modalContainer}>
        <View style={style.comparePlanContainer}>
          <Text style={style.comparePlanText}>
            {Strings.COMPARE_PLANS}{' '}
            <Text
              style={[
                style.comparePlanText,
                {
                  color: isMaxSelectionReached ? 'red' : 'green',
                  fontSize: 12,
                },
              ]}>{` ${compareQuotes?.length}/5 Selected`}</Text>
          </Text>

          <TouchableOpacity
            onPress={() => {
              onComparePlanCloseHandler();
            }}>
            <Text style={style.crossSection1}>✖</Text>
          </TouchableOpacity>
        </View>

        <View
          style={{
            maxHeight: height * 0.9,
            height:
              popupscreen == 'comparePopup'
                ? isPortraitOrientation
                  ? height * 0.3
                  : width * 0.27
                : height * 0.23,
          }}>
          <ScrollView
            indicatorStyle={'black'}
            horizontal={popupscreen == 'comparePopup' ? false : true}
            showsHorizontalScrollIndicator={
              popupscreen == 'comparePopup' ? false : true
            }
            showsVerticalScrollIndicator={
              popupscreen != 'comparePopup' ? false : true
            }>
            <View
              style={
                popupscreen == 'comparePopup'
                  ? {
                      flexDirection: 'row',
                      width: '98%',
                      flexWrap: 'wrap',
                      flex: 1,
                    }
                  : {
                      flexDirection: 'row',
                      marginLeft: 10,
                      marginTop: 8,
                    }
              }>
              {(popupscreen == 'comparePopup' ? quotes : compareQuotes)?.map(
                (singleQuotes, i) => {
                  return (
                    <View key={singleQuotes.planId} style={{margin: 5}}>
                      <CompareCard
                        disabled={
                          compareQuotes.length > 4 &&
                          !compareQuotes.find(singleCompareQuotes => {
                            return (
                              singleCompareQuotes.planId == singleQuotes.planId
                            );
                          })
                        }
                        isCircularCheckBox={isCircularCheckBox}
                        isRemovable={isRemovable}
                        singleQuotes={singleQuotes}
                        value={compareQuotes.find(newSingleQuotes => {
                          return newSingleQuotes.planId == singleQuotes.planId;
                        })}
                        onClosePress={onRemoveCardHandler}
                        onCheckBoxPressHandler={onCheckBoxPressHandler}
                      />
                    </View>
                  );
                },
              )}
            </View>
          </ScrollView>
        </View>

        <TouchableOpacity
          disabled={compareQuotes.length <= 1}
          style={[
            style.compareNowButton,
            compareQuotes.length <= 1 && {opacity: 0.5},
            {},
          ]}
          onPress={() => {
            onCompareNowButtonPressHandler();
          }}>
          <Text style={style.text1}>{Strings.COMPARE_NOW}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ComparePopup;
