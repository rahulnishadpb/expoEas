// const { scheduleTask } = require("../services/scheduler.service");
// const commonService = require("./../services/common.service");

import { generateSHA256 } from './../utils/cryptoUtils';

// import commonService from "../services/common.service";

const { default: Axios } = require("axios");
const { URL_CONSTANT } = require("./urls");

const pushCustomEvent = () =>{}
    // scheduleTask(async () => {
    //     if (window) {
    //         window.dataLayer = window.dataLayer || [];
    //         if (event.event === 'Lead') {
    //             event.gclId = event.gclId || (window && window.location && window.location.search && new URLSearchParams(window.location.search).get('gclid')) || '';
    //             const promises = [];
    //             if (event.email) {
    //                 event.email = await generateSHA256(event.email)
    //             }
    //             if (event.mobileNumber) {
    //                 event.mobileNumber = await generateSHA256(`+971${event.mobileNumber}`)
    //             }
    //         }
    //         window.dataLayer.push({ ...event });
    //         console.log("DATA LAYER: ", window.dataLayer);
    //     }
    // }, "background");

// const pushCustomEvent = (event={
//     'event': 'unKnown'
// }) => {
//     if(window) {
//         window.dataLayer = window.dataLayer || [];
//         window.dataLayer.push({...event});
//         console.log("DATA LAYER: ", window.dataLayer)
//     }
// }


// AES256 encryption
// const encryptUserData = (value) => {
//     return new Promise((resolve, reject) => {
//         Axios({
//             method: "POST",
//             url: URL_CONSTANT.ENCRYPT,
//             data: {
//                 key: value,
//             },
//         })
//             .then((response) => {
//                 // console.log("WEBENGAGE [encryptUserData] Success: ", response)
//                 resolve(response.data.EncryptedValue);
//             })
//             .catch((error) => {
//                 console.error("WEBENGAGE [encryptUserData] error: ", error);
//                 resolve("");
//             });
//     });
// };

module.exports = {
    pushCustomEvent,
};
