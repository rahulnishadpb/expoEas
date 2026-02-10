import React from 'react';
import { View } from 'react-native';
import Header from './Header';
import CallStrip from './CallStrip';
import { styles } from './headerStyle';

const HeaderContainer = ({ enquiry, mwebHeader = {} }) => {
  return (
    <View style={styles.container}>
      <View style={styles.headerSticky}>
        <Header {...mwebHeader} />
      </View>
      <CallStrip enquiry={enquiry} />
    </View>
  );
};

export default HeaderContainer;
