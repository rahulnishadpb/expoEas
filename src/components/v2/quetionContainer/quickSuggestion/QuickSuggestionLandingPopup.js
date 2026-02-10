import React, {useEffect, useMemo, useState} from 'react';
import {View, Text, TouchableOpacity, Dimensions} from 'react-native';
import {ScrollView} from 'react-native-gesture-handler';
import OptionCard from '../queTypes/optionCard/OptionCard';
import LinkInput from '../queTypes/link/LinkInput';
import {useIsFocused} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import createStyles from './style';

const QuickSuggestionLandingPopup = ({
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
  const [selectedCard, setSelectedCard] = useState({[title]: value});
  const style = useMemo(() => createStyles(), []);
  const [selectedMultiCard, setSelectedMultiCard] = useState({
    [title]: value || [],
  });
  const isFocused = useIsFocused();
  const [quickSuggestionOptionData, setQuickSuggestionOptionData] = useState(
    [],
  );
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
  };
  useEffect(() => {
    if (isMulti) {
      setSelectedMultiCard({[title]: value});
    } else {
      setSelectedCard({[title]: value});
    }
  }, [isMulti ? value.length : value]);

  useEffect(() => {
    if (isFocused) {
      let tempOption = [...optionData];
      setQuickSuggestionOptionData(tempOption);
    }
  }, [isFocused]);
  return (
    <View>
      <View style={{height: Dimensions.get('window').height * 0.2}}>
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
            {quickSuggestionOptionData.map((card, i) => {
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
                    text={card.label}
                  />
                </TouchableOpacity>
              );
            })}
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default QuickSuggestionLandingPopup;
