import React from "react";
import { TouchableOpacity, Linking } from "react-native";
import BannerImage from "../../v2/quotesV2/bannerImage/BannerImage";

const TopBanner = ({ bannerData }) => {
  if (!bannerData) {
    return null;
  }
  return (
    <TouchableOpacity
      style={{ marginHorizontal: 10, borderRadius: 10 }}
      onPress={() => Linking.openURL(bannerData.bannerUrl)
      }>
       <BannerImage
         uri={bannerData?.bannerImageMobile}
        />
    </TouchableOpacity>
  )
}

export default TopBanner;
