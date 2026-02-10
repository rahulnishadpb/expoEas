import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Feather';
import PlanHeader from './PlanHeader';

const PlanDetailsModal = ({ quote, showHideDetails }) => {
  const [openIndex, setOpenIndex] = useState([]);
  const [flatListData, setFlatListData] = useState([]);

  const prepareFlatListData = useCallback(() => {
    if (!quote?.tabs?.length) {
      setFlatListData([]);
      return;
    }

    const data = [];
    // Open first accordion by default
    let firstAccordionId = null;

    quote.tabs.forEach((tab, tabIndex) => {
      if (tab.content && Array.isArray(tab.content)) {
        tab.content.forEach(({ subGroups, name }, subGroupIndex) => {
          const id = `${tabIndex}-${subGroupIndex}`;
          if (!firstAccordionId) {
            firstAccordionId = id;
          }
          data.push({
            id,
            tabIndex,
            subGroupIndex,
            name,
            subGroups,
            type: 'accordion',
          });
        });
      }
    });

    setFlatListData(data);
    // Open first accordion by default
    if (firstAccordionId) {
      setOpenIndex([firstAccordionId]);
    }
  }, [quote]);

  useEffect(() => {
    prepareFlatListData();
  }, [prepareFlatListData]);

  const handleIndex = useCallback((index) => {
    setOpenIndex(prevOpenIndex =>
      prevOpenIndex.includes(index)
        ? prevOpenIndex.filter(i => i !== index)
        : [...prevOpenIndex, index]
    );
  }, []);

  const renderFeatures = useCallback((features, subGroupIndex) => {
    if (!features || !Array.isArray(features)) {return null;}

    return features.map((feature, featureIndex) => (
      <View key={`${subGroupIndex}-${featureIndex}`} style={styles.featureItem}>
        <Text style={styles.featureKey}>{feature?.key}</Text>
        <Text style={styles.featureValue}>{feature.value}</Text>
      </View>
    ));
  }, []);

  const renderSubGroups = useCallback((subGroups, parentName) => {
    if (!subGroups || !Array.isArray(subGroups)) {return null;}

    return subGroups.map((subGroup, i) => (
      <View key={`${parentName}-${i}`} style={styles.accordionBody}>
        {subGroup.name ? <Text style={styles.subGroupName}>{subGroup.name}</Text> : null}
        {renderFeatures(subGroup.features, i)}
        {subGroup.value && (
          <Text style={styles.subGroupValue}>{subGroup.value}</Text>
        )}
      </View>
    ));
  }, [renderFeatures]);

  const renderAccordionItem = useCallback(({ item }) => {
    const { id, name, subGroups } = item;
    const isOpen = openIndex.includes(id);

    return (
      <View style={styles.accordion}>
        <TouchableOpacity
          style={[styles.accordionHeader, isOpen && styles.accordionHeaderOpen]}
          onPress={() => handleIndex(id)}
          activeOpacity={0.7}
        >
          <Text style={styles.accordionTitle}>{name}</Text>
          <View style={styles.chevronContainer}>
            <Icon
              name={isOpen ? 'chevron-up' : 'chevron-down'}
              size={16}
              color="#6b7280"
            />
          </View>
        </TouchableOpacity>
        {isOpen && renderSubGroups(subGroups, name)}
      </View>
    );
  }, [openIndex, handleIndex, renderSubGroups]);

  const keyExtractor = useCallback((item) => item.id, []);

  if (!quote) {
    return null;
  }

  if (!flatListData.length) {return null;}

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.modal}>
        <PlanHeader
          quote={quote}
          showHideDetails={showHideDetails}
        />
        <View style={styles.bodyContainer}>
          <FlatList
            data={flatListData}
            renderItem={renderAccordionItem}
            keyExtractor={keyExtractor}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.accordionContainer}
            removeClippedSubviews={true}
            maxToRenderPerBatch={10}
            updateCellsBatchingPeriod={50}
            initialNumToRender={10}
            windowSize={10}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  modal: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  bodyContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  accordionContainer: {
    paddingTop: 8,
    paddingBottom: 24,
  },
  accordion: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  accordionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  accordionHeaderOpen: {
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  accordionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1a3a5c',
    flex: 1,
  },
  chevronContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    justifyContent: 'center',
    alignItems: 'center',
  },
  accordionBody: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  subGroupName: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1a3a5c',
    marginBottom: 8,
  },
  featureItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  featureKey: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1a3a5c',
    marginBottom: 4,
  },
  featureValue: {
    fontSize: 12,
    color: '#6b7280',
  },
  subGroupValue: {
    fontSize: 12,
    fontWeight: '500',
    color: '#007bff',
    marginTop: 8,
  },
});

export default React.memo(PlanDetailsModal, (prevProps, nextProps) => {
  return prevProps.quote === nextProps.quote;
});
