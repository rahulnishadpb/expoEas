import React, {useState, useEffect, useMemo, useCallback, useRef} from 'react';
import {View, ScrollView, Text, TouchableOpacity} from 'react-native';
import {SvgUri} from 'react-native-svg';
import getColors from '../../../../../utilities/Color';
import Icons from '../../../../../utilities/IconsV2';
import Strings from '../../../../../utilities/Strings';
import createStyles from './styles';
import StickyFooterContainer from '../StickyFooterContainer';
import {useProfileContext} from '../../context/ProfileContext';

const DEFAULT_SETTINGS = {
  calls: true,
  sms: true,
  whatsapp: false,
  email: true,
};

const SETTINGS_CONFIG = [
  {
    key: 'calls',
    icon: Icons.IC_SETTINGS_CALLS,
    label: Strings.CONTACT_SETTINGS_CALLS,
  },
  {
    key: 'sms',
    icon: Icons.IC_SETTINGS_SMS,
    label: Strings.CONTACT_SETTINGS_SMS,
  },
  {
    key: 'whatsapp',
    icon: Icons.IC_SETTINGS_WHATSAPP,
    label: Strings.CONTACT_SETTINGS_WHATSAPP,
  },
  {
    key: 'email',
    icon: Icons.IC_SETTINGS_EMAIL,
    label: Strings.CONTACT_SETTINGS_EMAIL,
    locked: true,
  },
];

const boolToApiValue = val => (val ? '1' : '0');

const extractSalesSettings = profileData => ({
  calls: profileData?.salesCallsEnabled ?? true,
  sms: profileData?.salesSmsEnabled ?? true,
  whatsapp: profileData?.salesWhatsappEnabled ?? false,
  email: true,
});

const extractServiceSettings = profileData => ({
  calls: profileData?.serviceCallsEnabled ?? true,
  sms: profileData?.serviceSmsEnabled ?? true,
  whatsapp: profileData?.serviceWhatsappEnabled ?? false,
  email: true,
});

// Helper to compare settings objects
const areSettingsEqual = (settings1, settings2) => {
  return (
    settings1.calls === settings2.calls &&
    settings1.sms === settings2.sms &&
    settings1.whatsapp === settings2.whatsapp &&
    settings1.email === settings2.email
  );
};

const LockIcon = React.memo(({styles, Colors}) => (
  <View style={styles.lockIconWrapper}>
    <View style={styles.lockBody}>
      <View style={[styles.lockShackle, {borderColor: Colors.BLUE1}]} />
    </View>
  </View>
));
LockIcon.displayName = 'LockIcon';

const ToggleSwitch = React.memo(
  ({value, onValueChange, disabled, locked, styles, Colors}) => {
    if (locked) {
      return (
        <View style={styles.lockedToggleContainer}>
          <View style={styles.lockedToggleCircle}>
            <LockIcon styles={styles} Colors={Colors} />
          </View>
        </View>
      );
    }

    return (
      <TouchableOpacity
        style={[
          styles.toggleContainer,
          value ? styles.toggleActive : styles.toggleInactive,
        ]}
        onPress={() => onValueChange(!value)}
        disabled={disabled}
        activeOpacity={0.8}>
        <View
          style={[
            styles.toggleCircle,
            value ? styles.toggleCircleActive : styles.toggleCircleInactive,
          ]}
        />
      </TouchableOpacity>
    );
  },
);
ToggleSwitch.displayName = 'ToggleSwitch';

// Setting Row component
const SettingRow = React.memo(
  ({icon, label, value, onValueChange, isLast, locked, styles, Colors}) => (
    <View style={[styles.settingRow, !isLast && styles.settingRowBorder]}>
      <View style={styles.leftContent}>
        <View style={styles.iconContainer}>
          <SvgUri width={24} height={24} uri={icon} />
        </View>
        <Text style={styles.settingLabel}>{label}</Text>
      </View>
      <ToggleSwitch
        value={value}
        onValueChange={onValueChange}
        locked={locked}
        styles={styles}
        Colors={Colors}
      />
    </View>
  ),
);
SettingRow.displayName = 'SettingRow';

// Settings Section component
const SettingsSection = React.memo(
  ({title, subtitle, settings, onSettingChange, styles, Colors}) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionSubtitle}>{subtitle}</Text>
      <View style={styles.card}>
        {SETTINGS_CONFIG.map((config, index) => (
          <SettingRow
            key={config.key}
            icon={config.icon}
            label={config.label}
            value={settings[config.key]}
            onValueChange={val => onSettingChange(config.key, val)}
            isLast={index === SETTINGS_CONFIG.length - 1}
            locked={config.locked}
            styles={styles}
            Colors={Colors}
          />
        ))}
      </View>
    </View>
  ),
);
SettingsSection.displayName = 'SettingsSection';

const ContactSettingsForm = ({selectedTab}) => {
  const Colors = getColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  const {loading, error, success, profileData, updateProfile} =
    useProfileContext();
  const [salesSettings, setSalesSettings] = useState(() =>
    profileData ? extractSalesSettings(profileData) : DEFAULT_SETTINGS,
  );
  const [serviceSettings, setServiceSettings] = useState(() =>
    profileData ? extractServiceSettings(profileData) : DEFAULT_SETTINGS,
  );
  const [isInitialized, setIsInitialized] = useState(!!profileData);
  const [noChangeMessage, setNoChangeMessage] = useState(null);

  // Store original settings to compare for changes
  const originalSettingsRef = useRef({
    sales: profileData ? extractSalesSettings(profileData) : DEFAULT_SETTINGS,
    service: profileData ? extractServiceSettings(profileData) : DEFAULT_SETTINGS,
  });

  useEffect(() => {
    if (!isInitialized && profileData) {
      const sales = extractSalesSettings(profileData);
      const service = extractServiceSettings(profileData);
      setSalesSettings(sales);
      setServiceSettings(service);
      setIsInitialized(true);
      // Store original settings for comparison
      originalSettingsRef.current = {sales, service};
    }
  }, [profileData, isInitialized]);

  // Handlers
  const handleSalesChange = useCallback((key, value) => {
    setSalesSettings(prev => ({...prev, [key]: value}));
  }, []);

  const handleServiceChange = useCallback((key, value) => {
    setServiceSettings(prev => ({...prev, [key]: value}));
  }, []);

  // Check if settings have changed
  const hasSettingsChanged = useCallback(() => {
    const original = originalSettingsRef.current;
    const salesChanged = !areSettingsEqual(salesSettings, original.sales);
    const serviceChanged = !areSettingsEqual(serviceSettings, original.service);
    return salesChanged || serviceChanged;
  }, [salesSettings, serviceSettings]);

  const handleFormSubmit = useCallback(() => {
    // Clear any previous no-change message
    setNoChangeMessage(null);

    if (!hasSettingsChanged()) {
      setNoChangeMessage(Strings.PROFILE_NO_DATA_UPDATED || 'No data updated');
      return;
    }

    const payload = {
      SalesCallIsActivated: {value: boolToApiValue(salesSettings.calls)},
      SalesSmsIsActivated: {value: boolToApiValue(salesSettings.sms)},
      SalesWhatsAppIsActivated: {value: boolToApiValue(salesSettings.whatsapp)},
      SalesEmailIsActivated: {value: boolToApiValue(salesSettings.email)},
      ServiceCallIsActivated: {value: boolToApiValue(serviceSettings.calls)},
      ServiceSmsIsActivated: {value: boolToApiValue(serviceSettings.sms)},
      ServiceWhatsAppIsActivated: {
        value: boolToApiValue(serviceSettings.whatsapp),
      },
      ServiceEmailIsActivated: {value: boolToApiValue(serviceSettings.email)},
    };
    updateProfile(payload, selectedTab);
  }, [salesSettings, serviceSettings, updateProfile, selectedTab, hasSettingsChanged]);

  const message = noChangeMessage || success || error;
  const isSuccess = !!success || !!noChangeMessage;
  const footerPadding = message ? 130 : 100;

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={{paddingBottom: footerPadding}}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <SettingsSection
          title={Strings.CONTACT_SETTINGS_SALES}
          subtitle={Strings.CONTACT_SETTINGS_SALES_SUBTITLE}
          settings={salesSettings}
          onSettingChange={handleSalesChange}
          styles={styles}
          Colors={Colors}
        />
        <SettingsSection
          title={Strings.CONTACT_SETTINGS_SERVICE}
          subtitle={Strings.CONTACT_SETTINGS_SERVICE_SUBTITLE}
          settings={serviceSettings}
          onSettingChange={handleServiceChange}
          styles={styles}
          Colors={Colors}
        />
      </ScrollView>
      <StickyFooterContainer
        message={message}
        isSuccess={isSuccess}
        loading={loading}
        onSavePress={handleFormSubmit}
        styles={styles}
      />
    </View>
  );
};

export default ContactSettingsForm;
