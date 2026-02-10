import MobileDetect from 'mobile-detect';
import fs from 'fs';
// import { minify } from 'html-minifier';
import CleanCSS from 'clean-css';

// Services
import cacheService from "./cache.service";
import { getSourceId, flatContent } from "./common.service";


// Utils
import {
    getQuotesData,
    getRelatedWidgetContent,
    getNetworkHospitalsData,
    getCalculatorData,
    updateDoorWayContent,
    getBanner,
    getArticlesComponentTab,
    getReviewsComponentTab,
    getMultipleQuotesData,
    getCoverageWidgetData,
    isRequestFromMobile,
    getPodcasts,
    // flatContent, moved to common.service
    dateFormatHandler,
    disableExisitingLink,
    addLinkTokeyWord,
    getPolicyDetails,
    getCrossLinks,
    generateContent,
    getInsurancePartners,
    // extractStyleFromHtmlString,
    getUploadJson,
    getCreditCardQuotesFilterJson,
    getDisclaimerData
} from './../utils/serverUtils';
import { URL_CONSTANT } from './../utils/urls';
import { CountryProductIds, DEFAULT_DOMAIN_ID, MonthNames, ProductIdsWithName, CRITICAL_URLs, KEYWORD_TO_LINK, WEBENGAGE_PRODUCTS, INTERNAL_LINK_ENABLED_PRODUCT, PAGE_TYPE_IDS, FULL_WIDTH_PAGE_URL, SEO_PAGES, COMPONENT_TYPES, EnvConstant, X_ORIGINAL_URL, REVIEW_ENABLED_PRODUCTS, ARTICLE_ENABLED_PRODUCTS, allowedScriptDomains } from "./../utils/constants";

import { getPageNameFallbackTitle, getJourneyType, parsePodcasts, formatTermResponse, formatGroupHealthResponse, formatHealthResponse, isAbsoluteUrl } from './../utils/utils';
// Configs
import config from './../config/config';
import { sendGoogleChatMessage } from './webHook.service';
// // import FIELD_TYPE from '../components/prequoteV2/Fields/FieldTypeConstant';
//axios instance
import ServerInstance from './serverInstance.service';
import { cloneDeep } from '../utils/jsUtils';
import { flattenHeaderWithLabeledSeparators } from '../utils/utils'
import StorageUtils from '../../../utilities/StorageUtils';
import StorageKeys from '../../../utilities/keys/StorageKeys';


const getLang = (url) => {
    let lang = 'en';
    if (url.includes('ar-ae')) {
        lang = 'ar'
    }
    return lang;
}

const minifyCss = (input) => {
    var options = { /* options */ };
    var output = new CleanCSS(options).minify(input);
    return output.styles;
}

const getPreloadLinks = (publicPath, url) => {
    let host = process.env.CDN_HOST;
    if (publicPath.includes('cdnqa')) {
        host = process.env.CDNQA_HOST;
    }
    const links = [
        `<link rel="preload" as="image" href="${host}/common/images/logo.svg" />`,
        // `<link rel="preload" as="image" href="${host}/pbuae/images/pb-logo-dark.svg" />`
    ]
    return links.join('');
}

function _readFileAsync(filename) {
    return new Promise((resolve, reject) => {
        try {
            fs.readFile(filename, 'utf-8', (err, data) => {
                if (err) reject(err); else resolve(data);
            })
        } catch (err) {
            reject(err)
        }
    })
}

const getScriptTags = async (extractor, publicPath) => {
    try {
        // console.time('scriptElements')
        let scriptElements = extractor.getScriptElements()
        const scriptTags = scriptElements.map((element) => {
            // console.log("***************  ELEM: ", element)
            if (element.props.id) {
                return `<script id=${element.props.id} type=${element.props['type']}>
                    ${element.props.dangerouslySetInnerHTML.__html}
                </script>`
            } else {
                return `<script data-chunk=${element.props['data-chunk']} src=${element.props.src} defer></script>`
            }
        }).join('')
        // console.timeEnd('scriptElements')
        return scriptTags;
    } catch (error) {
        console.error(`[getScriptTags] error : {  name : ${error?.name} , message : ${error?.message} ,error : ${error} }`);
        sendGoogleChatMessage({
            errorIn: "*GET_SCRIPT_TAGS*",
            errorName: error && error.name,
            errorMessage: error && error.message,
            error: error && error.stack,
        })
        return ''
    }
}

const getLinkTags = async (extractor, publicPath, initiator = '') => {
    try {
        // console.time('getLinkTags')
        let styleElements = extractor.getStyleElements()
        const linkTags = styleElements.map((element) => {
            return `<link rel=${element.props.rel} href=${element.props.href} media="print" onload="this.media='all'; this.onload=null;">`
        }).join(' ')
        // console.timeEnd('getLinkTags')
        return linkTags;
    } catch (error) {
        console.error(`[getLinkTags] error : {  name : ${error?.name} , message : ${error?.message} ,error : ${error} }`);
        sendGoogleChatMessage({
            errorIn: "*GET_LINK_TAGS*",
            errorName: error && error.name,
            errorMessage: error && error.message,
            error: error && error.stack,
        })
        return ''
    }
}

const getStyleTags = async (extractor, publicFolder, isMobile = false, url, initiator = '') => {
    // console.log("[getStyleTags] ", publicFolder, isMobile, url, initiator)
    try {
        // NOTE: criticalUrls should be processed through seopage.service
        if (CRITICAL_URLs.includes(url)
            && process.env && process.env.MODE === "production"
        ) {
            let type = 'style';
            console.log('included', url)
            const device = isMobile ? 'mob' : 'web'
            let filePath = url ? `${process.env.CRITICAL_CSS_DIRECTORY}/${url}-${device}-critical.css` : `${process.env.CRITICAL_CSS_DIRECTORY}/${device}-critical.css`
            // console.time('getStyleTags')
            // validate path
            console.log(fs.existsSync(filePath), 'filePath: ', filePath)
            if (!fs.existsSync(filePath)) {
                console.log("GEN CRITICAL CSS...")
                type = 'link';
                filePath = `${process.env.CRITICAL_CSS_DIRECTORY}/${publicFolder}-main.css`;
                // generate critical css
                // initiator !== 'penthouse' && genCriticalCss(url);
            }
            const criticalStyles = await _readFileAsync(filePath);
            console.log(filePath, "criticalStyles: ", criticalStyles.length)
            const styleTags = `<style type="text/css" >${criticalStyles}</style>`
            // console.timeEnd('getStyleTags')
            return {
                type,
                tags: styleTags
            };
        } else {
            console.log('excluded')
            const styleTags = await getAllStyles(extractor, publicFolder)
            return {
                type: 'link',
                tags: styleTags
            };
        }
    } catch (error) {
        console.error(`[getStyleTags] error : {  name : ${error?.name} , message : ${error?.message} ,error : ${error} }`);
        // console.timeEnd('getStyleTags')
        sendGoogleChatMessage({
            errorIn: "*GET_STYLE_TAGS*",
            errorName: error && error.name,
            errorMessage: error && error.message,
            error: error && error.stack,
        })

        const styleTags = await getAllStyles(extractor, publicFolder)
        return {
            type: 'link',
            tags: styleTags
        };
    }
}

const getAllStyles = async (extractor, publicFolder) => {
    let styleElements = extractor.getStyleElements();
    const promises = [];
    styleElements.map(async (element) => {
        const path = element.props.href.split('/');
        const fileName = path[path.length - 1]
        promises.push(_readFileAsync(`${publicFolder}/${fileName}`));
    })

    const promiseResp = await Promise.all(promises)
    console.log(publicFolder, "CSS Length: ", promiseResp.join('').length)
    const styleTags = `<style type="text/css" >${promiseResp.join('')}</style>`
    return styleTags;
}

const getCSSPaths = (extractor, publicFolder) => {
    let styleElements = extractor.getStyleElements();
    // console.log("styleElements111: ", styleElements);
    return styleElements.map((element) => {
        const path = element.props.href.split('/');
        const fileName = path[path.length - 1]
        const filePath = `${publicFolder}/${fileName}`;
        return filePath;
    })
}

const getCSS = async (extractor, publicFolder) => {
    let styleElements = extractor.getStyleElements();
    const promises = [];
    styleElements.map(async (element) => {
        const path = element.props.href.split('/');
        const fileName = path[path.length - 1]
        promises.push(_readFileAsync(`${publicFolder}/${fileName}`));
    })

    const promiseResp = await Promise.all(promises)
    // console.log(publicFolder, "CSS Length: ", promiseResp.join('').length)
    // const styleTags = `<style type="text/css" >${promiseResp.join('')}</style>`
    return promiseResp.join('');
}

const isMobile = (params) => {
    let md = new MobileDetect(params);
    return md.mobile() != null ? md.mobile() : false
}

const getHeaderCall = async (isMobileRequest = false, sourceId, reqUrl = "", domain = 'policybazaar') => {
    let url = URL_CONSTANT.GET_HEADER_LOGO;
    let headers;
    try {

        headers = {
            countryproductid: 17,
            sourceId: sourceId || getSourceId(),
            refererUrl: StorageUtils.getDataFromStorage(StorageKeys.PREQUOTE_HREF),
            'x-original-url': reqUrl,
        }
        const response = await ServerInstance.get(url, {
            handlerEnabled: true,
            headers,
        });

        if (isMobileRequest) {
            if(reqUrl) response.data.header = flattenHeaderWithLabeledSeparators(response.data.header)  
            else response.data.header = flatContent(response.data.header);
        }

        return response && response.data
    } catch (error) {
        console.error(`[getHeaderCall] error : { name  : ${error?.name} , message : ${error?.message} , apiEndpoint : ${url} }`);
        // sendGoogleChatMessage({
        //     errorIn: "*GET_HEADER_CALL*",
        //     apiEndPoint : url ,
        //     reqUrl: reqUrl,
        //     reqHeaders : headers,
        //     errorName : error && error.name,
        //     errorMessage: error && error.message,
        //     error : error && error.stack,
        // })
    }
}

const getLatestArticles = async (url, flatResp) => {
    if (url === '') {
        // get latest articles
        // console.time('getLatestArticles')
        const domainId = DEFAULT_DOMAIN_ID;
        const productArticles = await ServerInstance.get(
            URL_CONSTANT.Get_LATEST_ARTICLES(domainId)
        );

        if (flatResp) {
            return productArticles && productArticles.data
        } else {
            return {
                type: 'latestProductArticles',
                latestProductArticles: productArticles && productArticles.data
            }
        }
    } else {
        return null;
    }
}

const isUserFormV2 = (productId, pageTypeId, reqQuery, isMarketing, type, productSubTypeId) => {
    const { journeyType } = reqQuery
    const _type = journeyType ? parseInt(journeyType) : (type || getJourneyType(productId, isMarketing, false, false, pageTypeId, productSubTypeId));
    const {
        CAR_INSURANCE,
        TW_INSURANCE,
        TRAVEL_INSURENCE,
        CREDIT_CARDS,
        PERSONAL_LOANS,
        CAR_LOANS,
        BANK_ACCOUNTS,
        INTERNATIONAL_MORTRAGES_LOANS,
        HOME_INSURANCE,
        TERM_INSURANCE,
        INVESTMENT,
        HEALTH_INSURANCE,
        CRITICAL_ILLNESS,
        GROUP_HEALTH,
        SME_INSURANCE,
        GROUP_LIFE,
        YACHT_INSURANCE,
        MARINE_INSURANCE,
        FIRE_ALLIED_PERILS,
        BUSINESS_INTERRUPTION_INSURANCE,
        D_AND_O,
        MEDICAL_MALPRACTICE,
        COMMERCIAL_GENERAL_LIABILITY,
        CYBER_RISK_INSURANCE,
        WORKMEN_COMPENSATION,
        PROFESSIONAL_INDEMNITY,
        COMMERCIAL_CRIME_INSURANCE,
        PRODUCT_LIABILITY,
        CONSTRUCTION_ALL_RISK,
        ERECTION_ALL_RISK,
        MACHINERY_BREAKDOWN,
        CONTRACTORS_PLANT_MACHINERY,
        EVENT_INSURANCE,
        MOTOR_FLEET_INSURANCE,
        TRADE_CREDIT_INSURANCE,
        PUBLIC_LIABILITY,
        INCOME_PROTECTION
    } = CountryProductIds

    let isUserForm_v2 = false;

    switch (productId) {
        case CAR_INSURANCE: {
            switch (_type) {
                case 10: case 12: case 15: case 16: case 17: {
                    isUserForm_v2 = true; break;
                }
            }
            break;
        }
        case TW_INSURANCE: {
            switch (_type) {
                case 3: {
                    isUserForm_v2 = true; break;
                }
            }
            break;
        }
        case TRAVEL_INSURENCE: {
            switch (_type) {
                case 8: case 11: {
                    isUserForm_v2 = true; break;
                }
            }
            break;
        }
        case HEALTH_INSURANCE: {
            switch (_type) {
                case 10: case 11: case 12: {
                    isUserForm_v2 = true; break;
                }
            }
            break;
        }
        case CREDIT_CARDS: {
            switch (_type) {
                case 8: case 9: case 10: {
                    isUserForm_v2 = true; break;
                }
            }
            break;
        }
        case PERSONAL_LOANS: {
            switch (_type) {
                case 5: {
                    isUserForm_v2 = true; break;
                }
            }
            break;
        }
        case HOME_INSURANCE: {
            switch (_type) {
                case 3: {
                    isUserForm_v2 = true; break;
                }
            }
            break;
        }
        case CAR_LOANS: {
            switch (_type) {
                case 4: {
                    isUserForm_v2 = true; break;
                }
            }
            break;
        }
        case BANK_ACCOUNTS: {
            switch (_type) {
                case 5: {
                    isUserForm_v2 = true; break;
                }
            }
            break;
        }
        case INTERNATIONAL_MORTRAGES_LOANS: {
            switch (_type) {
                case 3: {
                    isUserForm_v2 = true; break;
                }
            }
            break;
        }
        case TERM_INSURANCE: {
            switch (_type) {
                case 6: case 7: case 9: case 11: {
                    isUserForm_v2 = true; break;
                }
            }
            break;
        }
        case INVESTMENT: {
            switch (_type) {
                case 6: case 7: case 9: {
                    isUserForm_v2 = true; break;
                }
            }
            break;
        }
        case CRITICAL_ILLNESS: {
            switch (_type) {
                case 2: case 3: {
                    isUserForm_v2 = true; break;
                }
            }
            break;
        }
        case SME_INSURANCE:
        case WORKMEN_COMPENSATION:
            {
                switch (_type) {
                    case 4: {
                        isUserForm_v2 = true; break;
                    }
                }
                break;
            }
        case GROUP_HEALTH:
        case MARINE_INSURANCE:
        case FIRE_ALLIED_PERILS:
        case BUSINESS_INTERRUPTION_INSURANCE:
        case D_AND_O:
        case MEDICAL_MALPRACTICE:
        case COMMERCIAL_GENERAL_LIABILITY:
        case CYBER_RISK_INSURANCE:
        case PROFESSIONAL_INDEMNITY:
        case COMMERCIAL_CRIME_INSURANCE:
        case PRODUCT_LIABILITY:
        case CONSTRUCTION_ALL_RISK:
        case ERECTION_ALL_RISK:
        case MACHINERY_BREAKDOWN:
        case CONTRACTORS_PLANT_MACHINERY:
        case EVENT_INSURANCE:
        case MOTOR_FLEET_INSURANCE:
        case PUBLIC_LIABILITY:
            {
                switch (_type) {
                    case 3: {
                        isUserForm_v2 = true; break;
                    }
                }
                break;
            }
        case GROUP_LIFE:
        case YACHT_INSURANCE:
            {
                switch (_type) {
                    case 2: {
                        isUserForm_v2 = true; break;
                    }
                }
                break;
            }
        case TRADE_CREDIT_INSURANCE: {
            switch (_type) {
                case 1: {
                    isUserForm_v2 = true; break;
                }
            }
            break;
        }
        case INCOME_PROTECTION: {
            switch (_type) {
                case 1: {
                    isUserForm_v2 = true; break;
                }
            }
            break;
        }
        default: {
            console.error("[...isUserFormV2] Not implemneted for this product", productId)
        }
    }
    return isUserForm_v2;
}

const getUserForm = async (countryProductId, pageTypeId, reqUrl, reqQuery, domain, isNewUiJourney, productSubTypeId) => {
    if (countryProductId == 17 || pageTypeId == 39) return null;
    let userFormUrl = '';
    let headers;
    try {

        let sourceId = 2;
        const isMarketing = reqUrl.includes('/apply/') || reqUrl.includes('/buy-insurance/');
        const isNRIPage = /^\/?health-insurance(-|\/)buy-insurance(-|\/)nri-care\/?$/.test(reqUrl);

        /**
         * Special Case for Credit Card Quotes Filter
         */
        if ((reqQuery && reqQuery.journeyType == 6) && countryProductId == 7 && isMarketing) {
            const data = getCreditCardQuotesFilterJson();
            return {
                type: 'userForm',
                data: data
            }
        }

        /**
         * Select Journey Type
         */
        let type = (reqQuery && reqQuery.journeyType) ? ((countryProductId == 1 && reqQuery.journeyType == 9) ? 6 : parseInt(reqQuery.journeyType)) : getJourneyType(countryProductId, isMarketing, isNRIPage, isNewUiJourney, pageTypeId, productSubTypeId);


        /**
         * Special Case for yknp
         */
        if (reqUrl.includes('/yknp/')) {
            sourceId = 11;
            type = 3;
        }

        /**
         * Get Screen url
         */
        userFormUrl = URL_CONSTANT.CAR_USER_FORM(type, pageTypeId);

        /**
         * Set Headers
         */
        headers = {
            sourceId: sourceId,
            countryProductId: countryProductId,
            'accept-language': getLang(reqUrl),
            refererUrl: `${domain}${reqUrl}`,
            [X_ORIGINAL_URL]: reqUrl
        }

        let userFormRes = await ServerInstance.get(userFormUrl, { headers });

        /**
         * Enable userForm_v2
         */
        if (countryProductId && isUserFormV2(countryProductId, pageTypeId, reqQuery, isMarketing, type)) {
            return {
                type: 'userForm',
                data: userFormRes && userFormRes.data
            }
        }

        /**
         * Old User Form
         */
        return {
            type: 'userForm',
            data: userFormRes && userFormRes.data && userFormRes.data.jsonData && userFormRes.data.jsonData.userForm
        }

    } catch (error) {
        console.log(`[getUserForm] error : { name  : ${error?.name} , message : ${error?.message} , countryProductId : ${countryProductId} , reqUrl : ${reqUrl} , reqQuery : ${reqQuery} ,pageTypeId : ${pageTypeId} }`);
        // sendGoogleChatMessage({
        //     errorIn: "*GET_USER_FORM*",
        //     apiEndPoint: userFormUrl,
        //     reqHeaders : headers,
        //     errorName: error && error.name,
        //     errorMessage: error && error.message,
        //     error: error && error.stack,
        // })
        return {
            type: 'userForm',
            data: null
        };
    }
}

const incrementPageView = async (url, domain) => {
    // console.log('[incrementPageView]', url, domain)
    try {
        if (!url) {
            return null;
        }
        // console.time('incrementPageView')
        const pageViewResponse = await ServerInstance.post(URL_CONSTANT.INCREMENT_PAGE_VIEW,
            { url: url, domainId: DEFAULT_DOMAIN_ID }, { headers: { refererUrl: domain, 'x-original-url': url } })

        // console.timeEnd('incrementPageView')
        // console.log("pageViewResponse.data: ", pageViewResponse.data)
        return {
            type: 'pageViewResponse',
            pageViewResponseData: pageViewResponse && pageViewResponse.data
        }

    } catch (error) {
        console.error(`[incrementPageView] error : { url :${url} , name : ${error?.name} , message : ${error?.message} ,error : ${error} }`);
        // sendGoogleChatMessage({
        //     errorIn: "*INCREMENT_PAGE_VIEW*",
        //     url,
        //     apiEndPoint: URL_CONSTANT.INCREMENT_PAGE_VIEW,
        //     errorName: error && error.name,
        //     errorMessage: error && error.message,
        //     error: error && error.stack,
        // })
        return null
    }
}

const getRatingData = async (isRatingAvailable = "NO", url, domain) => {
    try {
        if (isRatingAvailable === "YES") {
            // console.time('getRatingData')
            let response = await ServerInstance.get(URL_CONSTANT.GET_RATING(url, DEFAULT_DOMAIN_ID), {
                headers: { refererUrl: domain }
            })
            // console.timeEnd('getRatingData')

            return {
                type: 'ratingData',
                data: response && response.data
            }
        } else {
            return null
        }

    } catch (error) {
        console.error(`[getRatingData] error : {  name : ${error.name} , message : ${error.message}  }`)
        sendGoogleChatMessage({
            errorIn: "*GET_RATING_DATA*",
            apiEndPoint: URL_CONSTANT.GET_RATING(url, DEFAULT_DOMAIN_ID),
            errorName: error && error.name,
            errorMessage: error && error.message,
            error: error && error.stack,
        })
        return null;
    }
}

const getLinks = async (component, domain, isArabicPage = false, url) => {
    try {
        // console.time(`getLinks ${component.linksRequestParams.pageTypeId}`)
        let { type = "LINKS", linksRequestParams: { productId = "default", pageTypeId = "default", productSubTypeId = "default" } = {} } = component
        let response = await ServerInstance.post(URL_CONSTANT.GET_LINKS, {
            ...component.linksRequestParams,
            domainId: DEFAULT_DOMAIN_ID,
            isArabicPage: isArabicPage
        }, {
            headers: { refererUrl: `${domain}/${url}` }
        })
        // console.timeEnd(`getLinks ${component.linksRequestParams.pageTypeId}`)
        const filteredProductJson = response && response.data;
        const linkArray = filteredProductJson.map(linkData => {
            return {
                url: linkData.url,
                name: getPageNameFallbackTitle(linkData.pageName || '', linkData.title),
                pageImageUrl: linkData.pageImageUrl,
                imageAltText: linkData.pageImageAltText,
                pageRanking: linkData.pageRanking,
                canonicalUrl: linkData.canonicalUrl
            }
        })
        component.links = linkArray;

        //------------------------ TITLE FIELD OVERWRITE ------------------------//
        const config = await cacheService.getComponentConfig(undefined, undefined, type, undefined);

        if (config !== undefined && JSON.stringify(config) !== '{}') {

            if (productId == 5 && pageTypeId == 3 && productSubTypeId) {    // Special Case For term-insurance and Provider pages"
                component.title = (config.titleObj[productId] && config.titleObj[productId][pageTypeId] && config.titleObj[productId][pageTypeId][productSubTypeId]) ? config.titleObj[productId][pageTypeId][productSubTypeId].title : config.titleObj[productId][pageTypeId]["default"].title
            } else {
                component.title = (config.titleObj[productId] && config.titleObj[productId][pageTypeId]) ? config.titleObj[productId][pageTypeId].title : config.titleObj[productId]["default"].title
            }

            // FALL_BACK_CASE 
            if (!component.title) {
                component.title = pageTypeId == 3 ? (ProductIdsWithName[productId] + ' Articles') :
                    ProductIdsWithName[productId].replace('Insurance', 'Insurers');
            }
        }

        return null;

    } catch (error) {
        console.error(`[getLinks] error : {  name : ${error.name} , message : ${error.message} }`, error)
        // sendGoogleChatMessage({
        //     errorIn: "*GET_LINKS*",
        //     errorName: error && error.name,
        //     errorMessage: error && error.message,
        //     error: error && error.stack,
        // })
        return null
    }
}

const getProductJourneyElement = async (component, productId, domain, jsonData, journeyElementData) => {
    // console.log("[getProductJourneyElement]")
    try {
        if (journeyElementData) {
            // component.title = journeyElementData.title
            // component.content = journeyElementData.content;
            component.coverImageUrl = journeyElementData.coverImageUrl;
            component.features = journeyElementData.features;
            component.coverImageAlt = journeyElementData.coverImageAlt;
            component.mobileCoverImage = journeyElementData.mobileCoverImage;
            component.featureInfo = journeyElementData.featureInfo;
            component.journeyData = journeyElementData.journeyData || [{
                coverImageUrl: journeyElementData.coverImageUrl,
                coverImageAlt: journeyElementData.coverImageAlt,
                featureInfo: journeyElementData.featureInfo,
                bannerType: ""
            }];
            component.journeyData.forEach(journeyBanner => {
                jsonData.hasNewJourneyBanners = (jsonData.hasNewJourneyBanners || journeyBanner.bannerType) ? true : false
            })
            const isOldBanner = !component.journeyData?.[0]?.bannerType
            if (component.firstFoldRating || component.journeyData?.[0]?.bannerType >= 4 || isOldBanner) {
                component.firstFoldRatingContent = await getFirstFoldRatingData(productId) || null;
            }
        }

        // console.log("journeyElementData: ", journeyElementData)
        return null;
    } catch (error) {
        console.error(`[getProductJourneyElement] error : {  name : ${error?.name} , message : ${error?.message} }`)
        sendGoogleChatMessage({
            errorIn: "*GET_PRODUCT_JOURNEY_ELEMENT*",
            errorName: error && error.name,
            errorMessage: error && error.message,
            error: error && error.stack,
        })
        return null
    }
}

const fetchBUJounreyElement = async (productId) => {
    if (!productId) return null;
    const domainId = DEFAULT_DOMAIN_ID;
    const url = URL_CONSTANT.GET_JOURNEY_ELEMENT(productId, domainId);
    try {
        let response = await ServerInstance.get(url, {
            headers: { refererUrl: "policybazaar" }
        })
        return response?.data || null;

    } catch (error) {
        console.error(`[fetchBUJounreyElement] error : {  name : ${error?.name} , message : ${error?.message} }`)
        // sendGoogleChatMessage({
        //     errorIn: "*FETCH_BU_JOURNEY_ELEMENT*",
        //     errorName: error && error.name,
        //     errorMessage: error && error.message,
        //     error: error && error.stack,
        //     // apiEndPoint: url
        // })
        return null;
    }
}

const getfirstFieldOptions = async (field, reqUrl, countryProductId = null, pageTypeId = null, countryId) => {
    // return;
    try {
        if (field.fetch && field.fetchOptions) {
            let { idKey = 'id', valueKey = 'name', url, param } = field.fetchOptions;

            let fieldValues = {
                countryProductId,
                pageTypeId,
                sourceCountryId: countryId,
            }

            if (param && Array.isArray(param) && param.length > 0) {
                for (const _param of param) {
                    const regex = new RegExp(`:${_param}`, "g");
                    let value;
                    if (fieldValues[_param] && typeof fieldValues[_param] === 'object' && fieldValues[_param].constructor === Object) value = fieldValues[_param][idKey];
                    else value = fieldValues[_param];

                    if (value) url = url.replace(regex, value);
                }
            }

            const optionsData = await ServerInstance.get(url, {
                headers: {
                    'x-original-url': reqUrl
                }
            });

            if (!optionsData) {
                return;
            }
            optionsData.data.map((item) => {
                return {
                    ...item,
                    id: item[idKey],
                    name: item[valueKey],
                    // img: item.img,
                    // availableInEdata: item.availableInEdata
                }
            });
            field.options = optionsData.data;
            field.fetch = false;
        }
        return field;
    } catch (error) {
        console.error(`[getfirstFieldOptions] error : {  name : ${error?.name} , message : ${error?.message} ,error :${error} }`)
        sendGoogleChatMessage({
            errorIn: "*GET_FIRST_FIELD_OPTIONS*",
            errorName: error && error.name,
            reqUrl,
            errorMessage: error && error.message,
            error: error && error.stack,
        })
        return;
    }
}

const getFonts = async () => {
    console.log('[getFonts]')
    try {
        // const url = 'https://fonts.googleapis.com/css2?family=Rubik:wght@300;400;500&display=swap'
        // console.time('getFonts')
        // let response = await Axios.get(url)
        // console.timeEnd('getFonts')
        // console.log(" FONTS: ",  response.data);


        return {
            type: 'fonts',
            // data: response && response.data
            data: `@font-face{font-family:Rubik;font-style:normal;font-weight:300;font-display:swap;src:url(https://fonts.gstatic.com/s/rubik/v14/iJWKBXyIfDnIV7nDrXyi0A.woff2) format('woff2');unicode-range:U+0590-05FF,U+20AA,U+25CC,U+FB1D-FB4F}@font-face{font-family:Rubik;font-style:normal;font-weight:300;font-display:swap;src:url(https://fonts.gstatic.com/s/rubik/v14/iJWKBXyIfDnIV7nPrXyi0A.woff2) format('woff2');unicode-range:U+0100-024F,U+0259,U+1E00-1EFF,U+2020,U+20A0-20AB,U+20AD-20CF,U+2113,U+2C60-2C7F,U+A720-A7FF}@font-face{font-family:Rubik;font-style:normal;font-weight:300;font-display:swap;src:url(https://fonts.gstatic.com/s/rubik/v14/iJWKBXyIfDnIV7nBrXw.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}@font-face{font-family:Rubik;font-style:normal;font-weight:400;font-display:swap;src:url(https://fonts.gstatic.com/s/rubik/v14/iJWKBXyIfDnIV7nMrXyi0A.woff2) format('woff2');unicode-range:U+0460-052F,U+1C80-1C88,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F}@font-face{font-family:Rubik;font-style:normal;font-weight:400;font-display:swap;src:url(https://fonts.gstatic.com/s/rubik/v14/iJWKBXyIfDnIV7nFrXyi0A.woff2) format('woff2');unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}@font-face{font-family:Rubik;font-style:normal;font-weight:400;font-display:swap;src:url(https://fonts.gstatic.com/s/rubik/v14/iJWKBXyIfDnIV7nDrXyi0A.woff2) format('woff2');unicode-range:U+0590-05FF,U+20AA,U+25CC,U+FB1D-FB4F}@font-face{font-family:Rubik;font-style:normal;font-weight:400;font-display:swap;src:url(https://fonts.gstatic.com/s/rubik/v14/iJWKBXyIfDnIV7nPrXyi0A.woff2) format('woff2');unicode-range:U+0100-024F,U+0259,U+1E00-1EFF,U+2020,U+20A0-20AB,U+20AD-20CF,U+2113,U+2C60-2C7F,U+A720-A7FF}@font-face{font-family:Rubik;font-style:normal;font-weight:400;font-display:swap;src:url(https://fonts.gstatic.com/s/rubik/v14/iJWKBXyIfDnIV7nBrXw.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}@font-face{font-family:Rubik;font-style:normal;font-weight:500;font-display:swap;src:url(https://fonts.gstatic.com/s/rubik/v14/iJWKBXyIfDnIV7nMrXyi0A.woff2) format('woff2');unicode-range:U+0460-052F,U+1C80-1C88,U+20B4,U+2DE0-2DFF,U+A640-A69F,U+FE2E-FE2F}@font-face{font-family:Rubik;font-style:normal;font-weight:500;font-display:swap;src:url(https://fonts.gstatic.com/s/rubik/v14/iJWKBXyIfDnIV7nFrXyi0A.woff2) format('woff2');unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}@font-face{font-family:Rubik;font-style:normal;font-weight:500;font-display:swap;src:url(https://fonts.gstatic.com/s/rubik/v14/iJWKBXyIfDnIV7nDrXyi0A.woff2) format('woff2');unicode-range:U+0590-05FF,U+20AA,U+25CC,U+FB1D-FB4F}@font-face{font-family:Rubik;font-style:normal;font-weight:500;font-display:swap;src:url(https://fonts.gstatic.com/s/rubik/v14/iJWKBXyIfDnIV7nPrXyi0A.woff2) format('woff2');unicode-range:U+0100-024F,U+0259,U+1E00-1EFF,U+2020,U+20A0-20AB,U+20AD-20CF,U+2113,U+2C60-2C7F,U+A720-A7FF}@font-face{font-family:Rubik;font-style:normal;font-weight:500;font-display:swap;src:url(https://fonts.gstatic.com/s/rubik/v14/iJWKBXyIfDnIV7nBrXw.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}`
        }

    } catch (error) {
        console.error(`[getFonts] error : {  name : ${error?.name} , message : ${error?.message} }`)
        return '';
    }
}

// Inject Banners
const injectPredefinedBanners = (jsonData, productId, pageTypeId, url) => {
    try {
        // console.time('injectPredefinedBanners');
        let { data } = jsonData;
        // it is workaround to handle a CMS issue in existing jsons.
        removeQuoteContent(data)
        // inject banners after h2 tags
        let jsonStr = JSON.stringify(data, null, 2);
        // return if data already contains images
        if (jsonStr.includes('<img')) {
            return;
        }

        // console.log('Injecting Banners...')
        let splittedStrings = jsonStr.split('<h2')

        let updatedString = splittedStrings.map((item, index) => {
            const banner = splittedStrings[index + 1] ? getBanner(index, productId, 'h2') : '';
            return item + banner;
        })
        // jsonStr = updatedString.join('<h2>');

        jsonData.data = JSON.parse(updatedString.join('<h2'))

        // console.log("DATAAAAA: ", updatedString.join('<h2'))
        // // inject banners after h3 tags
        // splittedStrings = jsonStr.split('</h3>')

        // updatedString = splittedStrings.map((item, index) => {
        //     const banner = getBanner(index, productId, 'h3')
        //     return banner + item;
        // })
        // jsonData.data = JSON.parse(updatedString.join('</h3>'));
        // console.timeEnd('injectPredefinedBanners');
    } catch (error) {
        console.error(`[injectPredefinedBanners] error : {  name : ${error?.name} , message : ${error?.message} , url : ${url} }`)
        // sendGoogleChatMessage({
        //     errorIn: "*INJECT_PREDEFINED_BANNERS*",
        //     url,
        //     errorName: error && error.name,
        //     errorMessage: error && error.message,
        //     error: error && error.stack,
        // })
    }

}

const updatePrevNextForArticles = async (jsonData) => {
    if (!jsonData.metaData?.prevLink || !jsonData.metaData?.nextLink) return
    const prevLink = jsonData.metaData?.prevLink?.refUrl || ""
    const nextLink = jsonData.metaData?.nextLink?.refUrl || ""

    // Add a preceding backslash if not already present
    const urls = [prevLink, nextLink].map(url => {
        if (!url.startsWith('/')) {
            return `/${url}`
        } return url
    })

    const redirections = await cacheService.getRedirections(urls)
    if (redirections[0]) {
        const prevIsAbsolute = isAbsoluteUrl(redirections[0].destinationUrl);
        if (prevIsAbsolute) {
            jsonData.metaData.prevLink.refUrl = null;
        } else {
            jsonData.metaData.prevLink.isAbsoluteUrl = prevIsAbsolute;
            jsonData.metaData.prevLink.refUrl = prevIsAbsolute ? redirections[0].destinationUrl : redirections[0].destinationUrl.substring(1)
        }
    }
    if (redirections[1]) {
        const nextIsAbsolute = isAbsoluteUrl(redirections[1].destinationUrl);
        if (nextIsAbsolute) {
            jsonData.metaData.nextLink.refUrl = null;
        } else {
            jsonData.metaData.nextLink.isAbsoluteUrl = nextIsAbsolute;
            jsonData.metaData.nextLink.refUrl = nextIsAbsolute ? redirections[1].destinationUrl : redirections[1].destinationUrl.substring(1);
        }
    }
}


const removeQuoteContent = data => {
    if (!Array.isArray(data)) {
        return;
    }
    data.forEach(component => {
        if (component.type === 'NAV_TABS') {
            component.tabs.forEach(tab => {
                removeQuoteContent(tab.content)
            })
        } else if (component.type === 'QUOTE') {
            component.content = ''
        }
    })
}

const injectComponent = (json, componentType, subType, placeBefore) => {
    if (!json) return

    const componentExist = json.find((item) => item.type === componentType)
    if (componentExist) return json;

    let index

    let obj = {
        type: componentType,
    }

    switch (componentType) {
        case 'QUOTE': {
            break;
        }
        case 'CALCULATOR': {
            obj['calculatorType'] = subType;
            break
        }

    }

    json.every((item, i) => {
        if (item.type === placeBefore) {
            index = i;
            return false
        }
        return true
    })

    if (!index) return [obj, ...json]
    return [...json.slice(0, index), obj, ...json.slice(index)]
}

const updateDataArr = async (jsonData, isMarketingPage, url, isArabicPage, reqUrl) => { 
    // console.time("UpdateDataArr")
    const disableDynamicInjection = jsonData.metaData.disbaleDynamicInjection
    // console.log(disableDynamicInjection)
    let data = [...jsonData.data];
    const productId = jsonData.metaData.countryProductId;
    const pageTypeId = jsonData.metaData.pageTypeId;
    const pageTag = jsonData.metaData.pageTag?.join(',') || ''
    const productSubTypeId = jsonData.metaData.productSubTypeId;

    if (productId === CountryProductIds.TERM_INSURANCE && pageTypeId === PAGE_TYPE_IDS.ARTICLES) data = injectComponent(data, 'QUOTE', null, 'TABLE_OF_CONTENT') // json,componentType,subType,injectBefore

    let hasTOC = false;
    let hasQuoteComponent = false;
    let hasSideBarContent = ((productId === 17 && pageTypeId === 3) || pageTypeId === 54 || (productId == 1 && FULL_WIDTH_PAGE_URL.includes(`/${url}/`))) ? false : true;
    let keyWordToLink = KEYWORD_TO_LINK[productId] ? JSON.parse(JSON.stringify(KEYWORD_TO_LINK[productId])) : [];
    (INTERNAL_LINK_ENABLED_PRODUCT?.includes(productId) && disableExisitingLink(data, keyWordToLink, url));

    if (!Array.isArray(data)) {
        return;
    }
    data = await Promise.all(data.map(async (component, idx) => {
        if (component.type === 'NAV_TABS') {
            component.tabs = await Promise.all(component.tabs.map(async tab => {
                tab.content = await Promise.all(tab.content.map(async (tabComponent, index) => {
                    if (tabComponent.type === 'QUOTE') {
                        tabComponent = updateQuoteData(tabComponent, productId, pageTypeId)
                        hasQuoteComponent = true;
                    } else if (tabComponent.type === 'HOSPITALS_NETWORK') {
                        tabComponent = updateHospitalsList(tabComponent, productId, pageTypeId);
                    } else if (tabComponent.type === 'RELATED_WIDGET') {
                        tabComponent = await updateRelatedWidget(tabComponent, productId, pageTypeId);
                    } else if (tabComponent.type === 'TABLE_OF_CONTENT') {
                        hasTOC = true;
                    } else if (tabComponent.type === 'CALCULATOR' || tabComponent.type === 'CAR_CALCULATOR' || tabComponent.type === 'LIFE_CALCULATOR') {
                        tabComponent = { ...updateCalculatorData(tabComponent, productId, pageTypeId), ...tabComponent };
                    } else if (tabComponent.type === 'DOORWAY') {
                        tabComponent = await updateDoorWayContent(tabComponent, productId, pageTypeId, url);
                    } else if (tabComponent.type === 'LINKS') {
                        hasSideBarContent = true
                    } else if (tabComponent.type === 'MULTIPLE_QUOTES') {
                        tabComponent = updateMultipleQuotesData(tabComponent, productId, pageTypeId);
                    } else if (tabComponent.type === 'COVERAGE_WIDGET') {
                        tabComponent.data = getCoverageWidgetData();
                        tabComponent.limit = 6;
                    } else if (tabComponent.type === "MULTI_TAB") {
                        tabComponent = await updateMultiTab(tabComponent, productId, url);
                    } else if (tabComponent.type === "TITLE_PARAGRAPH") {
                        if (INTERNAL_LINK_ENABLED_PRODUCT?.includes(productId) && !(disableDynamicInjection?.includes(COMPONENT_TYPES.INTERNAL_LNK))) tabComponent = addLinkTokeyWord(tabComponent, keyWordToLink, tabComponent?.isfirstTitleParagraph);
                        // const style = extractStyleFromHtmlString(tabComponent);
                        // style.map((tag) => extractedStyle.pushStyle(tag))
                    } else if (tabComponent.type === "CALCULATOR_PREVIEW") {
                        tabComponent = await updateCalculatorPreview(tabComponent, productId, url);
                    }
                    return tabComponent;
                }))
                return tab;
            }))
        } else if (component.type === 'QUOTE') {
            component = updateQuoteData(component, productId, pageTypeId);
            hasQuoteComponent = true
        } else if (component.type === 'HOSPITALS_NETWORK') {
            component = updateHospitalsList(component, productId, pageTypeId);
        } else if (component.type === 'RELATED_WIDGET') {
            component = await updateRelatedWidget(component, productId, pageTypeId);
        } else if (component.type === 'TABLE_OF_CONTENT') {
            hasTOC = true;
        } else if (component.type === 'JOURNEY_ELEMENT') {
            if (!component.journeyData) {
                component.journeyData = [{
                    coverImageUrl: component.coverImageUrl || '',
                    coverImageAlt: component.coverImageAlt || '',
                    featureInfo: component.featureInfo || '',
                    bannerType: component.bannerType || ''
                }]
            }
            component.journeyData.forEach(journeyBanner => {
                jsonData.hasNewJourneyBanners = (jsonData.hasNewJourneyBanners || journeyBanner.bannerType) ? true : false
            })
            const isOldBanner = !component.journeyData?.[0]?.bannerType
            if (component.firstFoldRating || component.journeyData?.[0]?.bannerType >= 4 || isOldBanner) {
                component.firstFoldRatingContent = await getFirstFoldRatingData(productId) || null;
            }

        } else if (component.type === 'CALCULATOR' || component.type === 'CAR_CALCULATOR' || component.type === 'LIFE_CALCULATOR') {
            component = { ...updateCalculatorData(component, productId, pageTypeId), ...component };
        } else if (component.type === 'DOORWAY') {
            component = await updateDoorWayContent(component, productId, pageTypeId, url);
        } else if (component.type === 'LINKS') {
            hasSideBarContent = true
        } else if (component.type === 'MULTIPLE_QUOTES') {
            component = updateMultipleQuotesData(component, productId, pageTypeId);
        } else if (component.type === 'NEWS_FEATURES') {
            jsonData.news = component.fieldValues ? newsFeatureHandler(component) : undefined;
        } else if (component.type === 'COVERAGE_WIDGET') {
            component.data = getCoverageWidgetData();
            component.limit = 6;
        } else if (component.type === 'PODCAST') {
            jsonData.podcastComponent = component;
        } else if (component.type === 'PODCAST_LIST') {
            component.podcasts = await updatePodcastData();
        } else if (component.type === "MULTI_TAB") {
            component = await updateMultiTab(component, productId, url);
        } else if (component.type === "TITLE_PARAGRAPH") {
            if (INTERNAL_LINK_ENABLED_PRODUCT?.includes(productId) && !(disableDynamicInjection?.includes(COMPONENT_TYPES.INTERNAL_LNK))) component = addLinkTokeyWord(component, keyWordToLink, component?.isfirstTitleParagraph);
            //    const style = extractStyleFromHtmlString(component);
            //     style.map((tag) => extractedStyle.pushStyle(tag))
        } else if (component.type === 'POLICY_DETAILS') {
            component = await getPolicyDetails(component)
        } else if (component.type === 'PARTNERS') {
            component.data = await getInsurancePartners()
        } else if (component.type === "CALCULATOR_PREVIEW") {
            component = await updateCalculatorPreview(component, productId, url);
        }
        else if (component.type === "INTERLINKING_LINKS") {
            component.interlinkingLinksData = await getInterlinkingLinksData(productId, component, reqUrl);
        }
        return component;
    }))

    data = data.filter((component, idx) => (component.type !== 'NEWS_FEATURES' || component.type !== 'PODCAST'));    // Remove NewsFeature component from data array 
    // ------------ NOTE: logic implement for component found from root level. ---------- //

    /**
     * @useCase : Restrict cache of Review and Article data to 6 items only.
     */
    // const IS_CAR_INSURNACE_BU_PAGE = (url === 'car-insurance') ? true : false;

    // Push Article Tab Component in Data Array
    // Articles component will be injected for below products

    const isNewsAndUpdateHomeTypePages = (pageTypeId === PAGE_TYPE_IDS.NEWS_AND_UPDATE); // flag for the news and update pages.
    const isCeoBlog = (pageTypeId === PAGE_TYPE_IDS.CEO_BLOGS)

    if (!(disableDynamicInjection?.includes(COMPONENT_TYPES.ARTICLES)) && !isMarketingPage && ((
        ARTICLE_ENABLED_PRODUCTS.includes(productId) &&
        parseInt(pageTypeId) !== PAGE_TYPE_IDS.PODCAST) || isNewsAndUpdateHomeTypePages) && parseInt(pageTypeId) !== PAGE_TYPE_IDS.GLOSSARY || parseInt(pageTypeId) === PAGE_TYPE_IDS.CEO_BLOGS) {
        // console.time('articleTabComponent');
        let pageTypeTofetch = isNewsAndUpdateHomeTypePages ? PAGE_TYPE_IDS.NEWS_AND_UPDATE : isCeoBlog ? PAGE_TYPE_IDS.CEO_BLOGS : PAGE_TYPE_IDS.ARTICLES;

        // const limit = IS_CAR_INSURNACE_BU_PAGE ? 6 : undefined;
        const limit = 6;

        const articleTabComponent = await getArticlesComponentTab(productId, pageTypeTofetch, limit, isArabicPage, pageTag)
        // console.timeEnd('articleTabComponent');
        jsonData.articleTab = articleTabComponent

    }

    // Add Review component
    // inactive pagetypes
    const inActivePageTypes = [PAGE_TYPE_IDS.ARTICLES, PAGE_TYPE_IDS.PODCAST, PAGE_TYPE_IDS.NEWS_AND_UPDATE, PAGE_TYPE_IDS.PLAN_DETAILS, PAGE_TYPE_IDS.GLOSSARY, PAGE_TYPE_IDS.NETWORK_HOSPITAL]
    // disable reviews component for plan Details pageTypeId - 50
    if (!isMarketingPage
        && REVIEW_ENABLED_PRODUCTS.includes(productId)
        && !inActivePageTypes.includes(parseInt(pageTypeId)) && !(disableDynamicInjection?.includes(COMPONENT_TYPES.REVIEWS_AND_RATINGS))) {
        // if (productId !== 3 || pageTypeId === PAGE_TYPE_IDS.BU) {
        const reviewParams = {
            ...jsonData.metaData.reviewsMeta,
            limit: 6
        }
        // if (IS_CAR_INSURNACE_BU_PAGE) reviewParams.limit = 6;
        // console.time('articleTabComponent');
        const reviewTabComponent = await getReviewsComponentTab(productId, reviewParams)
        // console.timeEnd('articleTabComponent');
        jsonData.reviewsTab = reviewTabComponent
        // }
    }

    // Inject Quote component
    const quotesProducts = [CountryProductIds.CAR_INSURANCE, CountryProductIds.TRAVEL_INSURENCE, CountryProductIds.HEALTH_INSURANCE, CountryProductIds.TERM_INSURANCE, CountryProductIds.CREDIT_CARDS, CountryProductIds.BANK_ACCOUNTS, CountryProductIds.PERSONAL_LOANS]; // quote component will inject for these products
    if (!(disableDynamicInjection?.includes(COMPONENT_TYPES.QUOTE)) && !hasQuoteComponent && quotesProducts.includes(productId) && !isMarketingPage && (pageTypeId == PAGE_TYPE_IDS.ARTICLES || (productId == CountryProductIds.BANK_ACCOUNTS && pageTypeId == PAGE_TYPE_IDS.BANK_ACCOUNT_DETAIL_PAGE))) {    // -exclude url (Hardcoded);
        const quoteComp = updateQuoteData({
            "type": "QUOTE",
            "priority": "1",
            "key": 999,
            "url": url,
            "content": ""
        }, productId, pageTypeId);
        data.unshift(quoteComp);
    }

    /**
     * info : inject TITLE_PARAGRAPH in provider pages
     * usecase : cross link provider pages across products
     */
    if (!(disableDynamicInjection?.includes(COMPONENT_TYPES.TITLE_PARAGRAPH)) && pageTypeId == PAGE_TYPE_IDS.PROVIDER) {
        const crossLinkData = await getCrossLinks(url, productId);
        if (JSON.stringify(crossLinkData) !== '{}') {
            const titleComponent = {
                "type": "TITLE_PARAGRAPH",
                "priority": 20,
                "content": generateContent(crossLinkData, url),
                "contentType": "html",
                "key": 444
            }
            data.push(titleComponent);
        }

    }

    jsonData.data = data;
    jsonData.hasTOC = hasTOC;
    jsonData.hasSideBarContent = await overRideHasSideBarContent(hasSideBarContent, parseInt(productId), parseInt(pageTypeId), url, parseInt(productSubTypeId));
    jsonData.isFullWidth = !jsonData.hasSideBarContent;

    // Inject Predefined Banners
    !(disableDynamicInjection?.includes(COMPONENT_TYPES.BANNER)) &&
        parseInt(pageTypeId) !== PAGE_TYPE_IDS.GLOSSARY && // This disables Banner injection for glossary page types.
        injectPredefinedBanners(jsonData, productId, pageTypeId, url);

    // Replace Wildcards

    // Update Prev and Next links for Articles to handle redirections
    if (pageTypeId === PAGE_TYPE_IDS.ARTICLES) {
        await updatePrevNextForArticles(jsonData)
    }

    // prepare disclaimer data
    jsonData.disclaimer = await getDisclaimerData(productId, pageTypeId);
    return jsonData;
}

/**
 * override hasSideBarContent 
 * @usecase :In full-width page
 * @param {boolean} hasSideBarContent
 * @param {number} productId
 * @param {number} pageTypeId
 * @param {string} url
 * @return {boolean}
 */
const overRideHasSideBarContent = async (hasSideBarContent, productId, pageTypeId, url, productSubTypeId) => {
    const fullWidthConfig = await cacheService.getComponentConfig(undefined, undefined, "FULL_WIDTH_CONFIG", undefined);
    if (!fullWidthConfig) return hasSideBarContent
    const { allPageTypes, subProductTypes, specificUrl, specificPageTypes } = fullWidthConfig
    if (allPageTypes.includes(productId) || subProductTypes.includes(productSubTypeId) || specificPageTypes[productId]?.includes(pageTypeId) || specificUrl.includes(`/${url}/`)) {
        return false
    } return hasSideBarContent
}

const newsFeatureHandler = (component = {}) => {
    if (!component.fieldValues) return undefined;
    const formatOption = { day: 'numeric', month: 'long', year: 'numeric' };
    component.fieldValues.tab = component.fieldValues?.tab?.map((data) => { // format date field.
        return {
            ...data,
            date: new Date(data.date).toLocaleString('default', formatOption)
        }
    });
    return component.fieldValues;
}

const updateRelatedWidget = async (component, productId, pageTypeId) => {
    component.content = await getRelatedWidgetContent(productId, pageTypeId, component);
    if (component.fieldValues?.title && component.content) {
        component.content.title = component.fieldValues.title;
    }
    return component;
}

const updateQuoteData = (component, productId, pageTypeId) => {
    const quotesData = getQuotesData(productId, pageTypeId, component.url) || {};
    component.content = ''
    const obj = quotesData || {};
    obj.fields = obj.fields && obj.fields.map(field => {
        if (component.fieldValues && component.fieldValues[field.id]) {
            field.value = component.fieldValues[field.id];
            if (field?.options?.length == 0) {
                field.options.unshift(component.fieldValues[field.id]);
            } else if (field?.options?.find((option) => option?.id == component.fieldValues[field.id]?.id) == -1) {
                field.options.unshift(component.fieldValues[field.id]);
            }
        }
        if (obj.disclaimer) {     // disclaimer handled according to the quotes.
            obj.disclaimer = obj.disclaimer.replace(`:${field.id}`, `${field.value && field.value.name}`)
        }
        return field;
    })

    //re-structure the insurer field
    if (productId == CountryProductIds.TERM_INSURANCE && component.fieldValues?.['insurer']) component.fieldValues['insurer'] = component.fieldValues['insurer'];

    if (productId == CountryProductIds.CREDIT_CARDS && component.fieldValues?.['cardFilter']) {
        component.fieldValues['cardType'] = component.fieldValues['cardFilter']
        delete component.fieldValues['cardFilter']
    }

    if (component.title == '') delete component.title
    if (component.description == '') delete component.description

    component = { ...obj, ...component };
    return component;
}

const updateMultipleQuotesData = (component, productId, pageTypeId) => {
    let tabData = []
    let tab = component && component.tab ? component.tab : [];
    component.content = ''

    if (tab.length != 0) {
        for (const [index, { productId = 0 }] of tab.entries()) {
            const quotesData = getQuotesData(productId, pageTypeId) || {};
            const multiQuotesData = getMultipleQuotesData(productId) || {};
            quotesData.fieldValues = { ...tab[index] };

            if (quotesData && JSON.stringify(quotesData.fieldValues) !== '{}') {    // merge the quotesData fieldValues with multiQuotesData fieldValues
                for (const key in quotesData.fieldValues) {
                    if (quotesData.fieldValues.hasOwnProperty(key) && !quotesData.fieldValues[key]) {
                        quotesData.fieldValues[key] = multiQuotesData[key];
                    }
                }
            }
            quotesData.hideFields = true;

            quotesData.fields = quotesData.fields && quotesData.fields.map(field => {   // Assign the values respective to fields, if present.
                if (quotesData.fieldValues && quotesData.fieldValues[field.id]) {
                    field.value = quotesData.fieldValues[field.id];
                    field.options.unshift(quotesData.fieldValues[field.id]);
                }
                return field;
            })

            const { action, keysToFilter, fieldValues, fields, hideFields } = quotesData // destructure required property 
            tabData.push({ fields, action, keysToFilter, fieldValues, hideFields });  // push required property 
        }
    }


    return { ...component, tabData };
}

const updateHospitalsList = async (component, productId, pageTypeId) => {
    const hospitalNetworkComp = await getNetworkHospitalsData(productId, pageTypeId) || {};
    component.content = ''
    const obj = hospitalNetworkComp || {};
    // obj.form = obj.form ? 
    for (let arrKey in obj.form) {
        obj.form[arrKey] = obj.form[arrKey].map(field => {
            if (field.id === "providerName") {
                field.label = `${field.label} ${component.typeLabel}`
            }
            // preset insurerId in planId options api
            if (field.id === "planId") {
                field.fetchOptions.url = field.fetchOptions.url.replace(':insurerId', (component.fieldValues['insurerId'] && component.fieldValues['insurerId'].id) || ':insurerId');
            }
            field.value = (component.fieldValues) ? component.fieldValues[field.id] : null;

            if (field.id === "insurerId" && field.value && field.options.length > 0) {  // Handle slug key-value pair for insureId field.value.
                const fieldIndex = field.options.findIndex((item) => item.id === field.value.id)
                field.value = field.options[fieldIndex];
            }
            if (!field.fetched) { // if Option array is empty, than we are pushing the selected-item in the option array.
                component.fieldValues && component.fieldValues[field.id] && field.options.unshift(component.fieldValues[field.id])
            }
            return field;
        })
    };
    component = { ...obj, ...component };
    component.title = component.fieldValues && component.fieldValues.title ? component.fieldValues.title : obj.title;
    component.content = component.fieldValues && component.fieldValues.content ? component.fieldValues.content : obj.content;
    // component.networkList = await getNetworkList(component.fieldValues, component.form, component.skip, component.limit)
    component.listingTitle = component.listingTitle.replace(/<City>/g, (component.fieldValues && component.fieldValues.city) ? component.fieldValues.city.name : 'uae').replace(/<InsurerName>/g, (component.fieldValues && component.fieldValues.insurerId) ? component.fieldValues.insurerId.name : '').replace(/<###>/g, '[#HOSPITALS_COUNT#]');
    return component;
}

const getNetworkList = async (component, reqUrl = "") => {
    let urlPath = "";
    try {
        // console.log("[getNetworkList...]", component);
        if (component.hospitalNetworkLinker) {
            return null;
        }
        const form = component.form || [];
        let skip = component.skip || 0;
        let limit = component.limit || 10;

        const reqBody = {};
        let isValid = true;
        for (let fieldsKey in form) {
            form[fieldsKey].forEach(field => {
                if (field.type === "multiSelect" || field.type === "dropdown") {
                    reqBody[field.id] = field.value && field.value[field.fetchOptions.idKey];
                } else {
                    reqBody[field.id] = field.value;
                }

            })
        }
        if (!reqBody.insurerId) isValid = false;
        if (isValid) {
            urlPath = `${URL_CONSTANT.GET_NETWORK_HOSPITALS}?`;
            for (let key in reqBody) {
                urlPath = `${urlPath}`
                if (reqBody[key]) {
                    urlPath = `${urlPath}${key}=${reqBody[key]}&`
                }
            }

            urlPath = `${urlPath}skip=${skip}&limit=${limit}`;
            const res = await ServerInstance.get(urlPath, { headers: { refererUrl: reqUrl } });
            if (res && res.data) {
                component.skip = res.data.limit;
                component.limit = res.data.limit + 10;
                component.hasNext = res.data.hasNext;
                component.networkList = res.data.items;
                component.totalCount = res.data.total_count || undefined;
            }
            return null;
        }
    } catch (error) {
        // sendGoogleChatMessage({
        //     errorIn: "*GET_NETWORK_LIST*",
        //     apiEndPoint : urlPath,
        //     reqUrl,
        //     errorName: error && error.name,
        //     errorMessage: error && error.message,
        //     error: error && error.stack,
        // })
        // component.skip = ;
        // component.limit = res.data.limit + 10;
        component.hasNext = false;
        component.networkList = [];
    }
}


const getBestQuotes = async (component, isMobileRequest, productId, pageTypeId, domain) => {
    // console.log("[getBestQuotes] component: ", component);
    let url = component?.action?.url;
    try {
        const fields = component.fields || [];
        let reqBody = {};
        if (productId === CountryProductIds.CREDIT_CARDS && [PAGE_TYPE_IDS.BU].includes(parseInt(pageTypeId)) && component.url == 'credit-cards') {
            url = `${url}?skip=0&limit=10`;
            reqBody.income = 50000;
        }
        let isValid = true;
        fields && fields.forEach(field => {
            isValid = isValid && (!field.required || field.value) ? true : false;
            if (field.type === 'multiSelect') {
                reqBody[field.id] = field.value ? field.value?.map(val => {
                    return val[field.fetchOptions.idKey]
                }) : [];
            } else {
                reqBody[field.id] = field.value ? parseInt(field.value[field.fetchOptions.idKey]) : '';
            }
        })
       function isDiscontinuedHealthProvider  () {
              if (pageTypeId !== PAGE_TYPE_IDS.PROVIDER) return false
              try {
                const insureres = Array.isArray(fields) && fields.find(item => item.id === "insurers")?.value
                return insureres.length === 0
              } catch (error) {
                console.log(error, "Error in isDiscontinuedHealthProvider");
              }
           }
        if (productId == 3) {   // Format PayLoad For HealthQuotes.
            reqBody = { members: [{ ...reqBody }], sortBy : "PREMIUM_ASC"};
            if (![PAGE_TYPE_IDS.PROVIDER, PAGE_TYPE_IDS.NETWORK_HOSPITAL, PAGE_TYPE_IDS.PROVIDER_PLAN].includes(pageTypeId) || isDiscontinuedHealthProvider()) {
                reqBody.groupBy = "providerId"
            }
        } else if (productId == 7) reqBody.pageTypeId = pageTypeId;

        if (isValid) {

            const response = await ServerInstance({
                method: component.action.method,
                url: url,
                data: reqBody,
                headers: {
                    refererUrl: domain,
                    // apiKey: process.env.REACT_APP_API_KEY
                }
            })
            if (response && response.data) {
                // Sort Quotes by priority
                response.data.quotes.sort((quoteA, quoteB) => quoteA.priority - quoteB.priority)
                component.quotes = productId == CountryProductIds.TERM_INSURANCE ?
                 { quotes: formatTermResponse(response.data) } : 
                 productId == CountryProductIds.HEALTH_INSURANCE ? 
                 (![PAGE_TYPE_IDS.PROVIDER, PAGE_TYPE_IDS.NETWORK_HOSPITAL, PAGE_TYPE_IDS.PROVIDER_PLAN].includes(pageTypeId) || isDiscontinuedHealthProvider()) ? 
                 { quotes: formatGroupHealthResponse(response.data) } : 
                 { quotes: formatHealthResponse(response.data) } : 
                 response.data;
                if (isMobileRequest && component.horizontalScroll) {
                    component.cardsLimit = response.data.length;
                }
            }
        }
    } catch (error) {
        console.error(`[getBestQuotes] error : {  name : ${error?.name} , message : ${error?.message}  }`)
        sendGoogleChatMessage({
            errorIn: "*GET_BEST_QUOTES*",
            apiEndPoint: url,
            errorName: error && error.name,
            errorMessage: error && error.message,
            error: error && error.stack,
        })
    }
}


/*  */
const updateCalculatorData = (component, productId, pageTypeId) => {
    const calculatorData = getCalculatorData(productId, pageTypeId, component.calculatorType) || {};
    delete component.variables
    let { fieldValues } = component;
    let cloneDataObj = JSON.parse(JSON.stringify(calculatorData));
    if (productId == 1 && fieldValues && cloneDataObj.fields) { // Implemented for Car Product only
        for (const field of cloneDataObj.fields) {
            for (const [key, value] of Object.entries(fieldValues)) {
                if (field.id == key) {
                    field.options = [{ ...value }];
                    field.value = { ...value };
                }
            }
        }
        cloneDataObj.premium = fieldValues.premium ? fieldValues.premium : cloneDataObj.premium;
    }
    const obj = cloneDataObj || {};
    component = { ...obj, ...component };
    return component;
}
/*  */

const replaceWildCards = async (jsonData, reqUrl) => {
    try {
        const tempJsonData = cloneDeep(jsonData)
        let policyDetails = null;
        const networkHospitalComponents = [];

        // const titleParagraphComponent = tempJsonData.jsonData.data?.find((component) => component.type == 'TITLE_PARAGRAPH') || []
        // const networkHospitalComponents = tempJsonData.jsonData.data?.filter((component) => component.type == 'HOSPITALS_NETWORK') || []

        for (const component of tempJsonData.jsonData.data || []) {
            if (component.type === 'POLICY_DETAILS' && !policyDetails) {
                policyDetails = { ...component };
            }
            if (component.type === 'HOSPITALS_NETWORK') {
                networkHospitalComponents.push(component);
            }
        }

        let jsonStr = JSON.stringify(jsonData);

        if (networkHospitalComponents.length !== 0) {
            const regex = /^-?\d+(\.\d+)?$/ // Numbers Only
            const title = tempJsonData.jsonData.metaData.metaTags?.filter((item) => item.tag == 'title')[0]?.value || ''
            const schemaHeading = tempJsonData.jsonData.schema?.headline || ''
            const schemaTitleCount = schemaHeading.split(' ')[0];
            let updatedTitle = title
            const titleCountValue = title.split(' ')[0]
            const { insurerId, city } = networkHospitalComponents[0].fieldValues
            let url = `${URL_CONSTANT.GET_NETWORK_HOSPITALS}`
            let totalCount = 0
            if (insurerId) {
                url = `${url}?insurerId=${insurerId.id}`
                if (city) {
                    url = `${url}&city=${city.name}`
                }
                const response = await ServerInstance.get(url, { headers: { refererUrl: reqUrl } });
                totalCount = response.data.total_count;
                // Usecase : Update current page title with latest network hospital count if title starts with a number..
                if (regex.test(titleCountValue)) {
                    updatedTitle = title.replace(titleCountValue, totalCount)
                    tempJsonData.jsonData.metaData.metaTags.filter((item) => item.tag == 'title')[0].value = updatedTitle;
                    networkHospitalComponents.forEach((item) => item.networkCount = totalCount)
                    if (regex.test(schemaTitleCount)) {
                        const updatedSchemaHeading = schemaHeading.replace(schemaTitleCount, totalCount)
                        tempJsonData.jsonData.schema.headline = updatedSchemaHeading
                    }
                    jsonStr = JSON.stringify(tempJsonData)
                }
            }
            // Usecase : Replace [#HOSPITALS_COUNT#] with network hospital count.
            jsonStr = jsonStr.replace(/\[#HOSPITALS_COUNT#]/g, totalCount)
        }

        /**
         * @useCase : Replace [#NHCOUNT#] with network hospital count
         */
        if (policyDetails) {
            jsonStr = jsonStr.replace(/\[#NHCOUNT#]/g, policyDetails.content?.networkHospitalCount || "--")
        }

        /* 
        [#DD#]: 2
        [#MMM#]: April
        [#YYYY#]: 2023
        */
        const date = new Date();
        const day = date.getDate();
        const month = MonthNames[date.getMonth()];
        const year = date.getFullYear();
        jsonStr = jsonStr.replace(/\[#DD#\]/g, day).replace(/\[#MMM#\]/g, month).replace(/\[#YYYY#\]/g, year);

        return JSON.parse(jsonStr);
    } catch (error) {
        console.error(`[replaceWildCards] error : {  name : ${error?.name} , message : ${error?.message}  }`)
        // sendGoogleChatMessage({
        //     errorIn: "*REPLACE_WILDCARDS*",
        //     errorName: error && error.name,
        //     errorMessage: error && error.message,
        //     error: error && error.stack,
        // })
    }

}

const updateMultiTab = async (componentData = {}, productId = 0, url = "") => {
    try {
        let pageTagData = {}
        let { fieldValues = {} } = componentData;
        const { tab = [], type = {} } = fieldValues;

        if (type.label == "Dynamic" && type.value == 2) {
            let pageTagArray = [];
            let excludeUrl = url;
            const queryObj = { productId: productId };

            tab.forEach(item => {
                pageTagArray.push(item.tabTitle.toLowerCase())
            });
            pageTagData = await cacheService.getPageTagData(pageTagArray, excludeUrl, queryObj);

            for (const tabItem of tab) {
                let tab = pageTagData ? pageTagData[tabItem.tabTitle]?.jsons : [];
                tabItem.fieldValues = { tab: (tab ? tab : []) }
            }

        }
        return componentData;

    } catch (error) {
        console.error(`[updateMultiTab...] error : {  name : ${error?.name} , message : ${error?.message}  }`)
        sendGoogleChatMessage({
            errorIn: "*UPDATE_MULTI_TAB*",
            errorName: error && error.name,
            errorMessage: error && error.message,
            error: error && error.stack,
        })
    }
}

const exitIntentDataHandler = async (productId = 0, componentType = "EXIT_INTENT", languageId = 1, url = '') => {
    if (!productId) return null;
    const data = await cacheService.getComponentConfig(productId, undefined, componentType, undefined, languageId, url);
    // console.log("-----[EXIT_INTENT]-----")
    return data;
}

const footerPopupDataHandler = async (productId = 0, productSubTypeId, componentType = "FOOTER_POPUP", languageId = 1, url = '') => {
    if (!productId) return null;
    try {
        const data = await cacheService.getComponentConfig(productId, undefined, componentType, productSubTypeId, languageId, url);
        return data;
    } catch (error) {
        console.log('[footerPopupDataHandler] error', error);
    }
}
const homeBannerDataHandler = async (productId = 0, componentType = "HOME_BANNER") => {
    if (!productId) return null;
    const data = await cacheService.getComponentConfig(productId, undefined, componentType, undefined) || null;
    return data;
}

const getFirstFoldRatingData = async (productId, componentType = "FIRST_FOLD_RATING") => {

    const data = await cacheService.getComponentConfig(undefined, undefined, componentType, undefined);

    if (!data) return null;
    let firstFoldRatingContent = {};

    if (productId && productId in data) firstFoldRatingContent = data[productId]
    else firstFoldRatingContent = data['default'] || null;

    return firstFoldRatingContent;
}

const getRatingAndReviewsData = async (componentType = "REVIEWS_AND_RATINGS") => {

    const data = await cacheService.getComponentConfig(undefined, undefined, componentType, undefined);
    if (!data) return null;
    return data;

}

const getDynamicTableData = async (productId, component) => {
    let url = '';
    try {
        let { type = 1 } = component?.fieldValues
        url = URL_CONSTANT.GET_DYNAMIC_TABLE_URL(productId, type);
        if (url) {
            const response = await ServerInstance.get(url, {
                headers: {
                    APIKEY: process.env.APIKEY || process.env.REACT_APP_API_KEY
                }
            })
            if (response.status === 200) component.tableData = response.data
        }
    }
    catch (error) {
        console.log('Error Fetching Table Data', error);
        sendGoogleChatMessage({
            errorIn: "*GET_DYNAMIC_TABLE_DATA*",
            errorName: error && error.name,
            apiEndPoint: url,
            errorMessage: error && error.message,
            error: error && error.stack,
        })
    }
}

const updateCalculatorPreview = async (component) => {
    if (!component) return component;;
    const data = await cacheService.getComponentConfig(undefined, undefined, "CALCULATOR_PAGES_LIST");
    return { ...component, data: data.data || [] };
}

const articlePreviewPageHandler = async () => { // todo : move fetched-data to cache-service
    let fetchDataForProductIds = [1, 2, 3, 4, 5] // todo: move to db.(component-config collection).
    let params = {
        productId: 0,
        pageTypeId: 2,
        skip: 0,
        limit: 4,
        sortBy: "createdOn",
        // secondarySortBy : "updatedOn",
        sortOrder: "desc"
    }
    let pageData = { fetchDataForProductIds };

    try {
        for (const product of fetchDataForProductIds) {
            params.productId = product;
            let url = URL_CONSTANT.GET_PAGE_DATA(params);
            let response = await ServerInstance.get(url);
            if (response.status == 200) pageData[product] = response.data; pageData[product].data = dateFormatHandler(pageData[product].data, "updatedOn");
        }

    } catch (error) {
        console.error(`[articlePreviewPageHandler] error : {  name : ${error?.name} , message : ${error?.message}  }`)
        sendGoogleChatMessage({
            errorIn: "*ARTICLE_PREVIEW_PAGE_HANDLER*",
            errorName: error && error.name,
            errorMessage: error && error.message,
            error: error && error.stack,
        })
    } finally {
        return pageData;
    }
}

const newsAndupdatePageHandler = async () => {
    let fetchDataForProductIds = [17, 1, 2, 3] // Keep 17 always at index 0; todo: move to db.(component-config collection).
    let params = {
        productId: 0,
        pageTypeId: 24,
        skip: 0,
        limit: 4,
        sortBy: "pageRanking",
        secondarySortBy: "updatedOn",
        sortOrder: "desc"
    }
    let pageData = { fetchDataForProductIds };

    try {
        for (const product of fetchDataForProductIds) {
            params.productId = product;
            let url = URL_CONSTANT.GET_PAGE_DATA(params);
            let response = await ServerInstance.get(url);
            if (response.status == 200) pageData[product] = response.data; pageData[product].data = dateFormatHandler(pageData[product].data, "updatedOn");
        }

    } catch (error) {
        console.error(`[...newsAndupdatePageHandler] error : {  name : ${error?.name} , message : ${error?.message}  }`);
        sendGoogleChatMessage({
            errorIn: "*NEWS_AND_UPDATE_PAGE_HANDLER*",
            apiEndPoint: url,
            errorName: error && error.name,
            errorMessage: error && error.message,
            error: error && error.stack,
        })
    } finally {
        return pageData
    }
}


const glossaryPageHandler = async () => {
    let params = {
        pageTypeId: 54,
        skip: 0,
        sortBy: "pageName",
        secondarySortBy: "pageName",
        sortOrder: "desc"
    }
    let pageData = {};


    let url = URL_CONSTANT.GET_PAGE_DATA(params);
    try {
        let response = await ServerInstance.get(url);
        if (response.status == 200) pageData = response.data; pageData.data = dateFormatHandler(pageData.data, "updatedOn");

    } catch (error) {
        console.error(`[...glossaryPageHandler] error : {  name : ${error?.name} , message : ${error?.message}  }`);
        sendGoogleChatMessage({
            errorIn: "*GLOSSARY_PAGE_HANDLER*",
            apiEndPoint: url,
            errorName: error && error.name,
            errorMessage: error && error.message,
            error: error && error.stack,
        })

    } finally {
        return pageData
    }
}

const ceoBlogPageHandler = async () => {
    let params = {
        productId: 17,
        pageTypeId: 53,
        skip: 0,
        limit: 5,
        sortBy: "updatedOn",
        secondarySortBy: "updatedOn",
        sortOrder: "desc"
    }
    let pageData = {};
    let url = URL_CONSTANT.GET_PAGE_DATA(params);
    try {
        let response = await ServerInstance.get(url);
        if (response.status == 200) { pageData = response.data; pageData.data = dateFormatHandler(pageData.data, "updatedOn") };

    } catch (error) {
        console.error(`[...ceoBlogPageHandler] error : {  name : ${error?.name} , message : ${error?.message}  }`);
        sendGoogleChatMessage({
            errorIn: "*CEO_BLOG_PAGE_HANDLER*",
            apiEndPoint: url,
            errorName: error && error.name,
            errorMessage: error && error.message,
            error: error && error.stack,
        })
    } finally {
        return pageData
    }
}
const ceoBlogPopularPostsDataHandler = async () => {
    let params = {
        productId: 17,
        pageTypeId: 53,
        skip: 0,
        limit: 3,
        sortBy: "pageViews",
        secondarySortBy: "pageViews",
        sortOrder: "desc"
    }
    let pageData = {};
    let url = URL_CONSTANT.GET_PAGE_DATA(params);
    try {
        let response = await ServerInstance.get(url);
        if (response.status == 200) {
            pageData = response.data;
            pageData.data = dateFormatHandler(pageData.data, "updatedOn")
        };

    } catch (error) {
        console.error(`[...ceoBlogPopularPostsDataHandler] error : {  name : ${error?.name} , message : ${error?.message}  }`);
        sendGoogleChatMessage({
            errorIn: "*CEO_BLOG_POPULAR_POSTS_DATA_HANDLER*",
            apiEndPoint: url,
            errorName: error && error.name,
            errorMessage: error && error.message,
            error: error && error.stack,
        })

    } finally {
        return pageData
    }
}
const getPreconnects = (res) => {
    /* HTML Link Markup */
    // let output = '';
    // config.PRECONNECT_PREFETCH.forEach(host => {
    //     // ${host.includes('https://api') ? 'crossorigin' : ''}
    //     output = `${output}
    //     <link rel="preconnect" href="${host}/" ${host.includes('https://api') ? 'crossorigin' : ''}}>
    //     <link rel="dns-prefetch" href="${host}/"> `
    // });
    // return output;


    /* Link Header */
    let output = '';
    config.PRECONNECT_PREFETCH?.preconnects?.forEach(host => {
        output = `${output ? `${output},` : ''} <${host}>; rel=preconnect ${host.includes('https://api') ? 'crossorigin' : ''}`
    });
    config.PRECONNECT_PREFETCH?.dnsPrefetches?.forEach(host => {
        output = `${output ? `${output},` : ''} <${host}>; rel=dns-prefetch`
    });
    res.setHeader('Link', output);

}

// const minifyHtml = (htmlString) => {
//     const result = minify(htmlString, {
//         minifyJS: true,
//         minifyCSS: true,
//         removeComments: true,
//         collapseWhitespace: true,
//         removeAttributeQuotes: true,
//         removeEmptyElements: true,
//         removeRedundantAttributes: true,
//         removeTagWhitespace: true
//     });
//     return result;
// }

const getSEOPagesRegex = () => {
    let pages = ''
    SEO_PAGES.forEach((item) => {
        pages = pages ? `${pages}|${item.url}` : `${item.url}`;
    })
    const rgx = new RegExp(`^(${pages})$`);
    return rgx;
}

const getPageInternalConfig = async (url, productId, pageTypeId, source) => {
    try {
        const configs = await cacheService.getComponentConfig(undefined, undefined, "PAGE_CONFIG", undefined);
        let pageConf = null;
        if (!configs) throw Error("PAGE_CONGIG Not Found");
        if (source === "SEO") {
            pageConf = configs["SEO"].find(item => item.url === url);
        } else {
            pageConf = configs["MAIN"].find(item => item.url === url);
        }
        return {
            urlConfig: pageConf,
            enabledPageTypes: configs["CRITICALCSS_PAGETYPES"][productId] || [],
        };
    } catch (error) {
        console.error("[getPageInternalConfig] Error", error)
    }

}

const extractCriticalCSS = ({ pageConfig, Env, countryProductId, pageTypeId }) => {
    return (
        [EnvConstant.PROD, EnvConstant.QA].includes(Env) &&
        (
            (pageConfig?.urlConfig && pageConfig?.urlConfig?.extractCriticalCSS) ||
            (pageConfig?.enabledPageTypes?.includes(pageTypeId))
        )
    ) ? true : false;
}

function getDefaultResponseHeaders() {
    return {
        'X-XSS-Protection': '1; mode=block',
        'X-Content-Type-Options': 'nosniff',
        'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
        'X-Frame-Options': 'SAMEORIGIN',
        'Content-Security-Policy': `frame-ancestors 'self' ${config.PARTNERED_DOMAINS.join(' ')};`,
        // "Cross-Origin-Embedder-Policy": "require-corp",
        "Cross-Origin-Resource-Policy": "cross-origin",
        // "Cross-Origin-Opener-Policy": "same-origin",
        "Permissions-Policy": "camera=(self), microphone=(), geolocation=(self)",
        "Referrer-Policy": "strict-origin-when-cross-origin"
    }
}

function getContentSecurityPolicy(allowedScriptNonce = []) {
    const nonceDirectives = allowedScriptNonce.map(nonce => `'nonce-${nonce}'`).join(' ');
    /*
    *   sha256-eOcoZqh8pP0qUd41Lu2w/Pq/ao1wfGf5RKErKPEVuwM= For allowing the dynamic injection of css
    *   generated from - "this.media='all'; this.onload=null;"
    */
    return {
        'Content-Security-Policy': `frame-ancestors 'self' ${config.PARTNERED_DOMAINS.join(' ')}; script-src 'self' 'strict-dynamic' 'unsafe-inline' 'unsafe-eval' 'unsafe-hashes' 'sha256-eOcoZqh8pP0qUd41Lu2w/Pq/ao1wfGf5RKErKPEVuwM=' ${nonceDirectives} ${allowedScriptDomains.join(' ')}; object-src 'none'; base-uri 'self';`
    }
}

const updatePodcastData = async () => {
    const resp = await getPodcasts()
    const parsedPodcasts = parsePodcasts(resp)
    const fetchDataForProductIds = Object.keys(parsedPodcasts).map(item => parseInt(item))
    return { fetchDataForProductIds, ...parsedPodcasts }
}

const getFooterLinks = async (componentType = "FOOTER_LINKS") => {
    const resp = await cacheService.getComponentConfig(null, null, componentType, null);
    return resp.data ?? [];
}

const getInterlinkingLinksData = async (productId, component, url = '') => {
    const type = component?.fieldValues?.type || 1
    const interlinkingLinks = await cacheService.getComponentConfig(productId , null, "INTERLINKING_LINKS");
    
    if (!interlinkingLinks) return null;
    const interlinkingLinksData = interlinkingLinks.data?.filter((item)=>item.type == type);
    if (interlinkingLinksData && interlinkingLinksData.length > 0 && url) {
        interlinkingLinksData[0].links = interlinkingLinksData[0].links.filter((item) => item.url != url)
        return interlinkingLinksData[0]
    }
    return null
}

module.exports = {
    getLang,
    getPreloadLinks,
    updateMultiTab,
    replaceWildCards,
    updateCalculatorData,
    getBestQuotes,
    getNetworkList,
    updateHospitalsList,
    updateMultipleQuotesData,
    updateQuoteData,
    newsFeatureHandler,
    updateRelatedWidget,
    updateDataArr,
    removeQuoteContent,
    injectPredefinedBanners,
    fetchBUJounreyElement,
    getfirstFieldOptions,
    getProductJourneyElement,
    getLinks,
    getRatingData,
    incrementPageView,
    getUserForm,
    getLatestArticles,
    getHeaderCall,
    isMobile,
    exitIntentDataHandler,
    footerPopupDataHandler,
    homeBannerDataHandler,
    newsAndupdatePageHandler,
    ceoBlogPageHandler,
    ceoBlogPopularPostsDataHandler,
    glossaryPageHandler,
    articlePreviewPageHandler,
    getFirstFoldRatingData,
    getRatingAndReviewsData,
    getScriptTags,
    getLinkTags,
    getStyleTags,
    getPreconnects,
    // minifyHtml,
    getSEOPagesRegex,
    getUploadJson,
    getDynamicTableData,
    isUserFormV2,
    // genCriticalStyles,
    minifyCss,
    getPageInternalConfig,
    extractCriticalCSS,
    getDefaultResponseHeaders,
    getContentSecurityPolicy,
    getFooterLinks,
    getInterlinkingLinksData
}