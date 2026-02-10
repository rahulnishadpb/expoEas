import React, {useMemo, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Strings from '../../../../utilities/Strings';
import {useSelector} from 'react-redux';
import createStyles from './style';
import getColors from '../../../../utilities/Color';

const Filter = ({singleQuotes, planDetailsHandler, ...props}) => {
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  const [isShowFund, setIsShowFund] = useState(false);

  return (
    <View>
      {!isShowFund && (
        <View style={{width: '100%'}}>
          <ScrollView
            indicatorStyle={'black'}
            horizontal={true}
            key={`${singleQuotes.planId}_0`}
            showsHorizontalScrollIndicator={false}>
            <View style={{flexDirection: 'row'}}>
              {singleQuotes?.allocationStrategy?.map((allocation, index) => {
                return (
                  <View
                    key={allocation.id}
                    style={{width: Dimensions.get('screen').width * 0.3}}>
                    <LinearGradient
                      colors={['#D5FAF3', '#fff']}
                      start={{x: 0, y: 1.5}}
                      end={{x: 0, y: 0}}
                      style={style.gradientBackground}>
                      <TouchableOpacity
                        onPress={() => {
                          planDetailsHandler(singleQuotes);
                        }}>
                        <Text style={style.fundText}>
                          {Strings.FUND} {index + 1}
                        </Text>
                        <Text style={style.perText}>
                          {allocation?.allocationStrategy}%
                        </Text>
                      </TouchableOpacity>
                    </LinearGradient>
                  </View>
                );
              })}
            </View>
          </ScrollView>
        </View>
      )}
      {!singleQuotes?.allocationStrategy?.length &&
        !!singleQuotes?.features?.length && (
          <ScrollView
            indicatorStyle={'black'}
            horizontal={true}
            key={`${singleQuotes.planId}_1`}
            showsHorizontalScrollIndicator={false}>
            {singleQuotes?.features?.map((newfeatures, i) => {
              return (
                <View
                  key={newfeatures.id}
                  style={{width: Dimensions.get('screen').width * 0.3}}>
                  <LinearGradient
                    colors={['#D5FAF3', '#fff']}
                    start={{x: 0, y: 1.5}}
                    end={{x: 0, y: 0}}
                    style={style.gradientBackground}>
                    <TouchableOpacity
                      onPress={() => {
                        planDetailsHandler(singleQuotes);
                      }}>
                      <Text style={style.displayNameText}>
                        {newfeatures?.displayName}
                      </Text>
                    </TouchableOpacity>
                  </LinearGradient>
                </View>
              );
            })}
            <View style={{width: '30%'}}>
              <LinearGradient
                colors={['#D5FAF3', '#fff']}
                start={{x: 0, y: 1.5}}
                end={{x: 0, y: 0}}
                style={style.gradientBackground}>
                <TouchableOpacity
                  onPress={() => {
                    planDetailsHandler(singleQuotes);
                  }}>
                  <Text style={style.displayNameText}>
                    {Strings.MORE}
                  </Text>
                </TouchableOpacity>
              </LinearGradient>
            </View>
          </ScrollView>
        )}
    </View>
  );
};
export default Filter;
