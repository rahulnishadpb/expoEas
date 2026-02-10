import {
  Dimensions,
  Image,
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import React, {useEffect, useMemo, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';

import CustomTooltip from '../../../../common/tooltip/CustomTooltip';
import Icon from 'react-native-vector-icons/Feather';
import IntialHeader from '../../header/IntialHeader';
import Strings from '../../../../utilities/Strings';
import createStyles from './style';
import {fetchQuotes} from '../../../../../Actions';
import getColors from '../../../../utilities/Color';
import {submitAddOns} from './api/ridersAddOnsApiCall';

const {height, width} = Dimensions.get('window');

const RidersAddOns = ({
  enquiries,
  setIsShowAvailableRider,
  selectedRiderQuote,
  setSelectedRiderQuote,
  refUrl,
  enquiryId,
  countryProductId,
  ...props
}) => { 
   const style = useMemo(() => createStyles(), []);
  const [state, setState] = useState({});
  const [selectedCoverArray, setSelectedCoverArray] = useState([]);
  const [selectedCoverArrayId, setSelectedCoverArrayId] = useState(null);
  const [selectedCoverAmount, setSelectedCoverAmount] = useState({});
  const [isDropDwonShow, setIsDropDwonShow] = useState(false);
  const [selectedRiderQuoteAddons, setSelectedRiderQuoteAddons] = useState([]);
  const dispatch = useDispatch();
  const Colors = getColors();
  useEffect(() => {
    if (selectedRiderQuote?.addons) {
      let sequenceObj = {};
      selectedRiderQuote?.addons.map(addon => {
        if (addon.priority) {
          sequenceObj[addon.priority] = addon;
        }
      });
      console.log(selectedRiderQuote, 'selectedRiderQuote');
      Object.values(sequenceObj).length > 0
        ? setSelectedRiderQuoteAddons(Object.values(sequenceObj))
        : setSelectedRiderQuoteAddons(selectedRiderQuote?.addons);
    }
  }, [selectedRiderQuote?.addons?.length]);

  useEffect(() => {
    let newState = {...state};
    selectedRiderQuoteAddons?.map(addon => {
      newState = {
        ...newState,
        [addon.id]: addon.is_included || addon.is_selected,
      };
    });
    setState(newState);
  }, [selectedRiderQuoteAddons]);

  const onCheckBoxPressHandler = id => {
    console.warn({...state, [id]: !state[id]});
    setState({...state, [id]: !state[id]});
  };
  const onSubmitHandler = () => {
    let params = {};

    let newAddOns = [];
    if (countryProductId == 1) {
      newAddOns = [
        {
          addOnId: 1,
          cover: null,
          term: null,
        },
      ];
    }
    selectedRiderQuoteAddons?.map(addon => {
      if (!addon.is_included && state[addon.id]) {
        if (selectedCoverAmount[addon.id]) {
          newAddOns.push({
            addOnId: addon.id,
            cover: selectedCoverAmount[addon.id].cover,
            term: addon.term,
          });
        } else {
          newAddOns.push({
            addOnId: addon.id,
            cover: addon.cover,
            term: addon.term,
          });
        }
      }
    });
    params = {
      enquiryId: enquiryId,
      addOns: newAddOns,
    };

    submitAddOns(params, refUrl)
      .then(res => {
        let quoteParams = {enquiryId};
        dispatch(fetchQuotes({quoteParams, countryProductId, refUrl}));
        setIsShowAvailableRider(false);
      })
      .catch(err => {
        console.log(err);
      });
  };
  const RenderDropdown = ({...props}) => {
    const style = useMemo(() => createStyles(), []);
    return (
      <Modal>
        <SafeAreaView style={{flex: 1}}>
          <IntialHeader
            onBackHandler={() => {
              onCoverSelectHandler([], null);
            }}
          />
          <View style={style.container1}>
            {selectedCoverArray &&
              selectedCoverArray.map(singleCover => {
                return (
                  <TouchableOpacity
                    onPress={() => {
                      onCoverAmountSelectHandler(singleCover);
                    }}
                    style={style.coverContainer}>
                    <Text style={style.coverText}>{singleCover.name}</Text>
                  </TouchableOpacity>
                );
              })}
          </View>
        </SafeAreaView>
      </Modal>
    );
  };
  const onCoverSelectHandler = (cover, id = null) => {
    setSelectedCoverArray(cover);
    setSelectedCoverArrayId(id);
    setIsDropDwonShow(!isDropDwonShow);
  };
  const onCoverAmountSelectHandler = cover => {
    console.warn({[selectedCoverArrayId]: cover}, 'selectedCoverArrayId');
    setSelectedCoverAmount({
      ...selectedCoverAmount,
      [selectedCoverArrayId]: cover,
    });
    setIsDropDwonShow(!isDropDwonShow);
    onCheckBoxPressHandler(selectedCoverArrayId);
  };
  const addOnTextChangeHandler = addon => {
    let addonItemText = `AED ${addon.premium}`;
    let isTermJourney = +countryProductId == 5;
    let isIncluded = addon.is_included;
    let showPriceOnRequest =
      selectedRiderQuote?.referral?.isReferral == 1 ||
      selectedRiderQuote?.showPriceOnRequest == 1;

    if (parseInt(addon.premium) > 0 && !isIncluded) {
      if (isTermJourney && addon?.showPriceOnRequest == 1) {
        addonItemText = `On Request`;
      } else {
        addonItemText =
          isTermJourney && showPriceOnRequest
            ? `On Request`
            : `AED ${addon.premium}`;
      }
    } else if (showPriceOnRequest && parseInt(addon.premium) > 0) {
      addonItemText = `On Request`;
    } else if (addon?.showPriceOnRequest == 1 && parseInt(addon.premium) > 0) {
      addonItemText = `On Request`;
    } else if (
      isTermJourney &&
      !isIncluded &&
      selectedRiderQuote.planId == '1641'
    ) {
      // For Non term product and  planId == '1641'
      if (addon.is_selected) {
        addonItemText = 'Included';
      } else {
        addonItemText = `On Request`;
      }
    } else if (!isIncluded) {
      // For Non term product
      if (addon.is_selected) {
        addonItemText = 'Included';
      } else {
        addonItemText = `On Request`;
      }
    } else if (isIncluded) {
      addonItemText = 'Included';
    }
    return (
      <Text
        style={[
          style.coverText2,
          {
            textAlign: 'right',
            color: addonItemText == 'Included' ? Colors.GREEN : Colors.V2_Text,
          },
        ]}>
        {addonItemText}
      </Text>
    );
  };
  return (
    <View style={style.screen1}>
      <TouchableOpacity
        activeOpacity={1}
        style={style.backdrop}
        onPress={() => {
          setSelectedRiderQuote(null);
          setIsShowAvailableRider(false);
        }}
      />
      <View style={style.mainContainer}>
        <TouchableOpacity
          onPress={() => {
            setSelectedRiderQuote(null);
            setIsShowAvailableRider(false);
          }}>
          <Icon
            name="x"
            size={26}
            color={Colors.V2_Text}
            style={{marginRight: 6, alignSelf: 'flex-end'}}
          />
        </TouchableOpacity>
        <View style={style.headerContainer}>
          <Text style={style.headerText}>
            {countryProductId == 5 ? 'Available Rider(s)' : 'Available Addons'}
          </Text>
        </View>
        <View style={{height: parseInt(height * 0.5)}}>
          <ScrollView
            indicatorStyle={'black'}>
            <View style={{width: '98%'}}>
              {selectedRiderQuoteAddons
                ?.map(addon => {
                  if (
                    selectedCoverArrayId &&
                    selectedCoverArrayId == addon.id &&
                    selectedCoverAmount &&
                    selectedCoverAmount[addon.id]
                  ) {
                    return {
                      ...addon,
                      coverText: selectedCoverAmount[addon.id].name,
                      cover: selectedCoverAmount[addon.id].cover,
                    };
                  } else {
                    return {
                      ...addon,
                    };
                  }
                })
                .map(addon => {
                  return (
                    <View key={addon.name} style={style.singleRiderContainer}>
                      <View style={{marginRight: '2.5%', width: '10%'}}>
                        <TouchableOpacity
                          disabled={addon.is_included}
                          style={
                            !!state[addon.id]
                              ? [
                                  style.checkboxCheckedCricular,
                                  addon.is_included && {opacity: 0.6},
                                ]
                              : style.checkboxUncheckedCricular
                          }
                          onPress={() => {
                            onCheckBoxPressHandler(addon.id);
                          }}>
                          {!!state[addon.id] && (
                            <View>
                              <Text style={style.checkmark}>✓</Text>
                            </View>
                          )}
                        </TouchableOpacity>
                      </View>
                      <View style={{width: '70%'}}>
                        {addon?.covers?.length > 0 && (
                          <View style={{flexDirection: 'row'}}>
                            <View>
                              <Text style={style.coverText2}>
                                {addon.name}{' '}
                              </Text>
                            </View>
                            <TouchableOpacity
                              onPress={() => {
                                onCoverSelectHandler(addon.covers, addon.id);
                              }}
                              style={style.chevronContainer}>
                              <Text style={style.chevronText}>⌄</Text>
                            </TouchableOpacity>
                          </View>
                        )}

                        {addon.coverText ? (
                          <View style={{width: '80%'}}>
                            <Text style={style.coverText2}>
                              {addon?.covers?.length > 0
                                ? `Cover: ${addon.coverText}`
                                : `${addon.name} ${
                                    !addon.name.includes('Cover')
                                      ? 'Cover: '
                                      : ':'
                                  } ${addon.coverText}`}
                              {addon.term && ` Term ${addon.term} Years`}
                            </Text>
                          </View>
                        ) : (
                          <View
                            style={{
                              flexDirection: 'row',
                              alignItems: 'center',
                              width: '80%',
                            }}>
                            <Text style={style.coverText2}>
                              {addon?.covers?.length > 0
                                ? `Cover: ${addon.coverText}`
                                : `${addon.name}`}
                            </Text>
                            <CustomTooltip text={addon.tool_tip}>
                              <Image
                                style={style.informationIcon}
                                resizeMode="contain"
                                source={require('../../../../assets/v2/information.png')}
                              />
                            </CustomTooltip>
                          </View>
                        )}
                      </View>
                      <View style={{width: '20%'}}>
                        {addOnTextChangeHandler(addon)}
                      </View>
                    </View>
                  );
                })}
            </View>
            {isDropDwonShow && <RenderDropdown />}
          </ScrollView>
          <TouchableOpacity
            onPress={() => {
              onSubmitHandler();
            }}
            style={style.button}>
            <Text style={style.buttonText}>{Strings.SUBMIT}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default RidersAddOns;
