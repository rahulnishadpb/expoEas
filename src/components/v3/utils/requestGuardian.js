/**
 * @author Ankit Gupta
 * Request Guardian
 * This file contains the request guardian middleware for the application.
 */
import ServerInstance from "../services/serverInstance.service";
import { HTTP_STATUS } from "./constants";
import { URL_CONSTANT } from "./urls";
const blockedUserAgents = ["Google-PageRenderer Google"]; // Example blocked user agents
let internalIps = null;

/**
 * Middleware function to handle request validation and augmentation.
 *
 * @param {object} req - The request object.
 * @param {object} res - The response object.
 * @param {Function} next - The next middleware function in the stack.
 *
 * @returns {Promise<void>} - A promise that resolves when the middleware is complete.
 */
export const requestGuardian = async (req, res, next) => {
   const userAgent = req.get("User-Agent");
   const clientIpAddress = (req.headers["x-forwarded-for"] || req.connection.remoteAddress)?.split(
      ","
   )[0];
   /**
    * add clientIpAddress to req object
    */
   req.clientIpAddress = clientIpAddress;

   /**
    * Check if internal ips are fetched, if not , fetch them
    */
   if (!internalIps) {
      internalIps = new Set(await getInternalIps());
   }

   /**
    * add isInternalRequest to req object
    */
   req.isInternalRequest = internalIps instanceof Set ? internalIps.has(clientIpAddress) : false;

   /**
    * @note : here we are allowing all requests which don't have user agent
    */
   if (userAgent && blockedUserAgents.some((blockedUA) => userAgent.includes(blockedUA))) {
      console.info("Blocked User Agent:: ", userAgent);
      res.status(HTTP_STATUS.FORBIDDEN).send("Access Denied");
      return;
   }

   next();
};

async function getInternalIps() {
   try {
      const res = await ServerInstance.get(URL_CONSTANT.GET_INTERNAL_IPS);
      return res?.data.internalIps?.map(({ ip_address }) => ip_address) || [];
   } catch (error) {
      console.error("Error fetching internal ips:: ", error);
      return [];
   }
}
