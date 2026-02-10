import React from "react";
import path from "path";
import { Provider } from "react-redux";
import { StaticRouter } from "react-router-dom";
import { renderToString } from "react-dom/server";
import { ChunkExtractor } from "@loadable/server";
import moment from "moment";
import App from "../app";
import store from "./../store/store";
import { sendGoogleChatMessage } from "./webHook.service";
import { URL_CONSTANT } from "../utils/urls";
import ServerInstance from "./serverInstance.service";
import { renderFullPage } from "./html.service";
import {
   CountryProductIds,
   HTTP_STATUS,
   PB_CACHE,
   PB_CACHE_DISABLED,
   ReducerConstant,
   ERROR_LOG_KEYS,
   PUBLIC_FOLDER,
   SOURCE_ID,
   X_ORIGINAL_URL,
} from "../utils/constants";

const webStats = path.resolve(__dirname, `../${PUBLIC_FOLDER}/loadable-stats.json`);

export async function errorHandler(error, req, res, next) {
   if (res.headersSent) {
      res.end();
      return;
   }
   try {
      const { query, url, headers } = req;
      const webExtractor = new ChunkExtractor({ statsFile: webStats });
      const preloadedState = {};
      const deviceType = req.deviceTypeId;
      const isMobile = req.isMobile;
      const domain = headers["host"];
      const header = (await getHeaderData({ isMobile, reqUrl: url, domain })) || {};
      preloadedState[ReducerConstant.ROUTE_REDUCER] = {
         errorData: {
            isMobile,
            deviceType: deviceType,
            url: url,
            errorMessage: error.message,
            errorReqConfig: error.config,
         },
         ...header,
         isMobile,
      };
      const reduxStore = store(preloadedState);
      const html = renderToString(
         <Provider store={reduxStore}>
            <StaticRouter location={url} context={reduxStore.getState()}>
               <App />
            </StaticRouter>
         </Provider>
      );
      // const htmlString = "FIXED";
      const htmlString = await renderFullPage(
         html,
         preloadedState,
         "",
         url,
         null,
         res,
         false,
         null,
         webExtractor,
         null,
         "",
         domain
      );
      // incrementPageView(url, domain);

      res.set({
         "Cache-Control": "no-cache",
         "Content-Type": "text/html",
         [PB_CACHE]: PB_CACHE_DISABLED,
      });
      res.status(HTTP_STATUS.NOT_FOUND);
      res.send(htmlString);
   } catch (e) {
      console.log("Error in error handler", e);
      res.status(HTTP_STATUS.NOT_FOUND);
      res.setHeader(PB_CACHE, PB_CACHE_DISABLED);
      res.send("...oops something went wrong");
   } finally {
      if (error && error.message !== "JsonData not found") {
         const errorData = {
            [ERROR_LOG_KEYS.ERROR_INFO]: "*ERROR_HANDLER*",
            [ERROR_LOG_KEYS.TIMESTAMP]: moment().utcOffset("+05:30").format("YYYY-MM-DD HH:mm:ss"),
            [ERROR_LOG_KEYS.STATUS_CODE]: res.status || HTTP_STATUS.NOT_FOUND,
            [ERROR_LOG_KEYS.MESSAGE]: error.message || "An error occurred",
            [ERROR_LOG_KEYS.REQUEST_URL]: req.originalUrl,
            [ERROR_LOG_KEYS.USER_AGENT]: req.headers["user-agent"],
            [ERROR_LOG_KEYS.METHOD]: req.method,
            [ERROR_LOG_KEYS.CLIENT_IP]: req.clientIpAddress || req.ip,
            [ERROR_LOG_KEYS.IS_INTERNAL_IP]: req.isInternalRequest,
            [ERROR_LOG_KEYS.ERROR_TYPE]: error.name || "UnknownError",
            [ERROR_LOG_KEYS.STACK_TRACE]: error.stack || "No stack trace available",
         };
         console.error("[...In Error Middlewear]", errorData);
         sendGoogleChatMessage(errorData);
      }
   }
}

const flatContent = (content = []) => {
   let productsList = content.flatMap((item) =>
      item.contentType === "dropdown" ? item.content : []
   );

   productsList = productsList.reduce((accum, currVal) => {
      accum.push(currVal);
      currVal.content.map((item, idx) => {
         if (item.contentType === "heading") {
            accum.push(item);
            currVal.content.splice(idx, 1);
            return {};
         } else {
            return item;
         }
      });
      // currVal.content = content;
      return accum;
   }, []);
   return productsList;
};

async function getHeaderData({ isMobile, reqUrl, domain }) {
   let url = URL_CONSTANT.GET_HEADER_LOGO;

   let headers = {
      countryproductId: CountryProductIds.HOME,
      sourceId: isMobile ? SOURCE_ID.PB_UAE_MOBILE : SOURCE_ID.PB_UAE_DESKTOP,
      refererUrl: domain,
      [X_ORIGINAL_URL]: reqUrl,
   };

   try {
      const response = await ServerInstance.get(url, {
         handlerEnabled: true,
         headers,
      });

      if (isMobile) {
         response.data.header = flatContent(response.data.header);
      }

      return response && response.data;
   } catch (e) {
      console.log("Error in getHeaderData", e);
      return null;
   }
}
