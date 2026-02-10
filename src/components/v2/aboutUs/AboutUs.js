import {View, Text} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import React, {useState, useEffect, useMemo} from 'react';
import {ScrollView} from 'react-native-gesture-handler';
import IntialHeader from '../header/IntialHeader';
import AboutUsCard from '../card/aboutUsCard/AboutUsCard';
import OffersCard from '../card/offersCard/OffersCard';
import PartnerCard from '../card/partnerCard/PartnerCard';
import TestimonialCard from '../card/testimonialCard/TestimonialCard';
import getColors from '../../../utilities/Color';
import createStyles from './style';
import Strings from '../../../utilities/Strings';
import StorageKeys from '../../../utilities/keys/StorageKeys';
import RouteKeys from '../../../utilities/keys/RouteKeys';
import StorageUtils from '../../../utilities/StorageUtils';

const Colors =  getColors();

const AboutUs = () => {
  const [isShowMore, setIsShowMore] = useState(true);
  const [insurePartner, setInsurePartner] = useState([]);
  const [whyToBuy, setWhyToBuy] = useState([]);
  const [offers, setOffers] = useState([]);
  const [testimonial, setTestimonial] = useState([]);
  const style = useMemo(() => createStyles(), []);
  

  useEffect(() => {
    const homeJsonData = StorageUtils.getDataFromStorage(StorageKeys.HOMEJSON_DATA)
    setWhyToBuy(homeJsonData?.whyToBuy?.content);
    setOffers(homeJsonData?.whyBuy?.data);
    setInsurePartner(homeJsonData?.insurePartner?.content);
    setTestimonial(homeJsonData?.testimonials);
  }, []);

  return (
    <SafeAreaView style={{flex: 1}}>
      <View style={style.aboutUsMainContainer}>
        <ScrollView
          indicatorStyle={'black'}
          showsVerticalScrollIndicator={false}>
          <View>
            <IntialHeader from={RouteKeys.ABOUT_US} />
          </View>
          <View>
            <Text style={style.aboutUsText}>{Strings.ABOUT_US}</Text>
          </View>
          <View
            style={{flexDirection: 'row', flexWrap: 'wrap', marginVertical: 20}}>
            <Text style={style.whyToBuyText}>{Strings.WHY_TO_BUY}</Text>
            <Text style={style.whyToBuyText2}>
              {Strings.FROM_POLICYBAZAAR_UAE}
            </Text>
          </View>
          <View
            style={{
              justifyContent: 'space-between',
              flexDirection: 'row',
              flexWrap: 'wrap',
              marginBottom: 40,
              width: '100%',
            }}>
            {whyToBuy &&
              whyToBuy.length > 0 &&
              whyToBuy.map((item, i) => {
                return (
                  <View
                    key={i}
                    style={{
                      width: '45%',
                      margin: '2.5%',
                      marginHorizontal: '1.5%',
                    }}>
                    <AboutUsCard key={i} {...item} />
                  </View>
                );
              })}
          </View>
          <View>
            <Text
              style={{
                fontSize: 27,
                fontWeight: '500',
                color: '#c1138c',
                marginBottom: 5,
              }}>
              {Strings.OFFERS__DISCOUNT}
            </Text>
            <Text
              style={{
                fontSize: 19,
                fontWeight: '400',
                color: '#566b8a',
                marginBottom: 5,
              }}>
              {Strings.FROM_TOP_BRANDS}
            </Text>
          </View>
          <ScrollView
            indicatorStyle={'black'}
            horizontal
            showsHorizontalScrollIndicator={false}>
            <View style={{flexDirection: 'row', marginBottom: 25}}>
              {offers &&
                offers.length > 0 &&
                offers.map((item, i) => {
                  return (
                    <OffersCard
                      {...item}
                      text1={item.altText}
                      text3={item.saving}
                      key={item.type}
                      img={item.logo}
                    />
                  );
                })}
            </View>
          </ScrollView>
          <View style={{justifyContent: 'center', marginBottom: 30}}>
            <Text style={style.text11}>
              <Text style={{fontSize: 27, fontWeight: '500', color: '#00c6d2'}}>
                {Strings.WHAT_OUR_CUSTOMERS}
              </Text>
              {Strings.ARE_SAYING}
            </Text>
          </View>
          <ScrollView
            indicatorStyle={'black'}
            horizontal
            showsHorizontalScrollIndicator={false}>
            <View style={{flexDirection: 'row', marginBottom: 50}}>
              {testimonial &&
                testimonial.length > 0 &&
                testimonial.map((item, i) => {
                  return (
                    <TestimonialCard
                      {...item}
                      profileName={item.name}
                      testimonilaText={item.desc}
                      profileLogoUrl={item.imageUrl}
                      key={item.key}
                    />
                  );
                })}
            </View>
          </ScrollView>

          <View style={{marginBottom: 30}}>
            <Text style={style.text12}>{Strings.OUR_INSURANCE_PARTNERS}</Text>
          </View>
          <View
            style={{
              justifyContent: 'space-between',
              flexDirection: 'row',
              flexWrap: 'wrap',
              marginHorizontal: '2%',
            }}>
            {(isShowMore
              ? insurePartner && insurePartner.length > 0
                ? insurePartner.slice(0, 8)
                : []
              : insurePartner && insurePartner.length > 0
              ? insurePartner
              : []
            ).map((item, i) => {
              return <PartnerCard {...item} img={item.url} key={item.id} />;
            })}
          </View>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              width: '100%',
              marginTop: '5%',
            }}>
            <Text
              style={{fontSize: 16, fontWeight: '500', color: Colors.BLUE1}}
              onPress={() => {
                setIsShowMore(!isShowMore);
              }}>
              {isShowMore ? 'See all' : 'See less'}
            </Text>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default AboutUs;
