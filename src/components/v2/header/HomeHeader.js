import React, { useMemo } from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSelector } from 'react-redux';

import createStyles from './style';
import getColors from '../../../utilities/Color';
import { SvgUri } from 'react-native-svg';
import RouteKeys from '../../../utilities/keys/RouteKeys';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';


const HomeHeader = props => {
    const { homeJsonData } = props;
    const Colors = getColors();
    const myaccountState = useSelector(state => state.myaccount);
    const style = useMemo(() => createStyles(), [myaccountState.isDarkMode]);
    const navigator = useNavigation();

    const handleNotificationPress = () => {
      navigator.navigate(RouteKeys.NOTIFICATION_HISTORY);
    };
  
    return (
        <View style={style.homeThemeContainer1}>
            <View>
                {homeJsonData?.jsonData?.homeLogo?.imageUrl.includes('svg') ? (
                    <SvgUri {...style.homelogo} uri={homeJsonData?.jsonData?.homeLogo?.imageUrl} />
                ) : (
                    <Image
                        resizeMode="contain"
                        style={style.homelogo}
                        source={{uri: homeJsonData?.jsonData?.homeLogo?.imageUrl}}
                    />
                )}
            </View>
            <View style={style.homeThemeIconSecton}>
                <TouchableOpacity onPress={handleNotificationPress}>
                    <View style={style.bellIconContainer}>
                        <MaterialIcons 
                            name="notifications"
                            size={25}
                            color={Colors.BLACK}
                        />
                    </View>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default HomeHeader;
