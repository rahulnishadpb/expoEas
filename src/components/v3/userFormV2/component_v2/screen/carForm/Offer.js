import React, { useMemo, useState } from "react";
import { View, Text, Image } from "react-native";
import useUserFormContext from "../../../hooks/useUserFormContext";
import Timer from "../../../common/bottomFeatures/Timer/Timer";
import dayJs from "../../../../utils/dayJs";
import { styles } from "./style";

const Offer = () => {
   const {
      state: { tplLeadCreatedAt },
   } = useUserFormContext();

   const [isTimeOut, setIsTimeOut] = useState(false);

   const castTimeinMilli = (tplLeadCreatedAt, type) => {
      switch (type) {
         case "ISO8601": {
            return dayJs(tplLeadCreatedAt).valueOf();
         }
      }
   };

   const time = useMemo(() => {
      if (!tplLeadCreatedAt) return 0;
      const timer = 30 * 60 * 1000;
      const current = dayJs().valueOf();
      const createdAt = castTimeinMilli(tplLeadCreatedAt, "ISO8601");
      return current - timer > createdAt ? 0 : timer - (current - createdAt);
   }, [tplLeadCreatedAt]);

   // remove component if time is out
   if (!tplLeadCreatedAt || !time || time <= 0 || isTimeOut) return null;

   return (
      <View style={styles.timerContainer}>
         <View style={styles.timerContent}>
            <View style={styles.offerTextContainer}>
               <Image
                  source={{ uri: "https://cdn.policybazaar.ae/pbuae/images/percnt.svg" }}
                  style={styles.percentageIcon}
                  resizeMode="contain"
               />
               <Text style={styles.offerText}>
                  <Text style={styles.offerTextBold}>
                     You have unlocked exclusive vouchers on third party plans
                  </Text>
               </Text>
            </View>
            <View style={styles.timerEnd}>
               <Text style={styles.timerEndText}>Ends in:</Text>
               <Timer
                  initialSeconds={Math.floor(time / 1000)}
                  onTimeOut={() => setIsTimeOut(true)}
               />
            </View>
         </View>
      </View>
   );
};

export default Offer;
