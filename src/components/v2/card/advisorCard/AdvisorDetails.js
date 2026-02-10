import React, {useMemo, useCallback} from 'react';
import {View, Text, Image, FlatList} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useNavigation} from '@react-navigation/native';
import {SvgUri} from 'react-native-svg';
import Strings from '../../../../utilities/Strings';
import DateTimeUtils, {TIME_FORMAT7, TIME_FORMAT16} from '../../../../utilities/DateTimeUtils';
import createStyles from './style';
import Icons from '../../../../utilities/IconsV2';
import getColors from '../../../../utilities/Color';
import HeaderBackAndTitle from '../../header/HeaderBackAndTitle';

// ===== CONSTANTS =====
const SAFE_AREA_EDGES = ['top'];
const EMPTY_OBJECT = {};
const FALLBACK_CONTENT = '-';
const PROFILE_IMAGE_SOURCE = {uri: Icons.IC_MALE};
const STAR_ICON_URI = Icons.IC_STAR2;

// Convert seconds to human readable format
const formatDuration = (seconds) => {
  const num = Number(seconds);
  if (!num || isNaN(num) || num <= 0) return '0 secs';
  
  const h = Math.floor(num / 3600);
  const m = Math.floor((num % 3600) / 60);
  const s = Math.floor(num % 60);

  const parts = [];
  if (h > 0) parts.push(`${h} ${h === 1 ? 'hr' : 'hrs'}`);
  if (m > 0) parts.push(`${m} ${m === 1 ? 'min' : 'mins'}`);
  if (s > 0 || parts.length === 0) parts.push(`${s} ${s === 1 ? 'sec' : 'secs'}`);
  
  return parts.join(' ');
};

// ===== CHILD COMPONENTS =====

// AgentProfile component
const AgentProfile = React.memo(({agentName}) => {
  const style = createStyles();
  
  return (
    <View style={style.profileSection}>
      <View style={style.profileImageContainer}>
        <View style={style.profileImageRing}>
          <View style={style.profileImgWrapper}>
            <Image style={style.profileImg} source={PROFILE_IMAGE_SOURCE} />
          </View>
        </View>
      </View>
      {agentName ? <Text style={style.adText}>{agentName}</Text> : null}
    </View>
  );
});

// VerificationBadge component
const VerificationBadge = React.memo(() => {
  const style = createStyles();
  
  return (
    <View style={style.headingSection}>
      <SvgUri {...style.icons2} uri={STAR_ICON_URI} />
      <Text style={style.spokeText}>{Strings.SPOKE_LINE_TEXT}</Text>
      <SvgUri {...style.icons2} uri={STAR_ICON_URI} />
    </View>
  );
});

// Row accent colors for visual distinction
const ROW_ACCENT_COLORS = ['#4F46E5', '#0EA5E9', '#10B981', '#F59E0B', '#EC4899'];

// TableRow component
const TableRow = React.memo(({iconUrl, label, content, isLast, index}) => {
  const style = createStyles();
  const accentColor = ROW_ACCENT_COLORS[index % ROW_ACCENT_COLORS.length];
  
  return (
    <View style={[style.tableRow, isLast && style.tableRowLast]}>
      <View style={[style.tableRowAccent, {backgroundColor: accentColor}]} />
      <View style={style.tableRowContent}>
        <View style={style.tableRowLeft}>
          <View style={[style.tableIconWrapper, {backgroundColor: `${accentColor}15`}]}>
            <Image style={style.tableIcon} source={{uri: iconUrl}} />
          </View>
          <Text style={style.tableLabel}>{label}</Text>
        </View>
        <Text style={style.tableContent}>{content}</Text>
      </View>
    </View>
  );
});

// DetailsTable component
const DetailsTable = React.memo(({items, wideItem}) => {
  const style = createStyles();
  const allItems = wideItem ? [...items, wideItem] : items;
  
  return (
    <View style={style.tableWrapper}>
      <View style={style.tableHeader}>
        <Text style={style.tableHeaderText}>Details</Text>
      </View>
      <View style={style.tableContainer}>
        {allItems.map((item, index) => (
          <TableRow
            key={item.id}
            iconUrl={item.iconUrl}
            label={item.label}
            content={item.content}
            index={index}
            isLast={index === allItems.length - 1}
          />
        ))}
      </View>
    </View>
  );
});

const AdvisorDetails = ({route}) => {
  const navigation = useNavigation();
  const Colors = getColors();
  const style = useMemo(() => createStyles(), []);
  
  // Route params
  const {item = EMPTY_OBJECT, productName: PRODUCT_NAME = EMPTY_OBJECT} = route?.params || EMPTY_OBJECT;
  const {countryProductId, employeeId, date, isCall, duration, agentName} = item;

  const handleGoBack = useCallback(() => navigation.goBack(), [navigation]);

  // Grid items
  const gridItems = useMemo(() => {
    const productInfo = PRODUCT_NAME[countryProductId] || EMPTY_OBJECT;
    const formattedDate = DateTimeUtils.formatTime(date, TIME_FORMAT16);
    const formattedTime = DateTimeUtils.formatTime(date, TIME_FORMAT7);
    
    return [
      {id: 1, iconUrl: productInfo.icon, label: Strings.PRODUCT, content: productInfo.label || FALLBACK_CONTENT},
      {id: 2, iconUrl: Icons.IC_USERID, label: Strings.ADVISOR_ID, content: employeeId || FALLBACK_CONTENT},
      {id: 3, iconUrl: Icons.IC_CALENDER, label: Strings.DATE, content: formattedDate || FALLBACK_CONTENT},
      {id: 4, iconUrl: Icons.IC_HOURGLASS, label: Strings.TIME, content: formattedTime || FALLBACK_CONTENT},
    ];
  }, [PRODUCT_NAME, countryProductId, employeeId, date]);

  // Wide item (call duration)
  const wideItem = useMemo(() => {
    if (!isCall) return null;
    return {id: 5, iconUrl: Icons.IC_PHONE_CALL, label: Strings.CALL_DURATION, content: formatDuration(duration)};
  }, [isCall, duration]);

  const safeAreaStyle = useMemo(() => ({flex: 1, backgroundColor: Colors.WHITE}), [Colors.WHITE]);

  return (
    <SafeAreaView style={safeAreaStyle} edges={SAFE_AREA_EDGES}>
      <View style={style.screenContainer}>
        <HeaderBackAndTitle title={Strings.ADVISOR_DETAILS} onBackPress={handleGoBack} />
        <FlatList
          data={[]}
          renderItem={null}
          ListHeaderComponent={
            <View style={style.listHeaderContainer}>
              <AgentProfile agentName={agentName} />
              <VerificationBadge />
              <DetailsTable items={gridItems} wideItem={wideItem} />
            </View>
          }
          contentContainerStyle={style.detailsSection}
          showsVerticalScrollIndicator={false}
          bounces={false}
        />
      </View>
    </SafeAreaView>
  );
};

export default React.memo(AdvisorDetails);
