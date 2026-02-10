const { default: Axios } = require("axios");
const { URL_CONSTANT } = require("./urls");
const { WEBENGAGE_PRODUCTS } = require("./constants");
const { default: StorageUtils } = require("../../../utilities/StorageUtils");
const { default: StorageKeys } = require("../../../utilities/keys/StorageKeys");

const userInfo = {
   email: {
      value: "",
   },
   phone: {
      value: "",
   },
};

const trackEvent = (eventObj) =>{
      // console.log("WEBENGAGE TRACK EVENT: ", eventObj)
      try {
         const permittedProducts = [...WEBENGAGE_PRODUCTS, 999]; // 999 means invalid productId
         if (!eventObj || !eventObj.productId || !permittedProducts.includes(eventObj.productId)) {
            // console.error("WEBENGAGE: Invalid Event", eventObj)
            // throw Error("Webengage is not configured for this Product");
            return;
         }
         // webengage Events
         if (typeof webengage == "undefined") {
            console.log("Webengage not configured");
            // throw Error("Webengage not configured")
            return;
         }

         let eventName = eventObj.event;
         const promises = [];
         // journeyTracking event
         if (eventObj.event === "journeyTracking") {
            eventName = eventObj.action;
            // eventObj.action = eventObj.action.toLowerCase().replace(/ /g, '-');
            eventObj.action = eventObj.event;
         } else if (eventObj.event === "leadSubmitted") {
            if (eventObj.email && eventObj.email.includes("**")) {
               delete eventObj.email;
            }
            if (
               eventObj.mobileNumber &&
               typeof eventObj.mobileNumber === "string" &&
               eventObj.mobileNumber.includes("**")
            ) {
               delete eventObj.mobileNumber;
            }
            if (eventObj.email) {
               promises.push(
                  encryptUserData(eventObj.email).then((encryptedValue) => {
                     eventObj.email = encryptedValue;
                     userEvent("email", encryptedValue);
                  })
               );
            }
            if (eventObj.mobileNumber) {
               promises.push(
                  encryptUserData(eventObj.mobileNumber).then((encryptedValue) => {
                     eventObj.mobileNumber = encryptedValue;
                     userEvent("phone", encryptedValue);
                  })
               );
            }
            if (eventObj.whatsappEnabled) {
               userEvent("we_whatsapp_opt_in", eventObj.whatsappEnabled);
            }
            if (eventObj.name) {
               userEvent("we_first_name", eventObj.name);
            }
            if (eventObj.gender) {
               userEvent("we_gender", eventObj.gender.toLowerCase());
            }
            if (eventObj.dateOfBirth) {
               const dateOfBirth = getDate(eventObj.dateOfBirth);
               // eventObj.dateOfBirth = new Date(dateOfBirth)
               userEvent("we_birth_date", dateOfBirth);
            }
         } else if (
            eventObj.event === "emailCaptured" ||
            eventObj.event === "phoneNumberCaptured"
         ) {
            if (
               eventObj.value &&
               typeof eventObj.value === "string" &&
               eventObj.value.includes("**")
            ) {
               return;
            }
            if (eventObj.event === "emailCaptured") {
               userInfo.email.value = eventObj.value;
               userInfo.email.updatedAt = new Date().getTime();
            } else if (eventObj.event === "phoneNumberCaptured") {
               promises.push(
                  encryptUserData(eventObj.value).then((encryptedValue) => {
                     eventObj.value = encryptedValue;
                     userInfo.phone.value = encryptedValue;
                     userEvent("phone", encryptedValue);
                  })
               );
            }
         } else if (eventObj.event === "leavingPage") {
            if (eventObj.email && eventObj.email.includes("**")) {
               delete eventObj.email;
            }
            if (
               eventObj.mobileNumber &&
               typeof eventObj.mobileNumber === "string" &&
               eventObj.mobileNumber.includes("**")
            ) {
               delete eventObj.mobileNumber;
            }
            if (eventObj.email) {
               promises.push(
                  encryptUserData(eventObj.email).then((encryptedValue) => {
                     eventObj.email = encryptedValue;
                     userEvent("email", encryptedValue);
                  })
               );
            }
            if (eventObj.mobileNumber) {
               promises.push(
                  encryptUserData(eventObj.mobileNumber).then((encryptedValue) => {
                     eventObj.mobileNumber = encryptedValue;
                     userEvent("phone", encryptedValue);
                  })
               );
            }
            if (eventObj.name) {
               webengage.track("nameCaptured", {
                  name: eventObj.name,
                  url: StorageUtils.getDataFromStorage(StorageKeys.PREQUOTE_PATHNAME),
                  productId: eventObj.productId,
               });
               userEvent("we_first_name", eventObj.name);
            }
            if (eventObj.dateOfBirth) {
               const dob = getDate(eventObj.dateOfBirth);
               // eventObj.dateOfBirth = new Date(dob);
               webengage.track("DOBCaptured", {
                  dateOfBirth: dob,
                  url: StorageUtils.getDataFromStorage(StorageKeys.PREQUOTE_PATHNAME),
                  productId: eventObj.productId,
               });
               userEvent("we_birth_date", dob);
            }
            if (eventObj.gender) {
               userEvent("we_gender", eventObj.gender.toLowerCase());
            }
            if (eventObj.smoker) {
               userEvent("smoker", eventObj.smoker.toLowerCase());
            }
         }
         // console.log("WEBENGAGE PROMISES: ", promises)
         if (eventName === "modelYear" || eventName === "registrationYear") {
            eventObj.label = Number(eventObj.label);
         }
         if (eventName === "policyStartDate" || eventName === "policyStartDateNew") {
            const dateString = getDate(eventObj.label);
            eventObj.label = new Date(dateString);
         }
         if (eventName === "gender") {
            userEvent("we_gender", eventObj.label.toLowerCase());
         }
         if (eventName === "dateOfBirth") {
            const dateString = getDate(eventObj.label);
            eventObj.label = new Date(dateString);
            userEvent("we_birth_date", dateString);
            // userEvent('we_birth_date', new Date(eventObj.label).toISOString().split('T')[0])
         }

         Promise.all(promises)
            .then((res) => {
               delete eventObj.event;
               eventObj.url = StorageUtils.getDataFromStorage(StorageKeys.PREQUOTE_PATHNAME);
               if (eventName === "emailCaptured") {
                  setTimeout(() => {
                     if (
                        eventObj.value === userInfo.email.value &&
                        !eventObj.value.includes("**") &&
                        (!userInfo.email.updatedAt ||
                           new Date().getTime() - userInfo.email.updatedAt > 3 * 1000) &&
                        (!userInfo.email.triggeredAt ||
                           new Date().getTime() - userInfo.email.triggeredAt > 3 * 1000)
                     ) {
                        userInfo.email.triggeredAt = new Date().getTime();
                        encryptUserData(eventObj.value).then((encryptedValue) => {
                           // console.log(eventObj.value, "WEBENGAGE ENCRYPTED value: ", encryptedValue)
                           eventObj.value = encryptedValue;
                           webengage.track(eventName, eventObj);
                           userEvent("email", encryptedValue);
                        });
                        // console.log(userInfo.email, "INN WEBENGAGE TRACK EVENT: ", eventName, "---", eventObj);
                     }
                  }, 4000);
               } else {
                  // console.log("INN WEBENGAGE TRACK EVENT: >>>", eventName, "---", JSON.stringify(eventObj));
                  webengage.track(eventName, eventObj);
               }
            })
            .catch((error) => {
               throw Error(error.message);
            });
      } catch (error) {
         console.error("[trackEvent] ", error);
      }
   }

const userEvent = (key, value) => {
   // console.log("WEBENG USER EVENT: ", key, " -- ", value)
   if (!value) {
      return;
   }
   if (key === "custId") {
      webengage.user.login(value);
   } else if (key === "email" || key === "phone") {
      if (key === "phone") {
         webengage.user.login(value);
      }
      webengage.user.setAttribute(`we_hashed_${key}`, value);
   } else {
      webengage.user.setAttribute(key, value);
   }
};

const encryptUserData = (value) => {
   return new Promise((resolve, reject) => {
      Axios({
         method: "POST",
         url: URL_CONSTANT.ENCRYPT,
         data: {
            key: value,
         },
      })
         .then((response) => {
            // console.log("WEBENGAGE [encryptUserData] Success: ", response)
            resolve(response.data.EncryptedValue);
         })
         .catch((error) => {
            console.error("WEBENGAGE [encryptUserData] error: ", error);
            resolve("");
         });
   });
};

const getDate = (datestring) => {
   // console.log("WEBENGAGE datestring: ", datestring)
   const [day, month, year] = datestring.split("/");
   const date = new Date(+year, month - 1, +day);
   date.setHours(date.getHours() + 5);
   date.setMinutes(date.getMinutes() + 30);
   return date.toISOString().split("T")[0];
};

module.exports = {
   trackEvent,
   userEvent,
};
