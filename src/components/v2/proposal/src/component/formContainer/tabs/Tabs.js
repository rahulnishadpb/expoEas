import React, { useMemo } from 'react';
import { ScrollView, Text, TouchableOpacity, View, Image } from 'react-native';
import { useSelector } from 'react-redux';
import createStyles from './style';

const Tabs = ({ tabs, handleStepChange }) => {

  const styles = useMemo(() => createStyles(), []);


  const handleClick = (enquiryId, id, stepId) => {
    let activeTabId = tabs.find(item => item.isActive)?.id;
    if (activeTabId > id) {
      handleStepChange(enquiryId, stepId);
    } else {
      handleStepChange(enquiryId, stepId, { runValidation: true });
    }
  };

  return (
    <View style={styles.scrollableTabs}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsWrapper}>
        {tabs.length > 0 &&
          tabs.map(tab => (
            <TouchableOpacity
              key={`${tab.stepId}${tab.name}`}
              disabled={tab.isDisable}
              style={[
                styles.tabButton,
                tab.error && styles.invalidTab,
                tab.isActive && !tab.error && styles.activeTab,
              ]}
              onPress={() => handleClick(tab.enquiryId, tab.id, tab.stepId)}
            >
              <Text style={[
                styles.tabText,
                tab.error && styles.invalidTabText,
                tab.isActive && !tab.error && styles.activeTabText,
              ]}>
                {tab.name}
              </Text>
            </TouchableOpacity>
          ))}
      </ScrollView>
    </View>
  );
};

export default Tabs;
