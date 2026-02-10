import React, { useMemo, useState } from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { indivisuallScreenQuetion } from '../quetionContainer/Reducer';

import createStyles from './style';
import getColors from '../../../utilities/Color';
import StorageUtils from '../../../utilities/StorageUtils';
import StorageKeys from '../../../utilities/keys/StorageKeys';
import RouteKeys, { TabKeys } from '../../../utilities/keys/RouteKeys';


const QuestionHeader = ({
  onBackHandler = () => {
    return false;
  },
  from = null,
  ...props
}) => {
  const Colors = getColors();
  const style = useMemo(() => createStyles(), []);
  // const [isDarkMode, setIsDarkMode] = useState();
  const navigator = useNavigation();
  const dispatch = useDispatch();
  const onLogoPress = async () => {
    navigator.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [
          {
            name: RouteKeys.PB_TABS,
          },
        ],
      })
  );
    StorageUtils.removeDataFromStorage(StorageKeys.UTM_PARAMS);
    dispatch(
      indivisuallScreenQuetion({
        currentIndex: 0,
        isBackButtonPressed: true,
        isSubmitHit: false,
        isError: false,
      }),
    );
  };

  return (
    <View style={style.questionHeaderContainer}>
      <View style={{flexDirection: 'row', gap: 10}}>
        <TouchableOpacity
          onPress={async () => {
            if (from !== RouteKeys.TALK_TO_EXPERT) {
              onBackHandler();
              dispatch(
                indivisuallScreenQuetion({ isContinueHit: 0, isContinueSubmit: 0 }),
              );
            } else {
              navigator.goBack();
            }
          }}>
          <Image
            style={[style.backLogo, { tintColor: Colors.IC_BLUE }]}
            source={require('../../../assets/v2/arrow-back.png')}
          />
        </TouchableOpacity>
        <View>
          {from !== RouteKeys.TALK_TO_EXPERT && (
            <TouchableOpacity
              onPress={() => {
                onLogoPress();
              }}>
              <Image
                style={style.pbHeaderIcon}
                source={
                  require('../../../assets/v2/policybazaar-ae-logo-header.png')
                }
              />
            </TouchableOpacity>
          )}
        </View>
      </View>

        <View>
          <TouchableOpacity
            onPress={() => {
              navigator.navigate(RouteKeys.TALK_TO_EXPERT);
            }}
            style={{
              borderWidth: 1,
              borderColor: Colors.IC_BLUE,
              borderRadius: 4,
              width: 30,
              height: 30,
              justifyContent: 'center',
              alignItems: 'center',
              marginRight: 10,
            }}
          >
            <MaterialIcons 
              name="phone-in-talk" 
              size={20} 
              color={Colors.IC_BLUE} 
            />
          </TouchableOpacity>
        </View>
    </View>
  );
};

export default QuestionHeader;
