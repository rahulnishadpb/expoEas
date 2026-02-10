import React, {useEffect, useMemo, useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import OptionCard from '../queTypes/optionCard/OptionCard';
import createStyles from './style';
import Strings from '../../../../utilities/Strings';
import { WebEngageManager } from '../../../../config/analytics/WebEngageManager';

const QuickSuggestion = ({
  title = 'Quick suggestions',
  header = 'Quick suggestions',
  value = null,
  isMulti = false,
  getValue = value => value,
  from = null,
  optionData = [
    {name: 'dummy 1', id: '1'},
    {name: 'dummy 2', id: '2'},
    {name: 'dummy 3', id: '3'},
    {name: 'dummy 4', id: '4'},
  ],
  ...props
}) => {
  const [isShowMore, setIsShowMore] = useState(true);
  const style = useMemo(() => createStyles(), []);
  const [selectedCard, setSelectedCard] = useState({[title]: value});
  const [selectedMultiCard, setSelectedMultiCard] = useState({
    [title]: value || [],
  });
  const [quickSuggestionOptionData, setQuickSuggestionOptionData] = useState(
    [],
  );
  const [quickLessSuggestionOptionData, setQuickLessSuggestionOptionData] =
    useState([]);
  const onCardSelectionHandler = item => {
    if (isMulti) {
      //  add code is multi select card
      let tempArray = [...selectedMultiCard[title]];
      if (tempArray.includes(item.id)) {
        tempArray = tempArray.filter(id => id !== item.id);
      } else {
        tempArray.push(item.id);
      }
      setSelectedMultiCard({[title]: tempArray});
      getValue({[title]: tempArray});
      // setState({[title]: tempArray});
    } else {
      setSelectedCard({[title]: item});
      getValue({[title]: item});
    }
    const resWeb = WebEngageManager();
    resWeb?.JourneyTracking(props.field, item);
  };
  useEffect(() => {
    if (isMulti) {
      setSelectedMultiCard({[title]: value});
    } else {
      setSelectedCard({[title]: value});
    }
  }, [isMulti ? value.length : value]);

  useEffect(() => {
    // if (!isMulti) getValue(selectedCard);
    let tempOption = [...optionData];
    setQuickLessSuggestionOptionData(tempOption.filter((_, i) => i <= 7));
    setQuickSuggestionOptionData(tempOption);
    setQuickSuggestionOptionData(tempOption);
  }, []);
  return (
    <View>
      {optionData.length > 10 && (
        <View style={style.QuickSuggestionsContainer}>
          <Text style={style.QuickSuggestions}>{header}</Text>
          <View style={style.blueLineContainer}>
            <View style={style.blueLine}></View>
          </View>
        </View>
      )}
      <View
        style={
          optionData.length > 10
            ? {maxHeight: from == 'quote' ? '55%' : '75%'}
            : {maxHeight: '100%'}
        }>
        <ScrollView
          indicatorStyle={'black'}
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={true}>
          <View
            style={
              optionData.length > 10
                ? style.QuickSuggestionsContainer2
                : optionData.length > 4
                ? style.QuickSuggestionsContainer2Half
                : style.QuickSuggestionsContainer2Full
            }>
            {(!isShowMore
              ? quickSuggestionOptionData
              : quickLessSuggestionOptionData
            ).map((card, i) => {
              return (
                <TouchableOpacity
                  onPress={() => {
                    onCardSelectionHandler(card);
                  }}
                  key={i}
                  style={
                    optionData.length > 10
                      ? style.QuickSuggestionsCard
                      : optionData.length > 4
                      ? style.QuickSuggestionsCardHalf
                      : style.QuickSuggestionsCardFull
                  }>
                  <OptionCard
                    isActive={
                      isMulti
                        ? selectedMultiCard[title].find(id => id == card.id)
                        : selectedCard[title] &&
                          selectedCard[title].id === card.id
                    }
                    textCenter={optionData.length > 10 ? false : true}
                    iconUrl={card.img}
                    text={card.name}
                  />
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>
      </View>

      {optionData && optionData.length > 8 && isShowMore && (
        <View style={style.showMoreFull}>
          <TouchableOpacity onPress={() => setIsShowMore(false)}>
            <Text style={style.showMoreText}>{Strings.SHOW_MORE}</Text>
            {/* <LinkInput title="Show more" /> */}
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

export default QuickSuggestion;
