import {
  Alert,
  FlatList,
  Image,
  Text,
  View,
} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import ButtonsCheckout from '../../../common/v2/button/ButtonsCheckout';
import Clipboard from '@react-native-clipboard/clipboard';
import Icons from '../../../utilities/IconsV2';
import IntialHeader from '../header/IntialHeader';
import {My_Account_Base_Url} from '../../../utilities/Url';
import Strings from '../../../utilities/Strings';
import createStyles from './style';
import {getAllVoucher} from './api/rewardsApiCall';
import getColors from '../../../utilities/Color';
import moment from 'moment';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import Loader from '../../../common/v2/loader/Loader';

const fetchRewardsData = async () => {
  try {
    const refererURL = My_Account_Base_Url;
    return await getAllVoucher(refererURL);
  } catch (error) {
    console.log(error);
  }
};

const Card = ({rewardsData, data}) => {
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  const StatusMapTOLable = {
    Valid: {label: 'Valid', colorCode: Colors.GREEN},
    VALID: {label: 'Valid', colorCode: Colors.GREEN},
    Active: {label: 'Valid', colorCode: Colors.GREEN},
    ACTIVE: {label: 'Valid', colorCode: Colors.GREEN},
    Redeemed: {label: 'Redeemed', colorCode: Colors.RED},
    REDEEMED: {label: 'Redeemed', colorCode: Colors.RED},
    Expired: {label: 'Expired', colorCode: Colors.DISABLE_GRAY},
    EXPIRED: {label: 'Expired', colorCode: Colors.DISABLE_GRAY},
  };
  const statusTextColor = {
    Valid: Colors.GREEN,
    Redeemed: Colors.RED,
    Expired: Colors.V2_Text,
  };

  const handleCopy = voucherCode => {
    Clipboard.setString(voucherCode);
    Alert.alert(
      'Copied!',
      `Voucher code "${voucherCode}" copied to clipboard.`,
    );
  };

  return (
    <View style={style.card}>
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          width: '100%',
          justifyContent: 'space-between',
        }}>
        {rewardsData.columns.map(column => {
          if (column.key === 'actions') {
            return (
              <ButtonsCheckout
                key={column.key}
                disabled={
                  moment(data.validity).isBefore(new Date()) ||
                  data.status.toLowerCase() !== 'valid'
                }
                title={'Copy'}
                onPress={() => handleCopy(data.voucher_code)}
              />
            );
          }
          console.log(
            StatusMapTOLable[data[column.key]],
            ' StatusMapTOLable[data[column.key]]',
            data[column.key],
          );
          return (
            <View key={column.key} style={{width: '45%'}}>
              <Text style={style.key}>{column.title}</Text>
              {column.key === 'validity' ? (
                <Text style={style.value}>
                  {moment(data[column.key]).format('DD MMM YYYY')}
                </Text>
              ) : (
                <Text
                  style={[
                    style.value,
                    {
                      color:
                        StatusMapTOLable[data[column.key]]?.colorCode ||
                        Colors.GRAY_TEXT,
                    },
                  ]}>
                  {StatusMapTOLable[data[column.key]]?.label ||
                    data[column.key]}
                </Text>
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
};

const NoDataCard = ({style, Colors}) => {
  return (
    <View style={style.noDataCard}>
      <Image
        resizeMode="contain"
        style={style.img}
        source={{
          uri: Icons.IC_CLOSED_QUERY,
        }}
      />
      <Text style={style.noDataText}>{Strings.NO_VOUCHER_}</Text>
    </View>
  );
};

const Rewards = () => {
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  const navigator = useNavigation();

  const [rewardsData, setRewardsData] = useState({
    title: 'Rewards',
    columns: [],
    rows: [],
  });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    if (loading) return;

    setLoading(true);
    try {
      const newData = await fetchRewardsData(page);
      setRewardsData(newData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const loadMoreData = async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    try {
      const newData = {...rewardsData};
      const rowsData = [...newData.rows];
      setRewardsData(prevState => ({
        ...prevState,
        columns: newData.columns,
        rows: [...rowsData.splice(0, page * 3)], // Append new data
      }));
      setPage(page + 1);

      if (rowsData.length === 0) {
        setHasMore(false); // No more data
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={style.container}>
      <IntialHeader
        onBackHandler={() => navigator.goBack()}
        adjacentTitle={rewardsData?.title}
      />

      <FlatList
        contentContainerStyle={{
          flexGrow: 1,
          padding: 16,
          justifyContent: rewardsData?.rows?.length ? 'flex-start' : 'center',
          alignItems: 'center',
        }}
        ListEmptyComponent={
          loading ? null : <NoDataCard style={style} Colors={Colors} />
        }
        keyExtractor={item => item.id}
        data={rewardsData?.rows}
        renderItem={({item}) => (
          <Card rewardsData={rewardsData} data={item} Colors={Colors} />
        )}
        onEndReached={loadMoreData} // Load more data when reaching bottom
        onEndReachedThreshold={0.5} // Trigger when 50% from the bottom
        ListFooterComponent={
          loading ? (
            <Loader/>
          ) : null
        } // Show loader when fetching
      />
    </SafeAreaView>
  );
};

export default Rewards;
