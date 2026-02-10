import {View, Text, TouchableOpacity} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import React, {useEffect, useMemo, useState} from 'react';
import FiltersCheckBox from '../filterscheckbox/FiltersCheckBox';
import {subTpaEnquiry} from '../api/subTpaApiCall';
import {useSelector} from 'react-redux';
import createStyles from './style';
import Strings from '../../../../utilities/Strings';
import getColors from '../../../../utilities/Color';
const SubTpa = ({
  subTpaModalHandler,
  subTpaDropdownArray,
  refUrl,
  enquiries,
  singleQuotes,
  subTpaSelectionHandler,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  const [selectedSubTpa, setSelectedSubTpa] = useState(null);

  useEffect(() => {
    console.warn(props.selectedSubTpa);
    if (props.selectedSubTpa?.subTpaId) {
      setSelectedSubTpa({id: props.selectedSubTpa?.subTpaId});
    }
  }, [props.selectedSubTpa]);

  const paymentButtonHandler = () => {
    let params = null;
    let newEnquiries = enquiries.enquiries.find(singleEnquiries => {
      return singleEnquiries.enquiryType == 'PARENT_ENQUIRY';
    });
    if (newEnquiries && singleQuotes) {
      params = {
        countryProductId: newEnquiries.countryProductId,
        [`${singleQuotes.planId}subTpaDD`]: {
          dataType: 2,
          value: selectedSubTpa.id,
        },
      };
    }
    if (params) {
      subTpaEnquiry(newEnquiries.enquiryId, params, refUrl)
        .then(res => {
          subTpaSelectionHandler({
            planId: singleQuotes.planId,
            subTpaId: selectedSubTpa?.id,
            name: selectedSubTpa?.name,
          });
          subTpaModalHandler();
        })
        .catch(err => {
          console.log(err, 'error at Copay.js');
        });
    }
  };
  const onPressSubTpaHandler = singleSubTpa => {
    setSelectedSubTpa(singleSubTpa);
  };
  return (
    <SafeAreaView style={{flex: 1}}>
      <TouchableOpacity
        activeOpacity={1}
        style={[style.backdrop, {flex: 1}]}
        onPress={() => subTpaModalHandler()}
      />
      <View style={style.container}>
        <View style={style.headerContainer}>
          <View>
            <Text style={style.selectText}>{Strings.SELECT_NETWORK}</Text>
          </View>
          <TouchableOpacity onPress={() => subTpaModalHandler()}>
            <Text style={style.selectText}>✖</Text>
          </TouchableOpacity>
        </View>

        {subTpaDropdownArray.map(singleSubTpa => {
          console.log(singleSubTpa, 'singleSubTpa');
          return (
            <TouchableOpacity
              onPress={() => {
                onPressSubTpaHandler(singleSubTpa);
              }}
              key={singleSubTpa.copaymentGroupId}
              style={style.insurerCardCompare}>
              <View>
                <FiltersCheckBox
                  getValue={value => {
                    if (value) {
                      onPressSubTpaHandler(singleSubTpa);
                    }
                  }}
                  value={selectedSubTpa?.id === singleSubTpa.id}
                  isCircular={true}
                />
              </View>
              <View
                style={{
                  width: '55%',
                  flexWrap: 'wrap',
                  flexDirection: 'row',
                  marginLeft: '2.5%',
                }}>
                <Text
                  style={
                    selectedSubTpa?.id === singleSubTpa.id
                      ? style.text2
                      : style.text1
                  }>
                  {singleSubTpa.name}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
        <View
          style={{width: '50%', alignSelf: 'center', marginVertical: '2.5%'}}>
          <TouchableOpacity
            onPress={() => {
              paymentButtonHandler();
            }}
            style={style.premiumButton}>
            <Text style={style.premiumValueText}>{Strings.SUBMIT_NOW}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SubTpa;
