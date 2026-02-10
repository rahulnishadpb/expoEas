/**
 * @fileoverview This file contains the auth middleware.
 * todo : Add Internal Ip Whitelisting
 */
import mm from "micromatch";
import { HTTP_STATUS } from "./constants";

export const PROTECTED_PATH_PATTERNS = Object.freeze(
   [{ path: "/internal/**", baseUrl: "" }].map(({ path, baseUrl }) => {
      return mm.makeRe(`${baseUrl}${path}`, { strict: true, dot: true, nocase: true });
   })
);

console.log("PROTECTED_PATH_PATTERNS:: ", PROTECTED_PATH_PATTERNS);

const bypassProtectedPaths = ["/internal/status", "/internal/status/"];

/**
 * Middleware function to handle authentication for protected paths.
 *
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 * @param {Function} next - The next middleware function.
 *
 * @returns {void}
 *
 * @description
 * This middleware checks if the request is for a protected path and verifies the authorization token.
 * If the authorization token is missing or invalid, it sends an appropriate error response.
 * If the authorization token is valid, it calls the next middleware function.
 *
 */
export const auth = async (req, res, next) => {
   console.log("PROTECTED_PATH_PATTERNS REQ:: ", req.originalUrl);
   const AuthToken = process.env.REDIS_AUTH;

   if (!AuthToken) {
      res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).send({
         errorMessage: "FORBIDDEN",
         message: "You do not have permission to access this resource.",
      });
      return;
   }

   if (bypassProtectedPaths.includes(req.originalUrl)) {
      next();
      return;
   }

   if (PROTECTED_PATH_PATTERNS.some((regex) => regex.test(req.originalUrl))) {
      if (!req.headers.authorization) {
         throw new Error("Authorization header is missing");
         // res.status(HTTP_STATUS.UNAUTHORIZED).send({
         //    errorMessage: "UnAuthorized",
         //    message: "You do not have permission to access this resource.",
         // });
         // return;
      }

      if (req.headers.authorization !== AuthToken) {
         throw new Error("Invalid Authorization header");
         // res.status(HTTP_STATUS.UNAUTHORIZED).send({
         //    errorMessage: "Invalid Creds",
         //    message: "You do not have permission to access this resource.",
         // });
         // return;
      }
   }
   next();
};
