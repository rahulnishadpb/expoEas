import React, { useMemo, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Loader from '../../../../../common/v2/loader/Loader';
import FormSection from './FormSection';
import { useDetailTab } from '../ProductWise_Json/TabsHOC';
import createStyles from './FormStyle';
import { useSelector } from 'react-redux';
import { ScrollView } from 'react-native-gesture-handler';
import getColors from '../../../../../utilities/Color';

const STATIC_TEXT = 'Need some more details!';
const EDIT_DETAIL_TEXT = 'Edit Detail';

const FormDetail = props => {
  const {
    tabData,
    handleTabChange,
    moveToNextTab,
    activeTab,
    updateMsg,
    isTabVisited,
    onClosePopup,
    isEditDetail,
    apiLoading,
    refUrl,
  } = useDetailTab();

  const [selectedTabId, setSelectedTabId] = useState(tabData?.[0]?.id);
  const Colors = getColors();
  const style = useMemo(() => createStyles(), []);

  let selectedTab = tabData?.find(item => item.id === activeTab);
  let label = selectedTab?.json?.next?.label;
  let editLabel = selectedTab?.json?.edit?.label;

  return (
    <SafeAreaView style={style.pageConatiner}>
      <View style={style.topHead}>
        <Text style={style.topHeadText}>
          {isEditDetail ? EDIT_DETAIL_TEXT : STATIC_TEXT}
        </Text>
        <TouchableOpacity onPress={onClosePopup}>
          <Text style={style.crossIco}>+</Text>
        </TouchableOpacity>
      </View>
      <View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={style.TabsOuter}
          contentContainerStyle={{ alignItems: 'center' }}
        >
          {tabData?.map(tabItem => {
            const isSelected = selectedTabId === tabItem.id;
            return (
              <TouchableOpacity
                key={tabItem.id}
                style={[
                  style.tabWrapper,
                  isSelected && style.activeTabWrapper,
                ]}
                onPress={() => {
                  const isAllowed = !isEditDetail
                    ? isTabVisited.includes(tabItem.id)
                    : true;

                  if (isAllowed) {
                    handleTabChange(tabItem.id);
                    setSelectedTabId(tabItem.id);
                  }
                }}
              >
                <Text
                  style={[
                    style.tabLabel,
                    { color: isSelected ? Colors.SELECT_BLUE : 'grey' },
                  ]}
                >
                  {tabItem?.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
      <View style={{ flex: 1 }}>
        <ScrollView
          contentContainerStyle={{ paddingBottom: 100 }}
          style={style.formSection}
        >
          <FormSection tab={selectedTab} refUrl={refUrl} />
        </ScrollView>
      </View>
      {(editLabel || label) && (
        <View style={style.footer}>
          {updateMsg && <Text style={style.errorText1}>{updateMsg}</Text>}
          <TouchableOpacity
            onPress={() => moveToNextTab(selectedTab, label)}
            style={[style.updateContainer, !label && { opacity: 0.5 }]}
            disabled={!label}
          >
            <Text style={style.labelText}>{label || 'Processing...'}</Text>
          </TouchableOpacity>
        </View>
      )}

      {apiLoading && <Loader />}
    </SafeAreaView>

  );
};

export default FormDetail;
