import React, {useMemo} from 'react';
import {View, Image} from 'react-native';
import {SvgUri} from 'react-native-svg';
import createStyles from './HeaderV2Style';

const HeaderV2 = props => {
  const {homeJsonData} = props;
  const style = useMemo(() => createStyles(), []);

  return (
    <View style={style.container}>
      <View>
        {homeJsonData?.jsonData?.homeLogo?.imageUrl.includes('svg') ? (
          <SvgUri {...style.logo} uri={homeJsonData?.jsonData?.homeLogo?.imageUrl} />
        ) : (
          <Image
            resizeMode="contain"
            style={style.logo}
            source={{uri: homeJsonData?.jsonData?.homeLogo?.imageUrl}}
          />
        )}
      </View>
    </View>
  );
};

export default React.memo(HeaderV2);

