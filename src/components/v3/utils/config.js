import config from '../config/config';
import { EnvConstant } from '../utils/constants';

const getConfigUrl = (isPbmib) => {
    let configUrl;

    if (config.ENV === EnvConstant.QA) {
        configUrl = isPbmib ? "https://uaeqa.pbmib.ae/" : "https://uaeqa.policybazaar.ae/";
    } else if (config.ENV === EnvConstant.DEV) {
        configUrl = isPbmib ? "https://www.pbmib.ae/" : "https://www.policybazaar.ae/";
    } else if (config.ENV === EnvConstant.PROD) {
        configUrl = isPbmib ? "https://www.pbmib.ae/" : "https://www.policybazaar.ae/";
    }
    return configUrl;
}

export const configVal = {
    configUrl: getConfigUrl
}