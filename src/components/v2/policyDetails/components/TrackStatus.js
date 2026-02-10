import React, {useMemo} from 'react';
import {View, Text} from 'react-native';
import CustomImage from '../../../../common/v2/fields/customImage/CustomImage';
import Icons from '../../../../utilities/IconsV2';
import {DottedLine} from './DottedLine';
import createStyles from './style';

const TrackStatusItem = React.memo(({item, index, totalItems, activeCount}) => {
  const style = useMemo(() => createStyles(), []);
  const isActive = index < activeCount;
  const isPreviousStepActive = index > 0 && index - 1 < activeCount;
  const isLeftLineActive = isPreviousStepActive && isActive;
  const isNextStepActive = index + 1 < totalItems && index + 1 < activeCount;
  const isRightLineActive = isActive && isNextStepActive;
  return (
    <View style={style.containerStyle}>
      <View style={style.trackStatusItemRow}>
        {index !== 0 && (
          <View style={style.connectingLineLeft}>
            <DottedLine isActive={isLeftLineActive} />
          </View>
        )}
        <View style={{alignItems: 'center', justifyContent: 'center'}}>
          <CustomImage
            source={{
              uri: isActive
                ? Icons.IC_TRACK_STATUS_ICON
                : Icons.IC_TRACK_INACTIVESTATUS_ICON,
            }}
            style={style.trackStatusIcon}
            resizeMode="contain"
          />
        </View>
        {index < totalItems - 1 && (
          <View style={style.connectingLineRight}>
            <DottedLine isActive={isRightLineActive} />
          </View>
        )}
      </View>
      <Text
        style={
          isActive ? style.trackStatusText : style.trackStatusTextInactive
        }
        numberOfLines={2}>
        {item.statusName}
      </Text>
    </View>
  );
}, (prevProps, nextProps) => {
  return (
    prevProps.item.statusName === nextProps.item.statusName &&
    prevProps.index === nextProps.index &&
    prevProps.activeCount === nextProps.activeCount &&
    prevProps.itemWidth === nextProps.itemWidth
  );
});

TrackStatusItem.displayName = 'TrackStatusItem';

export const TrackStatus = ({items, activeCount = 1}) => {
  const style = useMemo(() => createStyles(), []);
  return (
    <View style={style.trackStatusWrapper}>
      <View style={style.trackStatusSection}>
        <View style={style.trackStatusContainer}>
          {items?.map((item, i, array) => (
            <TrackStatusItem
              key={`${item.statusName}-${i}`}
              item={item}
              index={i}
              totalItems={array.length}
              activeCount={activeCount}
            />
          ))}
        </View>
      </View>
    </View>
  );
};

export {TrackStatusItem};

