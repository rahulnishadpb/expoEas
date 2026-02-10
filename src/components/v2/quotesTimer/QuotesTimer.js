import { View, Text } from 'react-native';
import React, { useMemo, useState } from 'react';
import style from './style';
import LinearGradient from 'react-native-linear-gradient';
import FastImage from '@d11/react-native-fast-image';
import { useEffect } from 'react';
import moment from 'moment';
import { useSelector } from 'react-redux';
import createStyles from './style';
import { padding } from '../../../utilities/Style';
import { CdnUrl } from '../../../api/Configs';

const formatTime = timeInSeconds => {
  const days = Math.floor(timeInSeconds / (3600 * 24));
  const hours = Math.floor((timeInSeconds % (3600 * 24)) / 3600);
  const minutes = Math.floor((timeInSeconds % 3600) / 60);
  const seconds = timeInSeconds % 60;

  const formattedDays = days.toString().padStart(2, '0');
  const formattedHours = hours.toString().padStart(2, '0');
  const formattedMinutes = minutes.toString().padStart(2, '0');
  const formattedSeconds = seconds.toString().padStart(2, '0');

  if (days > 0) {
    return `${formattedDays}d ${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
  } else {
    return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
  }
};
const QuotesTimer = ({
  timerInfo,
  onTimerStart = () => { },
  onTimerEnds = () => { },
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const [timeInSeconds, setTimeInSeconds] = useState(null);
  useEffect(() => {
    if (timerInfo) {
      const validFrom = moment().toISOString();
      const validTill = moment(timerInfo.validTill);
      let interval = null;
      const timeDifferenceInSeconds = validTill.diff(validFrom, 'seconds');

      console.log(
        validFrom,
        'Time difference in seconds:',
        timeDifferenceInSeconds,
        validTill,
      );
      if (timeInSeconds === null) {
        setTimeInSeconds(timeDifferenceInSeconds);
      }
      interval = setInterval(() => {
        setTimeInSeconds(prevTimeInSeconds => {
          const newTime = prevTimeInSeconds - 1;
          if (newTime <= 0) {
            clearInterval(interval);
            return 0;
          }
          return newTime;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timerInfo?.validTill]);
  useEffect(() => {
    if (timeInSeconds === 0) {
      onTimerEnds();
    }
  }, [timeInSeconds]);

  if (timeInSeconds > 0) {
    return (
      <View style={style.mainContainer}>
        <View style={{ width: '100%' }}>
          <LinearGradient
            colors={['#eff8f1', '#fff']}
            start={{ x: 0, y: 0 }} // Start gradient from the top (90deg)
            end={{ x: 1, y: 0 }} // End gradient at the bottom
            locations={[0.5, 0.96]} // Color stop positions: 50% and 96%
            style={{
              flexDirection: 'row',
              width: '95%',
              ...padding('1.5%', '2.5%'),
              justifyContent: 'space-between',
              alignItems: 'center',
              borderRadius: 5,
              paddingVertical: '0.5%',
            }}>
            <View style={{ marginHorizontal: '2.5%', width: '60%' }}>
              <Text style={style.countDown2}>{timerInfo.description}</Text>
            </View>

            <View
              style={style.borderSection}>
              <View>
                <LinearGradient
                  colors={['#fff', '#4291f5']}
                  start={{ x: 0, y: 0 }} // Start gradient from the top (90deg)
                  end={{ x: 1, y: 0 }} // End gradient at the bottom
                  locations={[0, 0.35]} // Color stop positions: 0% and 35%
                  style={style.gradient}
                />
              </View>
              <View
                style={{
                  flexDirection: 'row',
                  padding: 2,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <View>
                  <FastImage
                    source={{
                      uri: `${CdnUrl()}/quote/new/src/assets/images/Timer-bluePB.gif`,
                    }}
                    style={{ width: 30, height: 30 }}
                    resizeMode={FastImage.resizeMode.contain}
                  />
                </View>
                <View>
                  <Text style={style.countDown1}>After</Text>
                  <Text style={style.countDown}>
                    {formatTime(timeInSeconds)}
                  </Text>
                </View>
              </View>

              <View>
                <LinearGradient
                  colors={['#fff', '#4291f5']}
                  start={{ x: 0, y: 0 }} // Start gradient from the top (90deg)
                  end={{ x: 1, y: 0 }} // End gradient at the bottom
                  locations={[0, 0.35]} // Color stop positions: 0% and 35%
                  style={style.gradient}
                />
              </View>
            </View>
          </LinearGradient>
        </View>
      </View>
    );
  }
};

export default QuotesTimer;
