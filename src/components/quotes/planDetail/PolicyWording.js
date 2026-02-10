import React from 'react';
import {
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Linking,
  Alert,
} from 'react-native';
import { SvgUri } from 'react-native-svg';
import Icons from '../../../utilities/IconsV2';

function PolicyWording({ documentUrl, label, icon }) {
    const openDocument = () => {
        if (documentUrl) {
            Linking.openURL(documentUrl).catch((err) => {
                Alert.alert('Error', 'Unable to open the document');
                console.error('Error opening URL:', err);
            });
        }
    };

    if (!documentUrl) {return null;}

    const iconSource = icon || Icons.IC_POLICY_WORDING;
    const isSvg = typeof iconSource === 'string' && (iconSource.endsWith('.svg') || iconSource.includes('.svg'));

    return (
        <TouchableOpacity
            style={styles.button}
            onPress={openDocument}
            activeOpacity={0.7}
        >
            {isSvg ? (
                <SvgUri
                    uri={iconSource}
                    width={14}
                    height={14}
                    style={styles.icon}
                />
            ) : (
                <Image
                    source={iconSource}
                    style={styles.icon}
                    resizeMode="contain"
                />
            )}
            <Text style={styles.label}>{label || 'Policy Wording'}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    // width: '48%',
  },
  icon: {
    marginRight: 6,
  },
  label: {
    fontSize: 12,
    color: '#007bff',
    fontWeight: '500',
  },
});

export default PolicyWording;
