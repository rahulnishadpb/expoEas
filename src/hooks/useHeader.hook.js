// useHeaderData.js
import { useState } from 'react';
import Configs from '../api/Configs';
import { Linking } from 'react-native';

const defaultData = {
    "altText": "Policybazaar.ae",
    "next": {
        "type": "REDIRECT",
        "url": Configs.DOMAIN_URL
    },
    "imageUrl": `${Configs.LOGO_URL}`
};

const title = {
    2: 'Travel',
    4: 'Investment',
    5: 'Term',
    56: 'Critical Illness',
    6: 'Bike Loan',
    11: 'Car Loan',
    14: 'Home Insurance',
    58: 'Income Protection',
    1: 'Car',
    3: 'Health'

}

const useHeaderData = () => {
    const [headersData, setHeadersData] = useState(defaultData);
    const phoneNumber = Configs.callNumber;
    const whatsAppUrl = `https://api.whatsapp.com/send?phone=${Configs.whatsappNumber}&text=Hi,%20I%20need%20to%20consult%20an%20expert%20to%20select%20the%20plan/%20option%20best%20suited%20for%20my%20requirement.`;

    const handleLogoClick = () => {
        if (headersData?.next?.type === "REDIRECT") {
            openUrl(headersData?.next?.url);
        }
    };

    const openUrl = (url) => {
        if (url) {
            Linking.openURL(url);
        }
    };


    const handlePhone = () => openUrl(`tel:${phoneNumber}`);

    const handleWhatsApp = () => openUrl(whatsAppUrl);

    const headerTitle = (countryProductId) => title[countryProductId];

    return {
        headersData,
        handleLogoClick,
        handlePhone,
        handleWhatsApp,
        headerTitle
    };
};

export default useHeaderData;