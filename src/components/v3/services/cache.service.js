/**
 * @author Lalit Yadav 21-07-2022.
 */
import fs from 'fs';
import config from '../config/config';
// Utils
import { URL_CONSTANT } from './../utils/urls';
import * as Redis from './../utils/redis/redis';
import { LANGUAGE_OPTIONS } from '../utils/constants';
import { sendGoogleChatMessage } from './webHook.service';
import ServerInstance from '../services/serverInstance.service';

const cache = {
    redirections: {
        data: [],
        refreshedAt: Date.now(), // timestamp at which data was updated
        refreshIn: 24 * 60 * 60 * 1000 // time interval in milliseconds in which data should be updated
    },
    // page key pattern 
    pages: {
        refreshIn: 24 * 60 * 60 * 1000 // applicable for all pages 
    },
    reviews: {
        refreshIn: 24 * 60 * 60 * 1000 // applicable for all pages 
    },
    insurerList: {
        data: [],
        refreshIn: 2 * 60 * 60 * 1000
    },
    // sitemap: {
    //     refreshIn: 4 * 60 * 60 * 1000
    // },
    componentConfig : {
        data :[],
        refreshIn: 2 * 60 * 60 * 1000
    },
    pageTag: {
        data: {},
        refreshIn: 2 * 60 * 60 * 1000
    }
}

/* GET Redirection */
const getRedirections = async (urls = []) => {
    if (!Array.isArray(urls) || urls.length == 0) return []

    // redis key
    const key = config.redis.redirections.key;
    // Get Data from cache
    let redirections = await Redis.get(key);
    redirections = redirections ? JSON.parse(redirections) : null;

    // Update redirection if condition satisfies
    if (!redirections || !redirections.length) {
        redirections = await updateRedirectionsInCache();
    }

    const rslt = []

    for (const url of urls) {
        try {
            const urlWithoutQueryString = url.split('?')[0];
            const queryString = url.split('?')[1];
            let formattedUrl = url.split('?')[0];
            // Remove Slashes      
            formattedUrl = removeSlashes(formattedUrl)
            // Remove Spaces
            formattedUrl = formattedUrl.replace(/ /g, '').replace(/%20/g, '');
            // Arabic Pages 
            formattedUrl = formattedUrl.replace(/ar-ae-/g, 'ar-ae/').replace(/%20/g, '');
            // convert url to lowercase
            formattedUrl = formattedUrl.toLowerCase();
            // check if url ends with / if not add
            formattedUrl = formattedUrl.endsWith('/') ? formattedUrl : `${formattedUrl}/`;
            if (formattedUrl !== urlWithoutQueryString) {
                formattedUrl = queryString ? `${formattedUrl}?${queryString}` : formattedUrl;
                rslt.push({
                    statusCode: 301,
                    destinationUrl: formattedUrl,
                    sourceUrl: url
                })
            }

            // check for redirection
            const redirection = redirections?.find((redirection) => redirection.sourceUrl?.trim() === urlWithoutQueryString);
            if (redirection) {
                redirection.destinationUrl = queryString ? `${redirection.destinationUrl}?${queryString}` : redirection.destinationUrl;
            }
            rslt.push(redirection);

        } catch (error) {
            console.error("[getRedirections] Error: ", error);
            sendGoogleChatMessage({
                errorIn: "*GET_REDIRECTIONS*",
                url,
                errorName: error && error.name,
                errorMessage: error && error.message,
                error: error && error.stack,
            })
            return []
        }
    }

    return rslt
}

const updateRedirectionsInCache = async () => {
    const key = config.redis.redirections.key;
    const expiry = config.redis.redirections.expiry;
    try {

        const response = await ServerInstance.get(URL_CONSTANT.GET_REDIRECTIONS, {
            headers: { refererUrl: " " }
        })

        if (response && response.data && response.data.redirections) {
            // set redirections in Cache
            Redis.setWithExpiry(key, JSON.stringify(response.data.redirections), expiry)
            return response.data.redirections;
        }
    } catch (error) {
        console.error("[updateRedirectionsInCache] ", error)
        sendGoogleChatMessage({
            errorIn: "*UPDATE_REDIRECTIONS_IN_CACHE*",
            apiEndPoint: URL_CONSTANT.GET_REDIRECTIONS,
            errorName: error && error.name,
            errorMessage: error && error.message,
            error: error && error.stack,
        })
    }
}

const removeSlashes = url => {
    url = url.replace(/\/\//g, '/').replace(/\\/g, '/');
    if (url.includes('//') || url.includes('\\')) {
        url = removeSlashes(url)
    }
    return url;
}
/* GET Redirection END... */

/* GET PAGES by productId & pageTypeId */
/*    Sample Pages Structures 
    pages = {
         <key>: {
            data: {
                data: [],
                ...
            },
            refreshedAt: Date.now(), // timestamp at which data was updated
            refreshIn: 24 * 60 * 60 * 1000
         }
        refreshIn: 24 * 60 * 60 * 1000
    } 
*/
// NOTE: category and countryId will only come for travel insurance's location based page type
const getPageDataFromCache = async ({ productId, pageTypeId, sortBy, secondarySortBy, sortOrder, urlPattern, category, countryId, skip = 0, limit = 20, pageTag = "", isArabicPage = false }) => {
    // console.log("[getPageDataFromCache] ",limit, productId, pageTypeId, sortBy, sortOrder, urlPattern, category, countryId)
    try {
        if (!pageTypeId || !productId) {
            return null;
        }

        // create params and key
        // Key Format:  <productId>-<pageTypeId>-<sortBy>-<sortOrder>-<urlPattern>-<category>-<countryId>
        const params = { productId, pageTypeId, skip, limit };
        let key = `${productId}-${pageTypeId}-${skip}-${limit}`;
        if (sortBy) {
            params.sortBy = sortBy;
            key = `${key}-${sortBy}`;
        }

        if (secondarySortBy) {
            params.secondarySortBy = secondarySortBy;
            key = `${key}-${secondarySortBy}`;
        }

        if (sortOrder) {
            params.sortOrder = sortOrder;
            const sort = sortOrder.toLowerCase() === 'asc' ? 'asc' : 'desc';
            key = `${key}-${sort}`;
        }
        if (urlPattern) {
            params.urlPattern = urlPattern;
            key = `${key}-${urlPattern}`;
        }
        if (category) {
            // 1    All Countries
            // 2    All cities
            // 3    cityPages of specific country
            params.category = category;
            key = `${key}-${category}`;

            if (category === 3 && countryId) {
                params.countryId = countryId;
                key = `${key}-${countryId}`;
            }
        }
        if (pageTag) {
            params.pageTag = pageTag;
            key = `${key}-${pageTag}`;
        }

        const languageId = isArabicPage ? LANGUAGE_OPTIONS.ARABIC : LANGUAGE_OPTIONS.ENGLISH
        params.languageId = languageId
        key = `${key}-${languageId}`;

        // Update data in cache if condition satisfies
        const redisKey = `${config.redis.pages.key}-${key}`;
        let pagesData = await Redis.get(redisKey)
        if (!pagesData) {
            pagesData = await updatePagesInCache(params, redisKey);
        } else {
            pagesData = JSON.parse(pagesData);
        }
        return pagesData;

    } catch (error) {
        console.error("[getPageDataFromCache] Error: ", error);
        sendGoogleChatMessage({
            errorIn: "*GET_PAGE_DATA_FROM_CACHE*",
            apiEndPoint: URL_CONSTANT.GET_REDIRECTIONS,
            errorName: error && error.name,
            errorMessage: error && error.message,
            error: error && error.stack,
        })
        return null
    }
}

const updatePagesInCache = async (params, redisKey) => {
    // console.log("updatePagesInCache: ", params, key, refreshIn)
    const url = URL_CONSTANT.GET_PAGE_DATA(params);
    try {
        const response = await ServerInstance.get(url);
        if (response && response.data) {
            // get redirected pages
            let redirections = await Redis.get(config.redis.redirections.key);
            redirections = redirections ? JSON.parse(redirections) : [];
            // exclude Redirected pages
            const redirectedPages = redirections.map(item => item.sourceUrl);
            const filteredData = response.data.data.filter((page) => !redirectedPages.includes(`/${page.refUrl}`));
            response.data.data = filteredData;
            // Save data in cache
            const expiry = config.redis.pages.expiry;
            Redis.setWithExpiry(redisKey, JSON.stringify(response.data), expiry);
            return response.data;
        }
    } catch (error) {
        console.error("[updatePagesInCache] ", error)
        sendGoogleChatMessage({
            errorIn: "*UPDATE_PAGES_IN_CACHE*",
            apiEndPoint: url,
            errorName: error && error.name,
            errorMessage: error && error.message,
            error: error && error.stack,
        })
    }
}
/* END */

/* GET REVIEWS */
const getReviewsFromCache = async (productId, reviewMeta = {}) => {
    try {
        if (!productId) {
            return null;
        }
        const { providerId, planId, sortBy = "publishAt", sortOrder = "desc", limit } = reviewMeta;
        // create params and key
        // Key Format:  <productId>-<providerId>-<planId>-<sortBy>-<sortOrder>
        const params = { product: productId };
        let key = `${productId}`;
        if (providerId) {
            params.provider = providerId;
            key = `${key}-${providerId}`;
        }
        if (planId) {
            params.plan = planId;
            key = `${key}-${planId}`;
        }
        if (sortBy) {
            params.sortBy = sortBy;
            key = `${key}-${sortBy}`;
        }
        if (sortOrder) {
            params.sortOrder = sortOrder;
            const sort = sortOrder.toLowerCase() === 'asc' ? 'asc' : 'desc';
            key = `${key}-${sort}`;
        }
        if (limit) {
            params.limit = limit;
            key = `${key}-${limit}`;
        }

        // Update data in cache if condition satisfies
        const redisKey = `${config.redis.reviews.key}-${key}`;
        let reviewsData = await Redis.get(redisKey);
        if (!reviewsData) {
            reviewsData = await updateReviewsInCache(params, redisKey);
        } else {
            reviewsData = JSON.parse(reviewsData);
        }
        return reviewsData;
    } catch (error) {
        console.error("[getReviewsFromCache] Error: ", error);
        sendGoogleChatMessage({
            errorIn: "*GET_REVIEWS_FROM_CACHE*",
            errorName: error && error.name,
            errorMessage: error && error.message,
            error: error && error.stack,
        })
        return null
    }
}
const updateReviewsInCache = async (params, redisKey) => {
    // console.log("updateReviewsInCache: ", params, key, refreshIn)
    const url = URL_CONSTANT.GET_REVIEWS_DATA(params);
    try {
        const response = await ServerInstance.get(url);
        if (response && response.data) {
            // Save data in cache
            const expiry = config.redis.pages.expiry;
            Redis.setWithExpiry(redisKey, JSON.stringify(response.data), expiry);
            return response.data;
        }
    } catch (error) {
        console.error("[updateReviewsInCache] ", error)
        sendGoogleChatMessage({
            errorIn: "*UPDATE_REVIEWS_IN_CACHE*",
            apiEndPoint: url,
            errorName: error && error.name,
            errorMessage: error && error.message,
            error: error && error.stack,
        })
    }
}
/* GET REVIEWS  -- END --*/


// -------- Get Insurrer List ---------- //
const getInsurerListInHospitalNetwork = async () => {
    const url = URL_CONSTANT.GET_HEALTH_ALL_INSURERS;
    try {
        let { insurerList } = cache;
        async function fetchList() {
            try {
                const response = await ServerInstance.get(url);
                if (response && response.data) {
                    insurerList.data = [...response.data];
                    insurerList.refreshedAt = Date.now();
                }
            } catch (error) {
                console.error("[getInsurerListInHospitalNetwork] ", error)
            }
        }
        if (insurerList.data && insurerList.data.length == 0) {
            await fetchList()
        } else if (insurerList.data.length > 0 && (Date.now() - insurerList.refreshedAt) > insurerList.refreshIn) {
            await fetchList()
        }
        return insurerList.data
    } catch (error) {
        console.error("[getInsurerListInHospitalNetwork]", error)
        sendGoogleChatMessage({
            errorIn: "*GET_INSURER_LIST_IN_HOSPITAL_NETWORK*",
            apiEndPoint: url,
            errorName: error && error.name,
            errorMessage: error && error.message,
            error: error && error.stack,
        })
    }
}


/* Update Sitemap.xml */
// const updateSitemap = async () => {
//     // console.log("[updateSitemap...]", Date.now(), cache.sitemap.refreshedAt, (Date.now() - cache.sitemap.refreshedAt) > cache.sitemap.refreshIn)
//     try {
//         if (!cache.sitemap.refreshedAt || (Date.now() - cache.sitemap.refreshedAt) > cache.sitemap.refreshIn) {
//             const data = (await ServerInstance.get(URL_CONSTANT.GET_SITEMAP_XML)).data;
//             fs.open('sitemap.xml', 'w', function (err, fd) {
//                 if (err) {
//                     console.log('Unable to open Sitemap.xml');
//                 } else {
//                     cache.sitemap.refreshedAt = Date.now();
//                     fs.write(fd, data, function (err, writtenbytes) {
//                         if (err) {
//                             console.log("Error occurred in Sitemap updation");
//                         } else {
//                             console.log(`Sitemap.xml generated with ${writtenbytes} characters`);
//                         }
//                     })
//                 }
//             })
//         }

//     } catch (error) {
//         console.error("[updateSitemap] ", error)
//         sendGoogleChatMessage({
//             errorIn: "*UPDATE_SITEMAP*",
//             errorName: error && error.name,
//             errorMessage: error && error.message,
//             error: error && error.stack,
//         })
//     }
// }
/* END */

const filterComponentConfig = (componentConfig, productId, pageTypeId, productSubTypeId, componentType, language, dafaultLanguage = false) => {
    // console.log("filterComponentConfig: ", productId, pageTypeId, productSubTypeId, componentType, language, dafaultLanguage, componentConfig)
    const languageId = dafaultLanguage ? 1 : language
    let productConfig = {}
    if (productId && productSubTypeId > 0 && pageTypeId && componentType) {
        productConfig = componentConfig.data.find((item) => (item.productId == productId && (item.productSubTypeId || -1) == productSubTypeId && item.pageTypeId == pageTypeId && item.componentType == componentType && item.languageId == languageId));
    } else if (productId && productSubTypeId > 0 && componentType) {
        productConfig = componentConfig.data.find((item) => (item.productId == productId && (item.productSubTypeId || -1) == productSubTypeId && item.componentType == componentType && item.languageId == languageId));
    } else if (productId && pageTypeId && componentType) {
        productConfig = componentConfig.data.find((item) => (item.productId == productId && item.pageTypeId == pageTypeId && item.componentType == componentType && item.languageId == languageId));
    } else if (productId && componentType) {
        productConfig = componentConfig.data.find((item) => (item.productId == productId && item.componentType == componentType && item.languageId == languageId));
    } else if (componentType) {
        productConfig = componentConfig.data.find((item) => (item.componentType == componentType && item.languageId == languageId));
    }
    if (productConfig === undefined && componentType === "RELATED_WIDGET" && productId) {  // fallBack condition.
        productConfig = componentConfig.data.find((item) => (item.productId == productId && item.componentType == componentType));
    }
    if (productConfig === undefined || JSON.stringify(productConfig) === '{}') {    // FailSafe Condition.
        return undefined;
    }
    return productConfig
}

const filterComponentConfigV2 = (componentConfig, productId, pageTypeId, productSubTypeId, componentType, language, dafaultLanguage = false) => {
    // console.log("filterComponentConfig: ", productId, pageTypeId, productSubTypeId, componentType, language, dafaultLanguage, componentConfig)
    const languageId = dafaultLanguage ? 1 : language
    let productConfig = {}
    if (productId && productSubTypeId > 0 && pageTypeId && componentType) {
        productConfig = componentConfig.data.find((item) => (item.productId == productId && (item.productSubTypeId || -1) == productSubTypeId && item.pageTypeId == pageTypeId && item.componentType == componentType && item.languageId == languageId));
    } else if (productId && productSubTypeId > 0 && componentType) {
        productConfig = componentConfig.data.find((item) => (item.productId == productId && (item.productSubTypeId || -1) == productSubTypeId && item.componentType == componentType && item.languageId == languageId));
    } else if (productId && pageTypeId && componentType) {
        productConfig = componentConfig.data.find((item) => (item.productId == productId && item.pageTypeId == pageTypeId && item.componentType == componentType && item.languageId == languageId));
    } else if (productId && componentType) {
        productConfig = componentConfig.data.find((item) => (item.productId == productId && item.componentType == componentType && item.languageId == languageId));
    } else if (componentType) {
        productConfig = componentConfig.data.find((item) => (item.componentType == componentType && item.languageId == languageId));
    }
    if (productConfig === undefined && componentType === "DISCLAIMER" && productId) {
        productConfig = componentConfig.data.find((item) => (item.productId == productId && !item.pageTypeId && item.componentType == componentType));
    }
    if (productConfig === undefined || JSON.stringify(productConfig) === '{}') {    // FailSafe Condition.
        return undefined;
    }
    return productConfig
}

/**
 * @note : redis cache expiry is not set for 'PREQUOTE-COMPONENT_CONFIG' key.
 *  
 * @param {number} productId 
 * @param {number} pageTypeId 
 * @param {string} componentType 
 * @returns {Object | undefined} config object
 */
const getComponentConfig = async (productId, pageTypeId, componentType, ...rest) => {
    let [productSubTypeId = 0, languageId = 1, url = ''] = rest
    let componentConfig = {};
    try {
        async function fetchComponentConfig() {
            const url = URL_CONSTANT.GET_COMPONENT_CONFIG;
            const redisKey = `${config.redis.componentConfig?.key || ''}`;
            let data = await Redis.get(redisKey);
            if (!data) {
                const response = await ServerInstance.get(url, { params: { isEnabled: true } });
                if (response && response.data) {
                    data = response.data.response ? [...response.data.response] : [];
                    // redisKey && Redis.set(redisKey, JSON.stringify(data));
                    redisKey && Redis.setWithExpiry(redisKey, JSON.stringify(data), config.redis.componentConfig.expiry)
                }
            } else {
                data = JSON.parse(data);
            }
            return data;
        }

        componentConfig['data'] = await fetchComponentConfig();
        let productConfig = {}
        if (url && componentType) {
            productConfig = componentConfig.data.find((item) => (item.componentType == componentType && item.url == url));
            if (productConfig) return productConfig.config
            componentConfig.data = componentConfig.data.filter((item) => {
                // Keep the item if:
                // - it doesn't have a URL OR
                // - the componentType doesn't match
                return !item.url || item.componentType !== componentType;
            });
        }
        productConfig = componentType === "DISCLAIMER" ? filterComponentConfigV2(componentConfig, productId, pageTypeId, productSubTypeId, componentType, languageId) : filterComponentConfig(componentConfig, productId, pageTypeId, productSubTypeId, componentType, languageId)
        if (!productConfig) productConfig = componentType === "DISCLAIMER" ? filterComponentConfigV2(componentConfig, productId, pageTypeId, productSubTypeId, componentType, languageId, true) : filterComponentConfig(componentConfig, productId, pageTypeId, productSubTypeId, componentType, languageId, true)
        return productConfig?.config;

    } catch (error) {
        console.error("[getComponentConfig]", error);
        // sendGoogleChatMessage({
        //     errorIn: "*GET_COMPONENT_CONFIG*",
        //     productId,
        //     pageTypeId, 
        //     componentType,
        //     errorName: error && error.name,
        //     errorMessage: error && error.message,
        //     error: error && error.stack,
        // })
    }
}

const getPageTagData = async (pageTagArray = [], excludeUrl = "", queryObj = {}) => {
    try {
        let { pageTag } = cache;
        let { skip = 0, limit = 20, sortBy = "updatedOn", sortOrder = "desc", productId = 0, pageTypeId = 0 } = queryObj;
        let requestBody = { "tag": pageTagArray, "domainId": 1 }
        if (excludeUrl) requestBody.excludeUrl = excludeUrl.toLowerCase();

        async function fetchPageTagData() {
            const url = URL_CONSTANT.GET_PAGE_BY_PAGE_TAG; // pageTypeId is disabled.
            const response = await ServerInstance.post(url, requestBody);
            if (response && response.data) {
                pageTag.data = response.data ? { ...pageTag.data, [productId]: { ...pageTag.data[productId], ...response.data } } : { ...pageTag.data };
                pageTag.data[productId].refreshedAt = Date.now();   // keeping refreshedAt time for every key[productId] in data obj of pageTag.
                pageTag.refreshedAt = Date.now();
            }
        }

        const refreshedAt = (pageTag.data && pageTag.data[productId] && pageTag.data[productId].refreshedAt) ? pageTag.data[productId].refreshedAt : pageTag.refreshedAt;

        if (JSON.stringify(pageTag.data) === '{}') {
            await fetchPageTagData();
        } else if (JSON.stringify(pageTag.data) !== '{}' && (Date.now() - refreshedAt) > pageTag.refreshIn) {
            for (const [index, tag] of pageTagArray.entries()) {
                let hasKey = false;
                if (pageTag.data[productId]) hasKey = (tag in pageTag.data[productId]);

                if (!hasKey) {
                    await fetchPageTagData()
                    break;
                }
                if (index == pageTagArray.length - 1) {
                    fetchPageTagData()
                }
            }
        } else {    // fall-back condition.
            for (const tag of pageTagArray) {
                let hasKey = false;
                if (pageTag.data[productId]) hasKey = (tag in pageTag.data[productId]);

                if (!hasKey) {
                    await fetchPageTagData()
                    break;
                }
            }
        }
        return pageTag.data[productId];

    } catch (error) {
        console.error("[getPageTagData]", error)
        sendGoogleChatMessage({
            errorIn: "*GET_PAGE_TAG_DATA*",
            pageTagArray,
            excludeUrl,
            queryObj,
            errorName: error && error.name,
            errorMessage: error && error.message,
            error: error && error.stack,
        })
    }
}

/* 
    It Populates data in cache
    Note: Add your function call in this to add data in cache on server start/restart 
*/
const init = async () => {
    // update Sitemap
    // updateSitemap()
    // Clear HTML from redis cache on build
    // process.env.mode && process.env.mode !== "development" && Redis.clearKeysByPattern("PREQUOTES*")
    // Populating Redirections
    updateRedirectionsInCache();
    // Populating Bank Pages
    // getPageDataFromCache({ productId: 17, pageTypeId: 3 })
    // // Populating Articles
    // const productIdArray = [1, 2, 3, 4, 5, 7, 8, 11, 12, 18, 31];
    // for (let i = 0; i < productIdArray.length; i++) {
    //     const params = {
    //         productId: productIdArray[i],
    //         pageTypeId: 2
    //     }
    //     await getPageDataFromCache(params);
    //     await getPageDataFromCache({
    //         ...params,
    //         sortBy: 'pageViews',
    //         sortOrder: 'desc'
    //     });
    // }
}
// init();

export default {
    getRedirections,
    getPageDataFromCache,
    getReviewsFromCache,
    getInsurerListInHospitalNetwork,
    getComponentConfig,
    // updateSitemap,
    getPageTagData,
    init
}