import React, { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { View, TouchableOpacity } from 'react-native';
import { CommonActions, useNavigation } from '@react-navigation/native';
import createStyles from './style';
import AppNav from '../../../../../../config/AppNav';
import URLUtils from '../../../../../../utilities/URLUtils';
import { SvgUri } from 'react-native-svg';
import { addFallBackPlan } from '../../store/reducers/enquiry.reducer';
import HeaderBackAndTitle from '../../../../header/HeaderBackAndTitle';
import Strings from '../../../../../../utilities/Strings';
import RouteKeys, { TabKeys } from '../../../../../../utilities/keys/RouteKeys';
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import getColors from '../../../../../../utilities/Color';

function Header() {
  const { screenFormData } = useSelector((state) => state.form);
  const styles = useMemo(() => createStyles(), []);
  const dispatch = useDispatch();
  const Colors = getColors();

  const { back } = screenFormData ?? {};

  const navigation = useNavigation();

  const backPressHandler = () => {
    dispatch(addFallBackPlan(null));
    screenFormData?.back?.config?.url &&
      URLUtils.validateDeepLinkingRedirection(
        navigation,
        AppNav,
        screenFormData?.back?.config?.url,
        false,
      );
  }

  if (back?.config?.url) {
    return (
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingRight: 16, alignItems: 'center' }}>
        <HeaderBackAndTitle
          title={Strings.PROPOSAL}
          onBackPress={backPressHandler}
        />
        <View>
          <TouchableOpacity
            onPress={() => {
              navigation.navigate(RouteKeys.TALK_TO_EXPERT);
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

    )
  } else {
    return (
      <View style={styles.headerContainer}>
        <View style={styles.container}>
          <View style={styles.headerContent}>
            <View style={styles.titleContainer}>
              <TouchableOpacity onPress={() => navigation.dispatch(
                CommonActions.reset({
                  index: 0,
                  routes: [
                    {
                      name: RouteKeys.PB_TABS,
                    },
                  ],
                })
              )}>
                <SvgUri
                  style={styles.logoImage}
                  uri={'https://cdn.policybazaar.ae/common/images/logo.svg'}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    );
  }

}

export default Header;
