import React, {useMemo, useCallback, useRef, useEffect} from 'react';
import {View, Text, Image, Dimensions, Animated} from 'react-native';
import createStyles from './OurPartnersV2Style';

const {width: SCREEN_WIDTH} = Dimensions.get('window');

const OurPartnersV2 = props => {
  const {insurencesPartner} = props;
  const style = useMemo(() => createStyles(), []);
  const logoBoxWidth = (SCREEN_WIDTH - 60) / 4; // 4 logos per column, compact size
  const logoBoxSpacing = 8;
  const scrollX1 = useRef(new Animated.Value(0)).current;
  const scrollAnimation = useRef(null);

  // Organize data into single row (all partners in one row)
  const organizedColumns = useMemo(() => {
    if (!insurencesPartner || insurencesPartner.length === 0) {
      return [];
    }
    const columns = [];
    for (let i = 0; i < insurencesPartner.length; i++) {
      // Each column contains 1 logo (single row)
      columns.push({
        top: insurencesPartner[i],
      });
    }
    // Duplicate columns for seamless scrolling
    return [...columns, ...columns, ...columns];
  }, [insurencesPartner]);

  const columnWidth = logoBoxWidth + logoBoxSpacing;
  const originalColumnsCount = useMemo(() => {
    if (!insurencesPartner || insurencesPartner.length === 0) {
      return 0;
    }
    return insurencesPartner.length;
  }, [insurencesPartner]);
  const scrollLimit = originalColumnsCount * columnWidth;

  // Auto-scroll animation using Animated.View with transform
  useEffect(() => {
    if (!insurencesPartner || insurencesPartner.length === 0 || organizedColumns.length === 0) {
      return;
    }

    // Start auto-scrolling after a short delay
    const timer = setTimeout(() => {
      console.log()
      // Reset to 0 first
      scrollX1.setValue(0);

      // Create looping animation
      const animate1 = () => {
        scrollAnimation.current = Animated.loop(
          Animated.sequence([
            Animated.timing(scrollX1, {
              toValue: scrollLimit,
              duration: scrollLimit * 15, // Adjust speed: higher duration = slower
              useNativeDriver: true,
            }),
            Animated.timing(scrollX1, {
              toValue: 0,
              duration: 0, // Instant reset for seamless loop
              useNativeDriver: true,
            }),
          ]),
        );
        scrollAnimation.current.start();
      };

      animate1();
    }, 500);

    return () => {
      clearTimeout(timer);
      if (scrollAnimation.current) {
        scrollAnimation.current.stop();
      }
    };
  }, [insurencesPartner, organizedColumns, scrollLimit, scrollX1]);

  const renderColumn = useCallback(
    (column, index) => {
      return (
        <View key={`column-${index}`} style={[style.columnContainer, {width: logoBoxWidth}]}>
          {/* Top logo */}
          {column.top && (
            <View style={[style.partnerContainer, {width: logoBoxWidth}]}>
              <View style={style.logoBox}>
                <Image
                  resizeMode="contain"
                  style={style.partnerLogo}
                  source={{uri: column.top?.url}}
                />
              </View>
            </View>
          )}
          {/* Bottom logo */}
          {column.bottom && (
            <View style={[style.partnerContainer, style.partnerContainerBottom, {width: logoBoxWidth}]}>
              <View style={style.logoBox}>
                <Image
                  resizeMode="contain"
                  style={style.partnerLogo}
                  source={{uri: column.bottom?.url}}
                />
              </View>
            </View>
          )}
        </View>
      );
    },
    [style, logoBoxWidth],
  );

  if (!insurencesPartner || insurencesPartner.length === 0) {
    return null;
  }

  return (
    <View style={style.container}>
      <View style={style.sectionHeading}>
        <Text style={style.sectionHeadingText}>
          Our Partners from Across the Industry
        </Text>
      </View>
      <View style={style.scrollContainer} pointerEvents="box-none">
        <Animated.View
          style={[
            style.listContainer,
            {
              transform: [{translateX: Animated.multiply(scrollX1, -1)}],
            },
          ]}
          pointerEvents="none">
          {organizedColumns.map((column, index) => renderColumn(column, index))}
        </Animated.View>
      </View>
    </View>
  );
};

export default React.memo(OurPartnersV2);

