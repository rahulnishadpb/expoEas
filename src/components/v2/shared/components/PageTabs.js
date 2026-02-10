import React, {useRef, useCallback} from 'react';
import {View, Text, TouchableOpacity, ScrollView} from 'react-native';
import createStyles from '../../queries/style';

const PageTabs = ({
  selectedTab,
  getBadgeCount,
  onTabPress,
  tabs,
  styleOverrides = {},
}) => {
  const style = createStyles();
  const scrollViewRef = useRef(null);
  const tabPositions = useRef({});

  const handleTabPress = useCallback((tab, index) => {
    onTabPress(tab);
    // Scroll to make the selected tab visible
    const position = tabPositions.current[index];
    if (scrollViewRef.current && position !== undefined) {
      scrollViewRef.current.scrollTo({
        x: Math.max(0, position - 50), // Offset to show some context
        animated: true,
      });
    }
  }, [onTabPress]);

  const handleTabLayout = useCallback((event, index) => {
    const {x} = event.nativeEvent.layout;
    tabPositions.current[index] = x;
  }, []);

  if (!tabs) {
    return null;
  }

  return (
    <View style={[style.tabContainer, styleOverrides.container]}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={style.tabScrollContent}
        style={style.tabScrollView}>
        {tabs.map((tab, index) => {
          const isActive = selectedTab.id === tab.id;
          const badgeCount = getBadgeCount(tab.id);

          return (
            <TouchableOpacity
              key={tab.id}
              onPress={() => handleTabPress(tab, index)}
              onLayout={(event) => handleTabLayout(event, index)}
              style={[
                style.tabButton,
                isActive && style.activeTabButton,
                styleOverrides.tab,
                isActive && styleOverrides.activeTab,
              ]}>
              <Text
                style={[
                  style.tabButtonText,
                  isActive && style.activeTabButtonText,
                  styleOverrides.tabText,
                  isActive && styleOverrides.activeTabText,
                ]}>
                {tab.label}
              </Text>
              <View style={[
                style.badge,
                isActive && style.activeBadge,
                styleOverrides.badge,
                isActive && styleOverrides.activeBadge,
              ]}>
                <Text style={[
                  style.badgeText,
                  isActive && style.activeBadgeText,
                  styleOverrides.badgeText,
                  isActive && styleOverrides.activeBadgeText,
                ]}>
                  {badgeCount}
                </Text>
              </View>
              {isActive && styleOverrides.activeTabUnderline && (
                <View style={styleOverrides.activeTabUnderline} />
              )}
              {!isActive && styleOverrides.inactiveTabUnderline && (
                <View style={styleOverrides.inactiveTabUnderline} />
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

export default PageTabs;
