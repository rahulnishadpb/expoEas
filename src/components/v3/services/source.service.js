/**
 * Created by awadhesh on 26/9/18.
 *
 * Commented Duplicate Functions
 */

// import MobileDetect from 'mobile-detect';
// import isNil from "lodash/isNil";
// import config from "../config/config";
import { IsMobile } from '../utils/utils';
import { ThirdPartyStrings } from "./ThirdPartyConstants";
import { isNil } from '../utils/jsUtils';


function containSpecialCharacter(string) {
    const format = /[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/;
    return format.test(string);
}

function isNotValidPath(path) {
    //should return false for new flow
    return false;
    // return path && (!path.includes(`${config.API.URL}user`) && !path.includes(`${config.API.URL}documents`)
    //        && !path.includes(`${config.API.URL}report`) && !path.includes(`${config.API.URL}car`) && !path.includes(`${config.API.URL}travel`) &&
    //        !path.includes(`${config.API.URL}health`) && !path.includes(`${config.API.URL}term`) &&
    //        !path.includes(`${config.API.URL}commercialVehicle`) && !path.includes(`${config.API.URL}warranty`) && !path.includes(`${config.API.URL}carloans`) && !path.includes(`${config.API.URL}bankAccounts`)
    //        && !path.includes(`${config.API.URL}personalLoans`) && !path.includes(`${config.API.URL}mortgage`) && !path.includes(`${config.API.URL}creditCards`) && !path.includes(`${config.API.URL}sme`))
}

module.exports = {
    containSpecialCharacter,
    isNotValidPath,
};
