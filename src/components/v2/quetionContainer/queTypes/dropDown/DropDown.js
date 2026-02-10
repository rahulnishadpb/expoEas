import React, {useEffect, useState, useRef, useMemo} from 'react';
import {
  View,
  TextInput,
  Text,
  Image,
  TouchableOpacity,
  Modal,
  FlatList,
  Dimensions,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {SvgUri} from 'react-native-svg';
import {indivisuallScreenQuetion} from '../../Reducer';
import {useDispatch, useSelector} from 'react-redux';
import {myAccountQuestion} from '../../../myAccount/Reducer';
import {useIsFocused} from '@react-navigation/native';
import OptionCard from '../optionCard/OptionCard';
import Skeleton from '../../../../../common/v2/skeleton/Skeleton';
import UseError from '../../../../../utilities/customHooks/UseError';
import {quoteScreenQuestion} from '../../../../../../Reducer';
import createStyles from './style';
import getColors from '../../../../../utilities/Color';
import Icons from '../../../../../utilities/IconsV2';
import {WebEngageManager} from '../../../../../config/analytics/WebEngageManager';

const DropDown = ({
  title = 'dropDown',
  placeholder = 'placeholder',
  showCompoundlabel = '',
  value = null,
  getValue = value => value,
  optionData = [],
  showIndividualFields = false,
  countryProductId = null,
  keyboardType = 'default',
  field = null,
  from = null,
  disabled = false,
  isErrorOccured = false,
  errorOccuredMessage = '',
  ...props
}) => {
  const Colors = getColors();
  const inputRef = useRef();
  const [setTestValidations, setTestValue, isError, errorMessage] = UseError();
  const isFocused = useIsFocused();
  const [state, setState] = useState();
  const [isCardPress, setIsCardPress] = useState(false);
  const style = useMemo(() => createStyles(), []);
  const [filteredCard, setFilteredCard] = useState(value || {});
  const [searchFilteredCard, setSearchFilteredCard] = useState(value || {});
  const [isChevronDown, setIsChevronDown] = useState(true);
  const [isErrorOccuredNew, setIsErrorOccuredNew] = useState(false);
  const dispatch = useDispatch();
  const dispatcher = params => {
    if (from == 'My_Account') {
      return dispatch(myAccountQuestion({...params}));
    } else if (from == 'quote') {
      return dispatch(quoteScreenQuestion({...params}));
    } else {
      return dispatch(indivisuallScreenQuetion({...params}));
    }
  };
  const states = useSelector(state => {
    switch (from) {
      case 'My_Account':
        return state.myaccount;
      case 'quote':
        return state.APIWrapperReducer;

      default:
        return state.quetion;
    }
  });
  useEffect(() => {
    setSearchFilteredCard(value);
    setFilteredCard(value);
  }, [value]);

  useEffect(() => {
    if (props.isTermJourney && Object.keys(value).length > 0) {
      let values = {id: value.id, name: value.name};
      setFilteredCard(values || {});
    }
  }, []);
  const resetDependentFeilds = () => {
    (field?.dependentFields || []).map(dependent => {
      dispatcher({[dependent]: null});
    });
  };
  const cardClickHandler = card => {
    dispatcher({
      isError: false,
      isSubmitHit: false,
    });
    setState({[title]: card});
    setTestValidations(field.validations);
    isTermJourney ? setTestValue(`${card.id}`) : setTestValue(`${card.name}`);
    setFilteredCard({name: card.name, id: card.id});
    setSearchFilteredCard({name: card.name, id: card.id});
    setIsCardPress(true);
    setIsErrorOccuredNew(false);
    resetDependentFeilds();
    if (showIndividualFields) {
      getValue({...state, [title]: card, isChevronDown});
    }
    const resWeb = WebEngageManager();
    resWeb.JourneyTracking(field, card);
  };

  useEffect(() => {
    if (!showIndividualFields) {
      getValue({...state, isChevronDown});
    }
  }, [state?.[title]]);
  useEffect(() => {
    isFocused && setState({[title]: value});
  }, [isFocused]);
  useEffect(() => {
    dispatcher({isChevronDown});
  }, [isChevronDown]);
  useEffect(() => {
    if (states.isChevronDown) {
      setIsChevronDown(true);
    }
  }, [states.isChevronDown]);

  useEffect(() => {
    dispatcher({
      isError: isError,
    });
    setIsErrorOccuredNew(isError);
  }, [isError]);
  useEffect(() => {
    setIsErrorOccuredNew(isErrorOccured);
  }, [isErrorOccured]);
  useEffect(() => {
    dispatcher({isError: isErrorOccuredNew});
  }, [isErrorOccuredNew]);
  useEffect(() => {
    // this useEffect is only for term journey and when card clicked
    isCardPress &&
      isTermJourney &&
      !isError &&
      showIndividualFields &&
      getValue({...state, isChevronDown});
  }, [isError, searchFilteredCard]);

  const onChangeTextInputHandler = text => {
    setIsChevronDown(false);
    console.warn(text);
    showIndividualFields
      ? setFilteredCard({name: text, id: -1})
      : setSearchFilteredCard({name: text, id: -1});
  };
  const touchAnyWhereOnInput = () => {
    if (showIndividualFields) {
      if (isChevronDown) {
        inputRef?.current?.focus();
      }
      setIsChevronDown(!isChevronDown);
    } else {
      setIsChevronDown(false);
    }
  };
  const onChangeHanlderForTermOnly = text => {
    setIsChevronDown(false);
    setTestValidations(field.validations);
    setTestValue(text);
    setFilteredCard({name: text, id: parseInt(text)});

    dispatcher({
      [title]: {name: text, id: parseInt(text)},
      isError,
      isSubmitHit: false,
      isContinueHit: states.isContinueHit ? states.isContinueHit + 1 : 1,
    });
  };
  let isTermJourney = props.isTermJourney || countryProductId == 5;

  return (
    <View>
      {optionData.length ? (
        <View>
          <TouchableOpacity
            disabled={disabled}
            activeOpacity={1}
            onPress={() => {
              touchAnyWhereOnInput();
            }}>
            <View
              style={[
                showIndividualFields
                  ? (
                      isTermJourney && !states.isContinueHit
                        ? states.isContinueSubmit > 0 && isError
                        : isError || isErrorOccuredNew
                    )
                    ? style.dropDownMainContainer2Error
                    : style.dropDownMainContainer
                  : (
                      isTermJourney && !states.isContinueHit
                        ? states.isContinueSubmit > 0 && isError
                        : isError || isErrorOccuredNew
                    )
                  ? style.dropDownMainContainer2Error
                  : style.dropDownMainContainer2,
                disabled && {backgroundColor: Colors.DISABLE_GRAY},
              ]}>
              <View style={style.textInputSection}>
                {!showIndividualFields && (
                  <View
                    style={filteredCard?.name ? style.label : style.labelGray}>
                    <Text
                      numberOfLines={1}
                      disabled={disabled}
                      onPress={() => {
                        setIsChevronDown(false);
                      }}
                      style={
                        isError || isErrorOccuredNew
                          ? style.labelTextError
                          : filteredCard?.name
                          ? style.labelText
                          : style.labelTextGray
                      }>
                      {showCompoundlabel}
                    </Text>
                  </View>
                )}
                {!showIndividualFields ? (
                  <Text
                    disabled={disabled}
                    onPress={() => {
                      setIsChevronDown(false);
                      setSearchFilteredCard(filteredCard);
                    }}
                    numberOfLines={1}
                    style={[
                      style.textDobTextSection,
                      disabled && {color: Colors.GRAY1},
                    ]}>
                    {filteredCard?.name}
                  </Text>
                ) : (
                  <View
                    style={{
                      justifyContent: 'center',
                      alignItems: 'center',
                      flexDirection: 'row',
                      width: '90%',
                    }}>
                    {!(
                      showIndividualFields &&
                      field.fieldId == 'income' &&
                      isTermJourney
                    ) && (
                      <SvgUri
                        {...style.searchIcon}
                        uri={
                          'https://cdn.policybazaar.ae/pbuae/images/icon-search-mobile-app.svg'
                        }
                      />
                    )}
                    <TextInput
                      disabled={disabled}
                      ref={inputRef}
                      onFocus={() => {
                        setIsChevronDown(false);
                      }}
                      onChangeText={text => {
                        isTermJourney
                          ? onChangeHanlderForTermOnly(text)
                          : onChangeTextInputHandler(text);
                      }}
                      keyboardType={keyboardType ? keyboardType : 'default'}
                      placeholder={placeholder}
                      placeholderTextColor={Colors.PLACEHOLDER_DARK}
                      style={
                        filteredCard?.name
                          ? style.textDobTextSection
                          : style.textDobTextAsPlaceholderSection
                      }
                      value={
                        isTermJourney
                          ? filteredCard?.name?.replace(/\,/g, '')
                          : filteredCard?.name
                      }></TextInput>
                    {filteredCard?.name && (
                      <TouchableOpacity
                        onPress={() => {
                          onChangeTextInputHandler('');
                        }}>
                        <Image
                          style={style.searchIcon}
                          source={Icons.IC_CLOSE_CIRCLE}
                        />
                      </TouchableOpacity>
                    )}
                  </View>
                )}
                {
                  <View style={style.chevronSection}>
                    <TouchableOpacity
                      disabled={disabled}
                      onPress={() => {
                        setIsChevronDown(!isChevronDown);
                      }}>
                      {states.isChevronDown ? (
                        <Image
                          style={[
                            showIndividualFields
                              ? style.chevronImgShowIndiviusal
                              : style.chevronImg,
                            {tintColor: Colors.IC_BLUE1},
                          ]}
                          resizeMode="contain"
                          source={{
                            uri: `https://cdn.policybazaar.ae/pbuae/images/down-chevron-mobile-app.png`,
                          }}
                        />
                      ) : (
                        <Image
                          style={[
                            showIndividualFields
                              ? style.chevronImgShowIndiviusal
                              : style.chevronImg,
                            {tintColor: Colors.IC_BLUE1},
                          ]}
                          resizeMode="contain"
                          source={{
                            uri: `https://cdn.policybazaar.ae/pbuae/images/up-chevron-mobile-app.png`,
                          }}
                        />
                      )}
                    </TouchableOpacity>
                  </View>
                }
              </View>
            </View>
          </TouchableOpacity>

          {isErrorOccuredNew &&
            ((errorOccuredMessage !== '' && errorOccuredMessage !== null) ||
              (errorMessage !== '' && errorMessage !== null)) && (
              <View>
                <Text style={style.errorMessage}>{`${
                  errorMessage || errorOccuredMessage
                }`}</Text>
              </View>
            )}
          {!isChevronDown && showIndividualFields && (
            <View style={{height: Dimensions.get('window').height * 0.7}}>
              <FlatList
                keyboardDismissMode="on-drag"
                showsVerticalScrollIndicator={true}
                style={{flex: 1}}
                extraData={isChevronDown}
                data={
                  optionData &&
                  optionData.filter(card =>
                    filteredCard?.name !== '' &&
                    filteredCard?.name !== null &&
                    filteredCard?.name !== undefined
                      ? `${isTermJourney ? card.id : card.name}`
                          ?.toLowerCase()
                          .includes(
                            (isTermJourney
                              ? filteredCard?.name?.replace(/\,/g, '')
                              : filteredCard?.name
                            )?.toLowerCase(),
                          )
                      : card,
                  )
                }
                renderItem={({item: card, i}) => {
                  return (
                    <TouchableOpacity
                      key={`${i}-${card.name}`}
                      onPress={() => {
                        cardClickHandler(card);
                        setIsChevronDown(true);
                      }}
                      style={{
                        width: '90%',
                        alignSelf: 'center',
                      }}>
                      <OptionCard
                        isDropDwonCard={true}
                        isActive={
                          state?.[title] &&
                          state?.[title].name !== undefined &&
                          card.name?.toLowerCase() ===
                            state?.[title].name?.toLowerCase()
                        }
                        key={`${i}-${card.name}`}
                        iconUrl={card.img}
                        text={card.name}
                      />
                    </TouchableOpacity>
                  );
                }}
              />
            </View>
          )}
          {!isChevronDown && !showIndividualFields && (
            <Modal>
              <SafeAreaView style={style.screen}>
                <View style={{marginTop: 60}}>
                  <View style={style.modalCloseSection}>
                    <TouchableOpacity
                      onPress={() => {
                        setIsChevronDown(true);
                      }}>
                      <Image
                        style={[style.chevronImg1, {tintColor: Colors.IC_BLUE}]}
                        resizeMode="contain"
                        source={{
                          uri: `https://cdn.policybazaar.ae/pbuae/images/back-chevron-mobile-app.png`,
                        }}
                      />
                    </TouchableOpacity>
                    <Text
                      onPress={() => {
                        setIsChevronDown(true);
                      }}
                      style={style.modalCloseSectionText}>
                      {showCompoundlabel}
                    </Text>
                  </View>
                  {optionData && optionData.length > 0 && (
                    <View style={style.textInputModalSection}>
                      <SvgUri
                        {...style.searchIcon}
                        uri={
                          'https://cdn.policybazaar.ae/pbuae/images/icon-search-mobile-app.svg'
                        }
                      />
                      <TextInput
                        onFocus={() => {
                          setIsChevronDown(false);
                        }}
                        onChangeText={text => {
                          onChangeTextInputHandler(text);
                        }}
                        numberOfLines={1}
                        placeholder={placeholder}
                        placeholderTextColor={Colors.PLACEHOLDER_DARK}
                        style={style.textDobTextSection}
                        value={searchFilteredCard?.name}></TextInput>
                      {searchFilteredCard?.name && (
                        <TouchableOpacity
                          onPress={() => {
                            onChangeTextInputHandler('');
                          }}>
                          <Image
                            style={style.searchIcon}
                            source={Icons.IC_CLOSE_CIRCLE}
                          />
                        </TouchableOpacity>
                      )}
                    </View>
                  )}
                </View>

                <FlatList
                  style={{height: '70%'}}
                  extraData={optionData && optionData.length > 0}
                  showsVerticalScrollIndicator={true}
                  contentContainerStyle={{marginBottom: '10%'}}
                  keyExtractor={card => card?.id}
                  data={
                    optionData &&
                    optionData.length > 0 &&
                    optionData.filter(card =>
                      searchFilteredCard?.name !== '' &&
                      searchFilteredCard?.name !== null &&
                      searchFilteredCard?.name !== undefined
                        ? `${isTermJourney ? card.id : card.name}`
                            ?.toLowerCase()
                            .includes(
                              (isTermJourney
                                ? searchFilteredCard?.name.replace(/\,/g, '')
                                : searchFilteredCard?.name
                              )?.toLowerCase(),
                            )
                        : card,
                    )
                  }
                  renderItem={({item: card, i}) => {
                    return (
                      <TouchableOpacity
                        key={i}
                        onPress={() => {
                          cardClickHandler(card);
                          setIsChevronDown(true);
                        }}
                        style={{width: '90%', alignSelf: 'center'}}>
                        <OptionCard
                          isDropDwonCard={true}
                          isActive={
                            state?.[title] &&
                            state?.[title].name !== undefined &&
                            card.name?.toLowerCase() ===
                              state?.[title].name?.toLowerCase()
                          }
                          key={i}
                          text={card.name}
                        />
                      </TouchableOpacity>
                    );
                  }}
                />
              </SafeAreaView>
            </Modal>
          )}
        </View>
      ) : (
        <View>
          <Skeleton type={'dropdown'} />
        </View>
      )}
    </View>
  );
};

export default DropDown;
