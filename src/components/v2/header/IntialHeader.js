import React, {useMemo} from 'react';
import {Text, View, Image, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import createStyles from './style';
import {useDispatch, useSelector} from 'react-redux';
import getColors from '../../../utilities/Color';
import {myAccountQuestion} from '../myAccount/Reducer';
import {quoteScreenQuestion} from '../../../../Reducer';
import {indivisuallScreenQuetion} from '../quetionContainer/Reducer';
import Icons from '../../../utilities/IconsV2';

const IntialHeader = ({
  adjacentTitle = null,
  orientationEnabled = false,
  from = null,
  ...props
}) => {
  const myQuoteState = useSelector(state => state.QuotesPageReducer);
  const style = useMemo(() => createStyles(), []);
  const navigator = useNavigation();
  const Colors = getColors();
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

  const onBackHandler = () => {
    const handleBackNavigation = () => {
      if (props.onBackHandler) {
        props.onBackHandler();
      } else {
        navigator.goBack();
      }
    };

    handleBackNavigation();
    dispatcher({isUserChangedOrientation: false});
  };
  console.log(props);
  const changeToOrientationHandler = ({isUserChangedOrientation = false}) => {
    if (isUserChangedOrientation) {
      dispatcher({isUserChangedOrientation});
    }
    // Orientation control removed
  };
  return (
    <View style={style.initalHeaderContainer}>
      <View
        style={[
          {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'flex-start',
          },
          props.backgroundColor && {backgroundColor: props.backgroundColor},
        ]}>
        <TouchableOpacity onPress={() => onBackHandler()}>
          <Image
            style={[style.backLogo, {tintColor: Colors.IC_BLUE}]}
            source={Icons.IC_CLOSE_BLACK}
          />
        </TouchableOpacity>
        {adjacentTitle && (
          <View>
            <Text style={style.adjacentTitle}>{adjacentTitle}</Text>
          </View>
        )}
      </View>
      {orientationEnabled && (
        <TouchableOpacity
          onPress={() => {
            changeToOrientationHandler({isUserChangedOrientation: true});
          }}>
          <Image
            style={[
              myQuoteState.orientation === 'PORTRAIT'
                ? {width: 25, height: 25}
                : {width: 28, height: 28},
            ]}
            source={
              myQuoteState.orientation === 'PORTRAIT'
                ? Icons.IC_ROTATE
                : Icons.IC_ROTATE_PORTRATE
            }
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default IntialHeader;
