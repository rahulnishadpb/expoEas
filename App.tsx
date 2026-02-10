import { useEffect, useCallback } from 'react';
import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Linking,
  Image,
  Alert,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import * as Updates from 'expo-updates';


const updates = {
  channel: Updates.channel,
  runtime: Updates.runtimeVersion,
};
Alert.alert('Updates Debug', JSON.stringify(updates));

const COLORS = {
  primary: '#0A84FF',
  pbBlue: '#0033A0',
  pbOrange: '#F47920',
  white: '#FFFFFF',
  lightBg: '#F2F2F7',
  darkBg: '#1C1C1E',
  cardLight: '#FFFFFF',
  cardDark: '#2C2C2E',
  textPrimary: '#1C1C1E',
  textSecondary: '#8E8E93',
  textDark: '#F2F2F7',
  border: '#E5E5EA',
};

const RN_DOCS = [
  {
    title: 'Core Components',
    description: 'View, Text, Image, ScrollView, TextInput and other built-in components.',
    url: 'https://reactnative.dev/docs/components-and-apis',
    icon: '🧩',
  },
  {
    title: 'Navigation',
    description: 'React Navigation for stack, tab, and drawer navigators.',
    url: 'https://reactnavigation.org/docs/getting-started',
    icon: '🧭',
  },
  {
    title: 'Styling & Layout',
    description: 'Flexbox layout, StyleSheet API, and responsive design patterns.',
    url: 'https://reactnative.dev/docs/flexbox',
    icon: '🎨',
  },
  {
    title: 'Platform APIs',
    description: 'Camera, geolocation, permissions, and native module bridges.',
    url: 'https://reactnative.dev/docs/platform-specific-code',
    icon: '📱',
  },
  {
    title: 'Performance',
    description: 'FlatList optimization, Hermes engine, and profiling tools.',
    url: 'https://reactnative.dev/docs/performance',
    icon: '⚡',
  },
];

const INSURANCE_PRODUCTS = [
  {
    title: 'Health Insurance',
    description: 'Comprehensive health plans starting at Rs.500/month. Cashless treatment at 10,000+ hospitals.',
    tag: 'Popular',
    tagColor: '#34C759',
  },
  {
    title: 'Term Life Insurance',
    description: 'Rs.1 Crore cover at Rs.600/month. Secure your family\'s future today.',
    tag: 'Best Seller',
    tagColor: '#FF9500',
  },
  {
    title: 'Car Insurance',
    description: 'Instant policy. Cashless repairs at 5,000+ garages across India.',
    tag: 'Quick Issue',
    tagColor: '#5856D6',
  },
  {
    title: 'Travel Insurance',
    description: 'Worldwide coverage. Medical, trip cancellation & baggage loss protection.',
    tag: 'New',
    tagColor: '#FF3B30',
  },
];

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  const onFetchUpdateAsync = useCallback(async () => {
    // Skip update checks in development / Expo 
    try {
      const update = await Updates.checkForUpdateAsync();
      if (update.isAvailable) {
        await Updates.fetchUpdateAsync();
        Alert.alert(
          'Update Available',
          'A new version has been downloaded. Restart the app to apply the update.',
          [
            { text: 'Later', style: 'cancel' },
            {
              text: 'Restart Now',
              onPress: async () => {
                await Updates.reloadAsync();
              },
            },
          ],
        );
      }
    } catch (error) {
      // Silently fail – update check errors should not disrupt the user
      console.log('Error checking for updates:', error);
    }
  }, []);

  useEffect(() => {
    onFetchUpdateAsync();
  }, [onFetchUpdateAsync]);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const insets = useSafeAreaInsets();
  const isDark = useColorScheme() === 'dark';

  const bg = isDark ? COLORS.darkBg : COLORS.lightBg;
  const cardBg = isDark ? COLORS.cardDark : COLORS.cardLight;
  const textColor = isDark ? COLORS.textDark : COLORS.textPrimary;
  const subtextColor = COLORS.textSecondary;

  return (
    <View style={[styles.root, {backgroundColor: bg, paddingTop: insets.top}]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.headerTitle, {color: textColor}]}>
            PB Demo App With Expo Updates
          </Text>
          <Text style={[styles.headerSubtitle, {color: subtextColor}]}>
            React Native + Policybazaar
          </Text>
        </View>

        {/* Policybazaar Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionBadge, {backgroundColor: COLORS.pbBlue}]}>
              <Text style={styles.sectionBadgeText}>PB</Text>
            </View>
            <View>
              <Text style={[styles.sectionTitle, {color: textColor}]}>
                Policybazaar Insurance
              </Text>
              <Text style={[styles.sectionSubtitle, {color: subtextColor}]}>
                India's #1 Insurance Platform
              </Text>
            </View>
          </View>

          {/* Banner */}
          <View style={[styles.banner, {backgroundColor: COLORS.pbBlue}]}>
            <Text style={styles.bannerTitle}>Compare & Save up to 85%</Text>
            <Text style={styles.bannerSubtitle}>
              on your insurance premiums. Free quotes from 50+ insurers.
            </Text>
            <TouchableOpacity
              style={styles.bannerButton}
              onPress={() => Linking.openURL('https://www.policybazaar.com')}>
              <Text style={styles.bannerButtonText}>Explore Plans</Text>
            </TouchableOpacity>
          </View>

          {/* Insurance Products */}
          {INSURANCE_PRODUCTS.map((product, index) => (
            <View key={index} style={[styles.card, {backgroundColor: cardBg}]}>
              <View style={styles.cardHeader}>
                <Text style={[styles.cardTitle, {color: textColor}]}>
                  {product.title}
                </Text>
                <View
                  style={[styles.tag, {backgroundColor: product.tagColor + '20'}]}>
                  <Text style={[styles.tagText, {color: product.tagColor}]}>
                    {product.tag}
                  </Text>
                </View>
              </View>
              <Text style={[styles.cardDescription, {color: subtextColor}]}>
                {product.description}
              </Text>
              <TouchableOpacity style={[styles.cardButton, {borderColor: COLORS.pbOrange}]}>
                <Text style={[styles.cardButtonText, {color: COLORS.pbOrange}]}>
                  Get Quote →
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Divider */}
        <View style={[styles.divider, {backgroundColor: isDark ? '#38383A' : COLORS.border}]} />

        {/* React Native Docs Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionBadge, {backgroundColor: COLORS.primary}]}>
              <Text style={styles.sectionBadgeText}>RN</Text>
            </View>
            <View>
              <Text style={[styles.sectionTitle, {color: textColor}]}>
                React Native Docs
              </Text>
              <Text style={[styles.sectionSubtitle, {color: subtextColor}]}>
                Learn & Build Mobile Apps
              </Text>
            </View>
          </View>

          {RN_DOCS.map((doc, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.card, {backgroundColor: cardBg}]}
              onPress={() => Linking.openURL(doc.url)}
              activeOpacity={0.7}>
              <View style={styles.docRow}>
                <Text style={styles.docIcon}>{doc.icon}</Text>
                <View style={styles.docContent}>
                  <Text style={[styles.cardTitle, {color: textColor}]}>
                    {doc.title}
                  </Text>
                  <Text style={[styles.cardDescription, {color: subtextColor}]}>
                    {doc.description}
                  </Text>
                </View>
              </View>
              <Text style={[styles.linkText, {color: COLORS.primary}]}>
                Read Docs →
              </Text>
            </TouchableOpacity>
          ))}

          {/* RN Quick Ref */}
          <View style={[styles.codeBlock, {backgroundColor: isDark ? '#000' : '#1C1C1E'}]}>
            <Text style={styles.codeTitle}>Quick Start</Text>
            <Text style={styles.codeLine}>
              <Text style={styles.codeComment}>{'// Install React Native CLI\n'}</Text>
              <Text style={styles.codeKeyword}>{'npx '}</Text>
              <Text style={styles.codeText}>{'@react-native-community/cli init MyApp\n\n'}</Text>
              <Text style={styles.codeComment}>{'// Run on iOS\n'}</Text>
              <Text style={styles.codeKeyword}>{'npx '}</Text>
              <Text style={styles.codeText}>{'react-native run-ios\n\n'}</Text>
              <Text style={styles.codeComment}>{'// Run on Android\n'}</Text>
              <Text style={styles.codeKeyword}>{'npx '}</Text>
              <Text style={styles.codeText}>{'react-native run-android'}</Text>
            </Text>
          </View>
        </View>

        {/* Footer */}
        <View style={[styles.footer, {paddingBottom: insets.bottom + 20}]}>
          <Text style={[styles.footerText, {color: subtextColor}]}>
            Built with React Native 0.81
          </Text>
          <Text style={[styles.footerText, {color: subtextColor}]}>
            Policybazaar Demo • Not affiliated
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  header: {
    paddingTop: 20,
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 15,
    marginTop: 4,
  },
  section: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  sectionBadge: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionBadgeText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '800',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  sectionSubtitle: {
    fontSize: 13,
    marginTop: 1,
  },
  banner: {
    borderRadius: 16,
    padding: 24,
    marginBottom: 12,
  },
  bannerTitle: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: '800',
  },
  bannerSubtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    marginTop: 6,
    lineHeight: 20,
  },
  bannerButton: {
    backgroundColor: COLORS.pbOrange,
    alignSelf: 'flex-start',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
    marginTop: 16,
  },
  bannerButtonText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 14,
  },
  card: {
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  cardDescription: {
    fontSize: 13,
    lineHeight: 19,
    marginTop: 6,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '700',
  },
  cardButton: {
    alignSelf: 'flex-start',
    borderWidth: 1.5,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 7,
    marginTop: 12,
  },
  cardButtonText: {
    fontSize: 13,
    fontWeight: '700',
  },
  docRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  docIcon: {
    fontSize: 28,
    marginTop: 2,
  },
  docContent: {
    flex: 1,
  },
  linkText: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 10,
    marginLeft: 40,
  },
  codeBlock: {
    borderRadius: 14,
    padding: 18,
    marginTop: 4,
  },
  codeTitle: {
    color: '#98989F',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
  },
  codeLine: {
    fontFamily: 'Menlo',
    fontSize: 12,
    lineHeight: 20,
  },
  codeComment: {
    color: '#6A9955',
  },
  codeKeyword: {
    color: '#569CD6',
  },
  codeText: {
    color: '#D4D4D4',
  },
  divider: {
    height: 1,
    marginTop: 28,
  },
  footer: {
    alignItems: 'center',
    marginTop: 32,
    gap: 4,
  },
  footerText: {
    fontSize: 12,
  },
});

export default App;
