import {Linking, Platform} from 'react-native';

export const sendWhatsApp = (
  msg = 'type something',
  phoneWithCountryCode = '+971561454543',
) => {
  let mobile =
    Platform.OS == 'ios' ? phoneWithCountryCode : '+' + phoneWithCountryCode;
  if (mobile) {
    if (msg) {
      let url = 'whatsapp://send?text=' + msg + '&phone=' + mobile;
      Linking.openURL(url)
        .then(data => {
          console.log('WhatsApp Opened');
        })
        .catch(() => {
          alert('Make sure WhatsApp installed on your device');
        });
    } else {
      alert('Please insert message to send');
    }
  } else {
    alert('Please insert mobile no');
  }
};

export const dialCall = (number = '800800001') => {
  let phoneNumber = '';
  if (Platform.OS === 'android') {
    phoneNumber = `tel:${number}`;
  } else {
    phoneNumber = `telprompt:${number}`;
  }
  Linking.openURL(phoneNumber)
    .then(data => {
      console.log('Dailer Opened');
    })
    .catch(() => {
      alert('Make sure Dailer installed on your device');
    });
};

export const sendMail = (
  mail = 'communication@policybazaar.ae',
  subject = 'SendMail',
  description = 'Description',
) => {
  Linking.openURL(`mailto:${mail}?subject=${subject}&body=${description}`)
    .then(data => {
      console.log('Emailer Opened');
    })
    .catch(() => {
      alert('Make sure Emailer installed on your device');
    });
};
