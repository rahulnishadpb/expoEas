/**
 * @author Ankit Gupta
 * Request Logger
 * This file contains the request logger middleware for the application.
 */

import moment from "moment";
import { sendGoogleChatMessage } from "../services/webHook.service";
import { ERROR_LOG_KEYS, PB_CACHE } from "./constants";

const TIME_LOG_FORMAT = "YYYY-MM-DD HH:mm:ss:ms";

export const requestLogger = async (req, res, next) => {
   const startTime = moment().utcOffset("+05:30");
   console.log(
      `[Request IN] ${req.method} ${req.originalUrl} at ${startTime.format(TIME_LOG_FORMAT)}`
   );

   // Hook into the response's finish event
   res.on("finish", () => {
      const endTime = moment().utcOffset("+05:30");
      const duration = endTime.valueOf() - startTime.valueOf();
      console.log(
         `[Request OUT] ${req.method} ${req.originalUrl} - ${res.statusCode} - ${
            req.headers["user-agent"]
         } - PB_CACHE : ${res.locals?.headers?.[PB_CACHE]} at ${endTime.format(
            TIME_LOG_FORMAT
         )} (Duration: ${duration}ms)`
      );
      if (duration > 10000) {
         console.log(
            `[SLOW REQUEST] ${req.method} ${req.originalUrl} - ${res.statusCode} - PB_CACHE : ${
               res.locals?.headers?.[PB_CACHE]
            } at ${endTime.format(TIME_LOG_FORMAT)} (Start Time: ${startTime.format(
               TIME_LOG_FORMAT
            )}, Duration: ${duration}ms)`
         );
         sendGoogleChatMessage({
            [ERROR_LOG_KEYS.ERROR_INFO]: "*SLOW_REQUEST*",
            [ERROR_LOG_KEYS.METHOD]: req.method,
            [ERROR_LOG_KEYS.REQUEST_URL]: req.originalUrl,
            [ERROR_LOG_KEYS.REQ_HEADERS]: req.headers,
            [ERROR_LOG_KEYS.STATUS_CODE]: res.statusCode,
            [ERROR_LOG_KEYS.START_TIME]: startTime.format(TIME_LOG_FORMAT),
            [ERROR_LOG_KEYS.END_TIME]: endTime.format(TIME_LOG_FORMAT),
            [ERROR_LOG_KEYS.DURATION]: `${duration}ms`,
         });
      }
   });

   next(); // Pass control to the next middleware or route
};
