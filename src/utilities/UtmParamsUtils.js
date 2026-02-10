import {isNil} from 'lodash';
import moment from 'moment';

class UtmParamsUtils {
  static updateUtmParams = sampleUrl => {
    if (sampleUrl) {
      let newUtmParams = Singleton.getInstance().updatedUtmParams;
      sampleUrl =
        newUtmParams &&
        !(
          newUtmParams.includes('transactionId') ||
          newUtmParams.includes('isFailureRedirect')
        )
          ? sampleUrl.split('?')[0] + newUtmParams
          : sampleUrl;
      return sampleUrl;
    }
    return sampleUrl;
  };

  static getUrlParams = url => {
    url = decodeURIComponent(url);
    var hash;
    var myJson = {};
    var hashes = url.slice(url.indexOf('?') + 1).split('&');
    for (var i = 0; i < hashes.length; i++) {
      hash = hashes[i].split('=');
      myJson[hash[0]] = hash[1];
    }
    return myJson;
  };

  static getUtmParams = () => {
    if (typeof window == 'object') {
      const queryParams = sessionStorage.getItem('utmParams')
        ? this.getUrlParams(sessionStorage.getItem('utmParams'))
        : this.getUrlParams(window.location.search);
      let pbSource = queryParams.pbSource ? queryParams.pbSource : '';
      let utmSource = '';
      if (!isNil(queryParams.utm_source)) {
        utmSource = queryParams.utm_source;
      } else if (!isNil(queryParams.pb_source)) {
        utmSource = queryParams.pb_source;
      } else if (!isNil(queryParams.source)) {
        utmSource = queryParams.source;
      } else {
        if (document.referrer.indexOf('google') !== -1) {
          utmSource = 'organic';
        } else if (document.referrer.indexOf('yahoo') !== -1) {
          utmSource = 'organic';
        } else if (document.referrer.indexOf('bing') !== -1) {
          utmSource = 'organic';
        } else {
          utmSource = '';
        }
      }

      let utmMedium = !isNil(queryParams.utm_medium)
        ? queryParams.utm_medium
        : !isNil(queryParams.pb_medium)
        ? queryParams.pb_medium
        : '';
      let utmTerm = !isNil(queryParams.utm_term)
        ? queryParams.utm_term
        : !isNil(queryParams.pb_term)
        ? queryParams.pb_term
        : '';
      let utmCampaign = !isNil(queryParams.utm_campaign)
        ? queryParams.utm_campaign
        : !isNil(queryParams.pb_campaign)
        ? queryParams.pb_campaign
        : '';

      return {
        utmSource: utmSource,
        utmMedium: utmMedium,
        utmTerm: utmTerm,
        utmCampaign: utmCampaign,
        pbSource: pbSource,
      };
    }
    return {};
  };

  static checkPospLead = utmSource => {
    return (
      utmSource &&
      (utmSource == 'OfflineAffiliate' ||
        utmSource.toLowerCase().endsWith('_pos'))
    );
  };

  static checkPospCars24Lead = utmSource => {
    return (
      utmSource &&
      (utmSource == 'OfflineAffiliate' ||
        utmSource == 'pbcars24' ||
        utmSource.toLowerCase().endsWith('_pos'))
    );
  };

  static compareDateFromCurrentDate(date) {
    let today = new Date();
    let dd = String(today.getDate()).padStart(2, '0');
    let mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
    let yyyy = today.getFullYear();
    today = dd + '/' + mm + '/' + yyyy;
    return moment(today, 'DD/MM/YYYY').isAfter(moment(date, 'DD/MM/YYYY'));
  }

  static isNumeric(value) {
    return /^\d+$/.test(value);
  }
}

var Singleton = (function () {
  var instance;
  function createInstance() {
    var object = new UtmParamsUtils();
    if (typeof window !== 'undefined') {
      object.updatedUtmParams = sessionStorage.getItem('utmParams');
    }
    return object;
  }

  return {
    getInstance: function () {
      if (!instance) {
        instance = createInstance();
      }

      return instance;
    },
  };
})();

export default UtmParamsUtils;
