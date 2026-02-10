import React, { useState } from 'react';
import { View } from 'react-native';
import StepsHomeBanner from './StepsHomeBanner';
import DeviceTransferPopup from '../popup/DeviceTransferPopup';
import CampaignNotActivePopup from '../popup/CampaignNotActivePopup';
import StorageUtils from '../../../../utilities/StorageUtils';
import StorageKeys from '../../../../utilities/keys/StorageKeys';
import { registerToCampaign } from '../api/StepsApiCalls';
import { useNavigation } from '@react-navigation/native';
import RouteKeys from '../../../../utilities/keys/RouteKeys';

const StepsHomeBannerContainer = ({ campaignDetails, setIsLoading }) => {
  const navigation = useNavigation();
  
  const [showDeviceTransferPopup, setShowDeviceTransferPopup] = useState(false);
  const [showCampaignNotActivePopup, setShowCampaignNotActivePopup] = useState(false);
  const [currentCampaign, setCurrentCampaign] = useState(null);
  const [isTransferring, setIsTransferring] = useState(false);

  const hasActiveCampaigns = campaignDetails?.campaigns?.length > 0;
  if (!hasActiveCampaigns) {
    return null;
  }
  const activeCampaigns = campaignDetails.campaigns.filter(
    campaign => campaign.status === 'active'
  );
  if (activeCampaigns.length === 0) {
    return null;
  }

  const handleStartPress = async (campaign) => {
    const slug = campaign.slug;
    const campaignId = campaign.id;
    const body = {
      userId : StorageUtils.getDataFromStorage(StorageKeys.USER_ID),
      deviceId : StorageUtils.getDataFromStorage(StorageKeys.DEVICE_UUID)
    }
    setIsLoading(true);
    try {
      const res = await registerToCampaign(slug, body);
      if(res?.ok){
        navigation.navigate(RouteKeys.STEP_TRACKING, {campaignSlug : slug, campaignId : campaignId })
      } else {
        if (res?.status == 403 && res?.message?.includes('Already enrolled on a different device')) {
          setCurrentCampaign(campaign);
          setShowDeviceTransferPopup(true);
        } else if (res?.code === 'NOT_ALLOWED' && res?.message === 'Campaign not active') {
          setShowCampaignNotActivePopup(true);
        } else {
          console.error('Registration failed:', res);
        }
      }
    } catch (error) {
      console.error('Error registering to campaign:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleForceTransfer = async () => {
    if (!currentCampaign) return;
    
    const slug = currentCampaign.slug;
    const campaignId = currentCampaign.id;
    const body = {
      userId : StorageUtils.getDataFromStorage(StorageKeys.USER_ID),
      deviceId : StorageUtils.getDataFromStorage(StorageKeys.DEVICE_UUID),
      forceTransfer: true
    }
    
    setIsTransferring(true);
    try {
      const res = await registerToCampaign(slug, body);
      if(res?.ok){
        setShowDeviceTransferPopup(false);
        setCurrentCampaign(null);
        navigation.navigate(RouteKeys.STEP_TRACKING, {campaignSlug : slug, campaignId : campaignId})
      } else {
        console.error('Force transfer failed:', res);
      }
    } catch (error) {
      console.error('Error in force transfer:', error);
    } finally {
      setIsTransferring(false);
    }
  };

  const handleClosePopup = () => {
    setShowDeviceTransferPopup(false);
    setCurrentCampaign(null);
  };

  const handleCloseCampaignNotActivePopup = () => {
    setShowCampaignNotActivePopup(false);
  };

  return (
    <View style={{gap: 20}}>
      {activeCampaigns.map((campaign, index) => (
        <StepsHomeBanner 
          key={campaign.id || `campaign-${index}`}
          onStartPress={() => handleStartPress(campaign)}
          campaignData={campaign}
        />
      ))}
      
      {/* Device Transfer Popup */}
      <DeviceTransferPopup
        visible={showDeviceTransferPopup}
        onClose={handleClosePopup}
        onForceTransfer={handleForceTransfer}
        isLoading={isTransferring}
      />
      
      {/* Campaign Not Active Popup */}
      <CampaignNotActivePopup
        visible={showCampaignNotActivePopup}
        onClose={handleCloseCampaignNotActivePopup}
      />
    </View>
  );
};

export default StepsHomeBannerContainer;
