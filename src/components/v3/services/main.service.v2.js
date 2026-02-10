require("babel-polyfill");
import "regenerator-runtime/runtime";
import { Provider } from "react-redux";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { matchRoutes } from "react-router-config";
import * as React from "react";
import { ChunkExtractor } from "@loadable/server";
import {
   CountryProductIds,
   DEFAULT_DOMAIN_ID,
   HEALTH_MARKETING_V2_PAGE_URL,
   PAGE_TYPE_IDS,
   PB_CACHE,
   PB_CACHE_DISABLED,
   PB_CACHE_STORED,
   ProductIdsWithName,
   PUBLIC_FOLDER,
   // QuotesFetchProductPageTypeMap,
   ReducerConstant,
   X_ORIGINAL_URL,
} from "../utils/constants";
import store from "./../store/store";
import App from "./../app";
import config from "./../config/config";
import Routes from "./../routes.js";
import { URL_CONSTANT } from "../utils/urls";
import { renderFullPage } from "./html.service.js";
import {
   getActualNameFromUrl,
   getPageDescription,
   getPageNameFallbackTitle,
   getPageTitle,
   getProductIdFromArticleUrl,
   getUrl,
   isDarkModeEnabled,
} from "../utils/utils";
// import { getDeviceType } from "./../utils/deviceUtils";
import {
   articlePreviewPageHandler,
   ceoBlogPageHandler,
   ceoBlogPopularPostsDataHandler,
   exitIntentDataHandler,
   fetchBUJounreyElement,
   footerPopupDataHandler,
   getBestQuotes,
   getDynamicTableData,
   getfirstFieldOptions,
   getHeaderCall,
   getLatestArticles,
   getLinks,
   getNetworkList,
   getPageInternalConfig,
   getProductJourneyElement,
   getRatingAndReviewsData,
   getRatingData,
   getUploadJson,
   getUserForm,
   glossaryPageHandler,
   homeBannerDataHandler,
   isMobile,
   isUserFormV2,
   newsAndupdatePageHandler,
   replaceWildCards,
   updateDataArr,
   getDefaultResponseHeaders,
   incrementPageView,
   getFooterLinks,
} from "./renderHelper.service";
import routeDataService from "./routeData.service";
import path from "path";
import { buildMetaTags } from "./common.service";
import cacheService from "./cache.service";
import { isEmpty } from "../utils/jsUtils.js";
import ServerInstance from "./serverInstance.service";
import { sendGoogleChatMessage } from "./webHook.service.js";
import ExtractStyle from "../utils/ExtractStyle.js"

const { isNil, find } = require("lodash");

const webStats = path.resolve(__dirname, `../${PUBLIC_FOLDER}/loadable-stats.json`);

export const getPage = async (req, res) => {
   /**
    * set headers
    */
   res.set({
      ...getDefaultResponseHeaders(),
      "Content-Type": "text/html",
      "Cache-Control": "no-cache",
      [PB_CACHE]: PB_CACHE_STORED,
   });
   const htmlString = await renderHandler(req, res, req.redisKey);
   res.send(htmlString);
};

export const renderHandler = async (req, res, redisKey) => {
   let pageNumber = 1;

   if (req.url.indexOf("?") > -1) {
      req.url = req.url.slice(0, req.url.indexOf("?"));
   }

   if (req.query.page) {
      pageNumber = parseInt(req.query.page);
   }

   const initiator = req.query.initiator;

   const isMobileRequest = req.isMobile;

   const deviceType = req.deviceTypeId;

   // const isMobileRequest = isMobile(req.headers["user-agent"]);

   // const deviceType = getDeviceType();

   const domain = req.headers["host"];

   const isPbmib = domain.indexOf("pbmib") > -1;

   const isArabicPage = req.url.includes("ar-ae");

   const isMarketingPage = req.url.includes("/apply/") || req.url.includes("/buy-insurance/");

   // Article Preview Page
   const isArticlePreviewPage =
      req.url.indexOf("/articles") > -1 && req.url.indexOf("/articles") === 0;

   const isProductArticlePage =
      (req.url.endsWith("/articles") || req.url.endsWith("/articles/")) &&
      req.url.indexOf("/articles") !== 0;

   const isSitemap = req.url.indexOf("/sitemap") > -1;

   const isAuthorPage = req.url.indexOf("/author") > -1 && req.url.indexOf("/author") === 0;

   const isAuthorDetailPage = req.url.indexOf("/author") > -1 && req.url.length > 8;

   let articleProductId, authorName;

   if (isProductArticlePage) {
      articleProductId = getProductIdFromArticleUrl(req.url);
   }

   if (isAuthorDetailPage) {
      if (req.url.substr(-1) === "/") {
         req.url = req.url.substr(0, req.url.length - 1);
      }
      authorName = getActualNameFromUrl(req.url.split("/author/")[1] || "");
      req.url = req.url.substr(0, req.url.lastIndexOf("/"));
   }

   const isReviewsPreviewPage =
      req.url.indexOf("/reviews") === 0 ||
      req.url.endsWith("/reviews") ||
      req.url.endsWith("/reviews/");

   const isNewsAndUpdatePage =
      req.url.indexOf("/news-and-update") === 0 &&
      (req.url.endsWith("/news-and-update") || req.url.endsWith("/news-and-update/"));

   const isCeoBlogPage =
      req.url.indexOf("/ceo-blog") === 0 &&
      (req.url.endsWith("/ceo-blog") || req.url.endsWith("/ceo-blog/"));

   const isGlossaryPage =
      req.url.indexOf("/glossary") === 0 &&
      (req.url.endsWith("/glossary") || req.url.endsWith("/glossary/"));

   const isNewsAndUpdatePageDetailPage =
      req.url.indexOf("/news-and-update") !== 0 &&
      (req.url.endsWith("/news-and-update") || req.url.endsWith("/news-and-update/"));

   const isNRIPage = /^\/?health-insurance(-|\/)buy-insurance(-|\/)nri-care\/?$/.test(req.url);

   const webExtractor = new ChunkExtractor({ statsFile: webStats });

   const route = matchRoutes(Routes, req.url);

   /**
    * if route not found then throw error
    */
   if (!route || route.length === 0) {
      throw new Error("Route not found");
   }

   let preloadedState = {
      [ReducerConstant.DYNAMIC_PROPS]: {
         deviceType: deviceType,
         queryParams: req.query,
      },
   };

   let reduxStore = store(preloadedState);

   let html = "";

   let metaString = "";

   // Extracted Style
   const extractedStyle = new ExtractStyle();

   const url = getUrl(req.url);
   let routeObject = route[0];

   /**
    * if SSR is enabled then render dynamic component
    */
   if (routeObject.route && routeObject.route.ssrEnabled === true && routeObject.route.load) {
      // make api call to get context data.........
      let params = routeObject.match.params;
      let pageViewResponseData = null;
      let productArticle = null;
      let fonts = "";

      const promiseObj = {
         headerLogoData: getHeaderCall(isMobileRequest, req.query.sourceId, url, domain),
         latestProductArticles: getLatestArticles(url, true),
         routeData: routeDataService[routeObject.route.load](
            routeObject.route,
            params,
            url,
            domain,
            req.query,
            isMobileRequest,
            req.url
         ),
      };
      let { headerLogoData, latestProductArticles, routeData } = await mapPromiseResultsToObj(
         promiseObj
      );

      if (!headerLogoData) res.setHeader(PB_CACHE, PB_CACHE_DISABLED);

      if (routeData) {
         if (routeData[ReducerConstant.ROUTE_REDUCER].jsonData)
            preloadedState = {
               ...preloadedState,
               [ReducerConstant.ROUTE_REDUCER]: routeData[ReducerConstant.ROUTE_REDUCER],
            };
         // else throw new Error("RouteData not found");
      }

      if (
         isNil(preloadedState[ReducerConstant.ROUTE_REDUCER]?.jsonData) ||
         isEmpty(preloadedState[ReducerConstant.ROUTE_REDUCER].jsonData)
      ) {
         throw new Error("JsonData not found");
      }

      /**
       * Increment page view
       * No need to wait for response
       */
      incrementPageView(url, domain);

      let {
         jsonData: { metaData, schema },
         jsonData,
      } = preloadedState[ReducerConstant.ROUTE_REDUCER];

      const countryProductId = +metaData.countryProductId || null;

      const pageTypeId = +metaData.pageTypeId || null;

      const productSubTypeId = +metaData.productSubTypeId || null;

      const isRatingAvailable = metaData.isRatingAvailable || "NO";

      const languageId = metaData.languageId || 1;

      const pageAuthorId = metaData.pageAuthorId || '';

      const domainId = metaData.domainId || DEFAULT_DOMAIN_ID;

      const enableDarkMode = isDarkModeEnabled(
         countryProductId,
         pageTypeId,
         isMarketingPage,
         req.url,
         req.query?.journeyType
      );

      // Get Page Config
      const pageConfig = await getPageInternalConfig(req.url, countryProductId, pageTypeId, "MAIN");

      // extract style tag from html-string
      // console.time("EXTRACT")
      const updatedData = extractedStyle.extract(preloadedState[ReducerConstant.ROUTE_REDUCER].jsonData.data)
      preloadedState[ReducerConstant.ROUTE_REDUCER].jsonData.data = updatedData
      // console.timeEnd("EXTRACT")

      jsonData = await updateDataArr(jsonData, isMarketingPage, url, isArabicPage, req.url);

      const { isNewUiJourney = false, isNewTravelJourney = false } = isNewJourney(
         req,
         metaData,
         jsonData.data,
         isNRIPage,
         null,
         isMarketingPage
      );

      /**
       * @note : mutating jsonData object
       * populating latest Product articles
       */
      if (latestProductArticles && latestProductArticles.length > 0) {
         jsonData.data.map((component) => {
            if (component && component.type?.toLowerCase() === "articles") {
               component.content = [];
               latestProductArticles.forEach((product) => {
                  component.content.push(...product.articles);
               });
            }
            return component;
         });
      }

      const journeyPromise = {};

      if (isRatingAvailable === "YES") {
         journeyPromise.ratingData = getRatingData(isRatingAvailable, url, domain);
      }

      if (countryProductId !== CountryProductIds.HOME && pageTypeId !== PAGE_TYPE_IDS.PODCAST) {
         journeyPromise.userForm = getUserForm(
            countryProductId,
            pageTypeId,
            req.url,
            req.query,
            domain,
            isNewUiJourney,
            productSubTypeId
         );
      }

      let journeyElementData = null; // @usecase : inheritFromBu

      if (metaData.inheritFromBu !== undefined) {
         if (metaData.inheritFromBu) {
            journeyElementData = await fetchBUJounreyElement(countryProductId);
         }
      } else if (
         ![1, 3, 4].includes(pageTypeId) &&
         !url.includes("ar-ae") &&
         url !== "golf-credit-cards-cct"
      ) {
         journeyElementData = await fetchBUJounreyElement(countryProductId);
      }

      /**
       * @note : mutating jsonData object
       * Getting Data from Requests dependent on page json
       */
      jsonData.data.forEach((component) => {
         if (component.type === "LINKS" && component.hasOwnProperty("linksRequestParams")) {
            // get Links Data for all page types except "Articles"
            if (
               component.linksRequestParams &&
               component.linksRequestParams.pageTypeId &&
               component.linksRequestParams.pageTypeId !== 2
            ) {
               journeyPromise.links = getLinks(component, domain, isArabicPage, url);
            }
         } else if (component.type === "JOURNEY_ELEMENT") {
            if (metaData.inheritFromBu !== undefined) {
               if (metaData.inheritFromBu) {
                  journeyPromise.journeyElement = getProductJourneyElement(
                     component,
                     countryProductId,
                     domain,
                     jsonData,
                     journeyElementData
                  );
               }
            } else if (
               ![1, 3, 4].includes(pageTypeId) &&
               !url.includes("ar-ae") &&
               url !== "golf-credit-cards-cct"
            ) {
               journeyPromise.journeyElement = getProductJourneyElement(
                  component,
                  countryProductId,
                  domain,
                  jsonData,
                  journeyElementData
               );
            }
            // get Product Journey Element
         } else if (component.type === "HOSPITALS_NETWORK") {
            journeyPromise.hospitalsNetwork = getNetworkList(component, url);
         } else if (component.type === "QUOTE") {
            const isRelevantPageType = [PAGE_TYPE_IDS.BU].includes(pageTypeId);
            const isRelevantProduct = [
               CountryProductIds.CREDIT_CARDS,
               CountryProductIds.TERM_INSURANCE,
               CountryProductIds.HEALTH_INSURANCE,
            ].includes(countryProductId);
            const isRelevantUrl = ["credit-cards", "term-insurance"].includes(
               url
            );
            if (
               (isRelevantPageType && isRelevantProduct && isRelevantUrl) ||  [CountryProductIds.HEALTH_INSURANCE].includes(countryProductId)
               // ||
               // QuotesFetchProductPageTypeMap[countryProductId]?.includes(pageTypeId)
            ) {
               journeyPromise.quotes = getBestQuotes(
                  component,
                  isMobileRequest,
                  countryProductId,
                  pageTypeId,
                  domain
               );

            }
         } else if (component.type === "NAV_TABS") {
            component.tabs = component.tabs.map((tab) => {
               tab.content = tab.content.map((tabComponent, navCompIndex) => {
                  if (tabComponent.type === "HOSPITALS_NETWORK") {
                     journeyPromise.hospitalsNetwork = getNetworkList(tabComponent, url);
                  } else if (tabComponent.type === "QUOTE") {
                     const isRelevantPageType = [PAGE_TYPE_IDS.CREDIT_CARD_OFFERS].includes(
                        pageTypeId
                     );
                     const isRelevantProduct = [
                        CountryProductIds.CREDIT_CARDS,
                        CountryProductIds.TERM_INSURANCE,
                        CountryProductIds.HEALTH_INSURANCE,
                     ].includes(countryProductId);
                     const isRelevantUrl = ["credit-cards", "term-insurance"].includes(
                        url
                     );
                     if (
                        (isRelevantPageType && isRelevantProduct && isRelevantUrl) ||  [CountryProductIds.HEALTH_INSURANCE].includes(countryProductId)
                        // ||
                        // QuotesFetchProductPageTypeMap[metaData.countryProductId]?.includes(
                        //    pageTypeId
                        // )
                     ) {
                        journeyPromise.quotes = getBestQuotes(
                           tabComponent,
                           isMobileRequest,
                           countryProductId,
                           pageTypeId,
                           domain
                        );
                     }
                  }
                  return tabComponent;
               });
               return tab;
            });
         } else if (component.type === "DYNAMIC_DATA_TABLE") {
            journeyPromise.dynamicTable = getDynamicTableData(countryProductId, component);
         }
      });

      let { userForm, ratingData, links, journeyElement, hospitalsNetwork, quotes, dynamicTable } =
         await mapPromiseResultsToObj(journeyPromise);

      if (userForm) {
         if (isNil(userForm.data)) {
            res.setHeader(PB_CACHE, PB_CACHE_DISABLED);
         } else {
            jsonData["userForm"] = await modifyFirstFoldField(userForm.data, metaData, req);
         }
      }

      if (isProductArticlePage || isNewsAndUpdatePageDetailPage) {
         if (isNewsAndUpdatePageDetailPage) {
            let isNewsAndUpdatePageComponent = find(jsonData.data, {
               type: "NEWS_AND_UPDATE_DETAIL_PAGE",
            });
            const { productId = 0 } = isNewsAndUpdatePageComponent;
            articleProductId = productId;
         }

         if (articleProductId && pageNumber) {
            const pageTypeId = isNewsAndUpdatePageDetailPage
               ? PAGE_TYPE_IDS.NEWS_AND_UPDATE
               : PAGE_TYPE_IDS.ARTICLES;
            let _url = URL_CONSTANT.GET_ARTICLE(
               articleProductId,
               pageTypeId,
               DEFAULT_DOMAIN_ID,
               (pageNumber - 1) * 10
            );

            let response = await ServerInstance.get(_url, {
               headers: { refererUrl: `${domain}${req.url}`, [X_ORIGINAL_URL]: url },
            });

            if (response && +response.status === 200) {
               productArticle = response && response.data;
               productArticle.isNewsAndUpdatePageDetailPage = isNewsAndUpdatePageDetailPage;
               if (productArticle && productArticle.productArticles?.length === 0) {
                  throw new Error("[isProductArticlePage] Requested pageData is Not Available");
               }
            }
         }
      }

      if (isNewsAndUpdatePage) {
         preloadedState[ReducerConstant.ROUTE_REDUCER].newsAndUpdatePageData =
            await newsAndupdatePageHandler();
      }

      if (isGlossaryPage) {
         preloadedState[ReducerConstant.ROUTE_REDUCER].glossaryPageData =
            await glossaryPageHandler();
      }

      if (isArticlePreviewPage) {
         preloadedState[ReducerConstant.ROUTE_REDUCER].articlePageData =
            await articlePreviewPageHandler();
      }

      if (isCeoBlogPage) {
         preloadedState[ReducerConstant.ROUTE_REDUCER].ceoBlogPageData = await ceoBlogPageHandler();
         preloadedState[ReducerConstant.ROUTE_REDUCER].ceoBlogPopularPostsData =
            await ceoBlogPopularPostsDataHandler();
      }

      preloadedState[ReducerConstant.ROUTE_REDUCER] = {
         ...preloadedState[ReducerConstant.ROUTE_REDUCER],
         productArticle: productArticle,
         isMobile: isMobileRequest,
         deviceType: deviceType,
         url: req.url,
         ratingObject: ratingData ? getRatingObj(ratingData.data, jsonData) : null,
         dynamicTableData: await fetchDynamicTable(jsonData.data, url, domain),
         articleProductId: articleProductId,
         isPbmib: isPbmib,
         pageNumber: pageNumber,
         pageData: pageViewResponseData,
         authorsData:
            isAuthorPage && !isAuthorDetailPage ? await getAuthorsData(url, domain) : null,
         authorData: isAuthorDetailPage
            ? await getAuthorDetailPageData(jsonData.data, authorName, url, domain)
            : null,
         isArticle:
            isArticlePreviewPage || isProductArticlePage || pageTypeId === PAGE_TYPE_IDS.ARTICLES,
         headerData: (headerLogoData && headerLogoData.header) || null,
         logoData: (headerLogoData && headerLogoData.logo) || null,
         shortLogoData: (headerLogoData && headerLogoData.shortLogo) || null,
         isHomeScreenHeaderRequest : (headerLogoData && headerLogoData.isHomeRequest) || url == '',
         sitemapData: isSitemap ? await getSiteMapPageData(url, domain) : [],
         isAuthorDetailPage: isAuthorDetailPage,
         isArabicPage: isArabicPage,
         queryParams: req.query,
         reviewsPreview: isReviewsPreviewPage
            ? await getReviewPreviewPageData(jsonData.data, req.url, req.query)
            : null,
         isYknp: url.includes("yknp"),
         isNewUiJourney: isNewUiJourney,
         isNewTravelJourney: isNewTravelJourney,
         isNRIPage,
         isUserFormV2: isUserFormV2(countryProductId, pageTypeId, req.query, isMarketingPage),
         exitIntentData: await exitIntentDataHandler(countryProductId, 'EXIT_INTENT', languageId, url),
         footerPopupData: await footerPopupDataHandler(countryProductId, productSubTypeId, 'FOOTER_POPUP', languageId, url),
         homeBannerData: await homeBannerDataHandler(countryProductId),
         ratingAndReviewsData: await getRatingAndReviewsData(),
         footerLinks: await getFooterLinks(),
         pageAuthor: pageAuthorId ? await getAuthorsData(url, domain, domainId, pageAuthorId) : null
      }; 

      // Replace Wildcards
      preloadedState[ReducerConstant.ROUTE_REDUCER] = await replaceWildCards(
         preloadedState[ReducerConstant.ROUTE_REDUCER], req.url
      );

      metaString = isReviewsPreviewPage
         ? buildMetaTags(preloadedState[ReducerConstant.ROUTE_REDUCER].jsonData.metaData.metaTags, isReviewsPreviewPage, req.query, metaData.pageImageUrl)
         : jsonData
            ? buildMetaTags(preloadedState[ReducerConstant.ROUTE_REDUCER].jsonData.metaData.metaTags, undefined, undefined, metaData.pageImageUrl)
            : null;

      reduxStore = store(preloadedState);

      const InitialComponent = (
         <Provider store={reduxStore}>
            <StaticRouter location={req.url} context={reduxStore.getState()}>
               <App />
            </StaticRouter>
         </Provider>
      );
      const storeState = reduxStore.getState();
      const jsx = webExtractor.collectChunks(InitialComponent);
      html = renderToString(jsx);

      if (html.length < 10) {
         res.setHeader(PB_CACHE, PB_CACHE_DISABLED);
         /**
          * log to workspace chat
          */
         sendGoogleChatMessage({
            errorIn: "*RENDER_TO_STRING*",
            errorMessage:
               "htmlString generation failed on server side, page switched to csr rendering",
            url,
            originalUrl: req.originalUrl,
            isMobile: isMobileRequest,
            htmlLength: html.length,
            userAgent: req.get("User-Agent"),
            html,
         });
      }

      if (pageTypeId === PAGE_TYPE_IDS.ARTICLES && schema && !isEmpty(schema)) {
         schema.publisher.logo.url =
            "https://cdn.policybazaar.ae/pbuae/images/policybazaar-uae-logo.jpg";
         schema.author = {
            "@type": "Organization",
            name: "PolicyBazaar UAE",
            url: "https://www.policybazaar.ae/",
         };
         schema.url = schema.url.replace("undefined", "https://www.policybazaar.ae/");
      }

      return await renderFullPage(
         html,
         storeState,
         metaString,
         url,
         schema,
         res,
         isPbmib,
         countryProductId,
         webExtractor,
         fonts,
         initiator,
         domain,
         extractedStyle,
         redisKey,
         pageConfig,
         enableDarkMode
      );
   }

   /**
    * if SSR is disabled then render static component
    */
   if (routeObject.route && !routeObject.route.ssrEnabled) {
      let storeState = reduxStore.getState();
      storeState[ReducerConstant.ROUTE_REDUCER] = {
         isMobile: isMobileRequest,
         queryParams: req.query,
         url: req.url,
      };
      if (
         routeObject.route.path.includes("/business-insurance") ||
         routeObject.route.path.includes("/thank-you")
      ) {
         storeState[ReducerConstant.ROUTE_REDUCER].countryProductId =
            CountryProductIds.SME_INSURANCE;
      }
      return await renderStaticComp(
         routeObject,
         html,
         storeState,
         metaString,
         url,
         "",
         res,
         isPbmib,
         null,
         webExtractor,
         initiator,
         isMobileRequest,
         domain,
         req.query
      );
   }
};

/**
 * Deperacted
 */
function isNewJourney(
   req = {},
   metaData = {},
   data = [],
   isNRIPage = false,
   journeyElementData,
   isMarketingPage = false
) {
   try {
      // let bannerType;
      // if (metaData.inheritFromBu || journeyElementData?.journeyData?.[0].bannerType) {
      //     bannerType = journeyElementData?.journeyData?.[0].bannerType
      // } else {
      //     bannerType = data.find((component) => component.type === "JOURNEY_ELEMENT")?.journeyData?.[0].bannerType
      // }

      // const isEnable = (req.url.includes("/buy-insurance/") && !isNRIPage)
      //     || (bannerType == BANNER_TYPE_USED_FOR.SEO_HEALTH_INSURANCE && !isNRIPage);

      const isEnable =
         +req.query.journeyType === 6 ||
         +req.query.journeyType === 7 ||
         (isMarketingPage && !isNRIPage && req.url !== HEALTH_MARKETING_V2_PAGE_URL);

      const isNewUiJourney =
         isEnable && metaData.countryProductId === CountryProductIds.HEALTH_INSURANCE;

      const isNewTravelJourney = metaData.countryProductId === CountryProductIds.TRAVEL_INSURENCE;

      return { isNewUiJourney, isNewTravelJourney };
   } catch (error) {
      console.error("[..isNewJourney] ", error);
      return {};
   }
}

const renderStaticComp = async (
   routeObject,
   html,
   storeState,
   metaString,
   url,
   schema,
   res,
   isPbmib,
   countryProductId,
   webExtractor,
   initiator = "",
   isMobileRequest,
   domain,
   queryParams = {}
) => {
   // let preloadedState = storeState;
   if (routeObject && routeObject.match && routeObject.match.url === "/raise-a-query/") {
      metaString = "<title>Register your complaint, query, or concern. - Policybazaar.ae</title>";
   } else if (
      routeObject &&
      routeObject.match &&
      routeObject.match.url &&
      (routeObject.match.url.includes("/DAFSA") || routeObject.match.url.includes("/dafsa"))
   ) {
      metaString = "<title>Policybazaar.ae: Exclusive Insurance benefits for DAFZA</title>";
   } else if (
      routeObject &&
      routeObject.match &&
      routeObject.match.url &&
      (routeObject.match.url.includes("/business-insurance") ||
         routeObject.match.url.includes("/thank-you"))
   ) {
      metaString = routeObject.match.url.includes("/business-insurance")
         ? `<title>Business Insurance in Dubai, UAE | Instant Online Quotes</title>
            <meta name="description" content="Business Insurance Dubai - Protect your business with the right coverage in Dubai & the UAE. Compare plans and get cheapest business insurance costs today.">
            <link rel="canonical" href="${config.BASE_PATH}/business-insurance/" />
            <link rel="alternate" href="${config.INDIA_BASE_PATH}/commercial-insurance/business-insurance/" hreflang="en-IN" />
            <link rel="alternate" href="${config.BASE_PATH}/business-insurance/" hreflang="en-AE" />`
         : "";

      try {
         const response = await getHeaderCall(isMobileRequest, queryParams.sourceId, url, domain);
         if (response) {
            // add header data to store state
            storeState[ReducerConstant.ROUTE_REDUCER].header = response.header;
            storeState[ReducerConstant.ROUTE_REDUCER].logo = response.logo;
            storeState[ReducerConstant.ROUTE_REDUCER].shortLogo = response.shortLogo;
         }

         storeState[ReducerConstant.ROUTE_REDUCER].ratingAndReviewsData =
            await getRatingAndReviewsData();
         storeState[ReducerConstant.ROUTE_REDUCER].jsonData = await cacheService.getComponentConfig(
            null,
            null,
            "CONTACT_US_FORM"
         );
         // preloadedState = { routeReducer: storeState };
      } catch (e) {
         console.error("getHeaderCall error:", e);
      }
   } else if (routeObject.match?.url === "/upload/") {
      try {
         const response = await getHeaderCall(isMobileRequest, queryParams.sourceId, url, domain);
         if (response) {
            // add header data to store state
            storeState[ReducerConstant.ROUTE_REDUCER].header = response.header;
            storeState[ReducerConstant.ROUTE_REDUCER].logo = response.logo;
            storeState[ReducerConstant.ROUTE_REDUCER].shortLogo = response.shortLogo;
            storeState[ReducerConstant.ROUTE_REDUCER].uploadJson = getUploadJson();
         }

         let reduxStore = store(storeState);

         const InitialComponent = (
            <Provider store={reduxStore}>
               <StaticRouter location={url} context={reduxStore.getState()}>
                  <App />
               </StaticRouter>
            </Provider>
         );
         const jsx = webExtractor.collectChunks(InitialComponent);
         html = renderToString(jsx);
      } catch (e) {
         console.error("getHeaderCall error:", e);
      }
   }

   return await renderFullPage(
      html,
      storeState,
      metaString,
      url,
      schema,
      res,
      isPbmib,
      countryProductId,
      webExtractor,
      initiator,
      domain
   );
};

async function fetchDynamicTable(data, url, domain) {
   let dynamicTableObject = find(data, { type: "DYNAMIC_TABLE" });
   if (isNil(dynamicTableObject)) return;
   try {
      if (!dynamicTableObject.fetchOptions) throw new Error("fetchOptions not found");
      const responseDynamicTable = await ServerInstance.get(dynamicTableObject.fetchOptions.url, {
         headers: { refererUrl: domain, "x-original-url": url },
      });
      return (responseDynamicTable && responseDynamicTable.data) || [];
   } catch (error) {
      console.error(
         `[dynamicTableData...] error : {  name : ${error?.name} , message : ${error?.message}  }`
      );
      /**
       * Todo : add webHook log
       */
   }
}

function getRatingObj(ratingData, jsonData) {
   const { worstRating, bestRating, averageRating, numberOfReviews } = ratingData;
   const title = getPageTitle({ jsonData });
   return {
      worstRating: worstRating.toFixed(1),
      bestRating: bestRating.toFixed(1),
      averageRating: averageRating.toFixed(1),
      numberOfReviews: numberOfReviews,
      name: getPageNameFallbackTitle(jsonData.metaData.pageName, title),
      description: getPageDescription(jsonData.metaData.metaTags),
   };
}

async function getSiteMapPageData(reqUrl, domain) {
   try {
      let response = await ServerInstance.get(URL_CONSTANT.GET_SITEMAP, {
         headers: { refererUrl: domain, "x-original-url": reqUrl },
      });
      return response && response.data;
   } catch (error) {
      console.error(
         `[...isSitemap] error : {  name : ${error?.name} , message : ${error?.message}  }`
      );
      /**
       * Force to 404 page
       */
      throw new Error(error);
   }
}

async function getReviewPreviewPageData(data, reqUrl, reqQuery) {
   const reviewsPageComponent = find(data, { type: "REVIEWS_PREVIEW" });
   const { productId = 0 } = reviewsPageComponent;
   let { page = 1, sortBy = "publishAt", sortOrder = "desc", limit = 10 } = reqQuery;
   page = parseInt(page);
   let skip = (page - 1) * 10;
   const queryObj = { product: productId, sortBy, sortOrder, limit, skip: skip };
   const _url = URL_CONSTANT.GET_REVIEWS_DATA(queryObj);

   try {
      let response = await ServerInstance.get(_url, {
         headers: { "x-original-url": reqUrl },
      });
      if (response && +response.status === 200) {
         if (response.data && response.data.result) {
            const { result = {} } = response.data;
            result.productName = ProductIdsWithName[productId];
            result.productId = productId;
            result.totalPages = Math.ceil(result.totalCount / 10);
            result.activePage = page;
         }
         const reviewsPreview = response.data && response.data.result;
         if (
            reviewsPreview.activePage > reviewsPreview.totalPages &&
            reviewsPageComponent.data?.length === 0
         ) {
            throw new Error("---[isReviewsPreviewPage] Requested pageData is Not Available");
         }
         return reviewsPreview;
      }
   } catch (error) {
      console.error("[isReviewsPreviewPage] ", error);
      /**
       * Force to 404 page
       */
      throw new Error(error);
   }
}

async function getAuthorDetailPageData(data, authorName, reqUrl, domain) {
   try {
      const response = await ServerInstance.get(URL_CONSTANT.GET_AUTHOR_BY_NAME(authorName), {
         headers: { refererUrl: domain, "x-original-url": reqUrl },
      });

      const authorData = response && response.data;
      find(data, { type: "BREADCRUMB" }).content.content.content.content.content = {
         content: {
            name: `${authorName}`,
         },
      };

      return authorData;
   } catch (error) {
      console.error(
         `[AuthorDetailPageData] error : { name : ${error?.name} , message : ${error?.message} }`
      );
   }
}

async function getAuthorsData(reqUrl, domain, domainId, pageAuthorId) {
   const response = await ServerInstance.get(URL_CONSTANT.GET_AUTHORS(domainId, pageAuthorId), {
      headers: { refererUrl: domain, "x-original-url": reqUrl },
   });
   return response && response.data;
}

/**
 * Executes all promises present in an object,
 * and maps each result to corresponding key in input object
 * @param promises
 * @returns
 */
async function mapPromiseResultsToObj(promises) {
   // Execute all promises
   const results = await Promise.all(Object.values(promises));
   // Fetch all keys in promise object
   const keys = Object.keys(promises);
   // Iterate over all results and map against keys in original object
   return results.reduce((result, r, index) => {
      result[keys[index]] = r;
      return result;
   }, {});
}

/**
 * useCase : function is used to modify userForm object for firstFold field options
 * @param {object} userForm
 * @param {object} metaData
 * @param {Request} req
 * @returns
 */
async function modifyFirstFoldField(userForm, metaData, req) {
   // get first field options
   if (userForm && userForm.showIndividualFields) {
      const firstField = userForm.sections[0].forms[0].rows[0].fields[0];
      if (
         firstField &&
         firstField.fieldType === "travel" &&
         firstField.fields &&
         firstField.fields.length
      ) {
         for (let i = 0; i < firstField.fields.length; i++) {
            const updatedField = await getfirstFieldOptions(
               firstField.fields[i],
               req.url,
               metaData.countryProductId,
               metaData.pageTypeId,
               metaData.countryId
            );
         }
      } else {
         const updatedField = await getfirstFieldOptions(
            firstField,
            req.url,
            metaData.countryProductId,
            metaData.pageTypeId,
            metaData.countryId
         );
      }
   } else if (userForm && userForm.screen && userForm.screen[0]?.fields?.[0]) {
      /**
       * @note : getFirstFieldOptions func will modify original userform object
       * handled firstFold option for userForm_v2
       */
      await getfirstFieldOptions(
         userForm.screen[0].fields[0],
         req.url,
         metaData.countryProductId,
         metaData.pageTypeId,
         metaData.countryId
      );
   }
   return userForm;
}

