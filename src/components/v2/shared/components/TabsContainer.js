import React, {useRef, useCallback, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
} from 'react-native';
import getColors from '../../../../utilities/Color';

const SCREEN_WIDTH = Dimensions.get('window').width;

/**
 * A reusable tabs container component
 *
 * @param {Object} props
 * @param {Array} props.tabs - Array of tab objects with {id, label} structure
 * @param {Object} props.selectedTab - Currently selected tab object
 * @param {Function} props.onTabPress - Callback function when tab is pressed
 * @param {boolean} props.showBadge - Whether to show badge counts (default: false)
 * @param {Function} props.getBadgeCount - Function to get badge count for a tab
 * @param {Object} props.styleOverrides - Custom style overrides
 * @param {string} props.variant - Tab style variant: 'underline' | 'pill' (default: 'underline')
 */
const TabsContainer = ({
  tabs = [],
  selectedTab,
  onTabPress,
  showBadge = false,
  getBadgeCount = () => 0,
  styleOverrides = {},
  variant = 'underline',
}) => {
  const Colors = getColors();
  const styles = createStyles(Colors, variant);
  const scrollViewRef = useRef(null);
  const tabPositionsRef = useRef({});
  const [containerWidth, setContainerWidth] = useState(SCREEN_WIDTH);

  // Store tab layout info
  const handleTabLayout = useCallback((event, tabId) => {
    const {x, width} = event.nativeEvent.layout;
    tabPositionsRef.current[tabId] = {x, width};
  }, []);

  // Handle container layout to get width
  const handleContainerLayout = useCallback(event => {
    const {width} = event.nativeEvent.layout;
    setContainerWidth(width);
  }, []);

  // Scroll to make tab fully visible and centered
  const scrollToTab = useCallback(
    tabId => {
      const tabPosition = tabPositionsRef.current[tabId];
      if (!tabPosition || !scrollViewRef.current) {
        return;
      }

      const {x, width} = tabPosition;
      // Calculate scroll position to center the tab
      const scrollX = x - containerWidth / 2 + width / 2;
      // Ensure we don't scroll to negative values
      const finalScrollX = Math.max(0, scrollX);

      scrollViewRef.current.scrollTo({
        x: finalScrollX,
        animated: true,
      });
    },
    [containerWidth],
  );

  // Handle tab press with scroll
  const handleTabPress = useCallback(
    tab => {
      scrollToTab(tab.id);
      onTabPress(tab);
    },
    [scrollToTab, onTabPress],
  );

  if (!tabs || tabs.length === 0) {
    return null;
  }

  return (
    <View
      style={[styles.container, styleOverrides.container]}
      onLayout={handleContainerLayout}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          styleOverrides.scrollContent,
        ]}>
        {tabs.map(tab => {
          const isActive = selectedTab?.id === tab.id;
          const badgeCount = showBadge ? getBadgeCount(tab.id) : null;

          return (
            <TouchableOpacity
              key={tab.id}
              onLayout={event => handleTabLayout(event, tab.id)}
              onPress={() => handleTabPress(tab)}
              style={[
                styles.tabButton,
                isActive && styles.activeTabButton,
                styleOverrides.tab,
                isActive && styleOverrides.activeTab,
              ]}>
              <Text
                style={[
                  styles.tabText,
                  isActive && styles.activeTabText,
                  styleOverrides.tabText,
                  isActive && styleOverrides.activeTabText,
                ]}>
                {tab.label}
              </Text>

              {showBadge && badgeCount !== null && (
                <View
                  style={[
                    styles.badge,
                    isActive && styles.activeBadge,
                    styleOverrides.badge,
                    isActive && styleOverrides.activeBadge,
                  ]}>
                  <Text
                    style={[
                      styles.badgeText,
                      isActive && styles.activeBadgeText,
                      styleOverrides.badgeText,
                      isActive && styleOverrides.activeBadgeText,
                    ]}>
                    {badgeCount}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const createStyles = (Colors, variant) => {
  const isUnderline = variant === 'underline';

  return StyleSheet.create({
    container: {
      backgroundColor: Colors.WHITE,
      paddingTop: 15,
      marginBottom: 6,
      borderBottomWidth: 1,
      borderBottomColor: Colors.LIGHT_BLUE_BORDER,
    },
    scrollContent: {
      paddingLeft: 20,
      paddingRight: 16,
      alignItems: 'flex-start',
    },
    tabButton: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingTop: 6,
      paddingBottom: 10,
      marginRight: 28,
      ...(isUnderline
        ? {
            borderBottomWidth: 2,
            borderBottomColor: Colors.TRANSPARENT,
          }
        : {
            paddingHorizontal: 16,
            borderWidth: 1,
            borderColor: Colors.LIGHT_BLUE_BORDER,
            borderRadius: 20,
          }),
    },
    activeTabButton: {
      ...(isUnderline
        ? {
            borderBottomColor: Colors.BLUE1,
          }
        : {
            borderColor: Colors.BLUE1,
            backgroundColor: Colors.BLUE7,
          }),
    },
    tabText: {
      fontSize: 15,
      fontWeight: '500',
      color: Colors.TAB_INACTIVE_TEXT,
    },
    activeTabText: {
      color: Colors.BLUE1,
      fontWeight: '600',
    },
    badge: {
      backgroundColor: Colors.WHITE1,
      borderRadius: 12,
      paddingHorizontal: 8,
      paddingVertical: 2,
      minWidth: 24,
      alignItems: 'flex-start',
      marginLeft: 8,
    },
    activeBadge: {
      backgroundColor: Colors.BLUE1,
    },
    badgeText: {
      fontSize: 12,
      fontWeight: '600',
      color: Colors.TAB_INACTIVE_TEXT,
    },
    activeBadgeText: {
      color: Colors.WHITE,
    },
  });
};

export default TabsContainer;
