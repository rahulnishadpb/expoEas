// import Axios from 'axios';
import fs from 'fs';
import * as React from "react";
import ReactDOMServer from 'react-dom/server';
import { Provider } from "react-redux";
import { StaticRouter } from 'react-router-dom';
import App from '../filters/App';
import store from '../filters/store/store';
import { URL_CONSTANT } from "../utils/urls";
import { CountryProductIds, FILTER_PAGE_QUOTES_SORT_BY, ReducerConstant } from "../utils/constants";
import { createQuoteStacks, getFilterPageMeta, getSourceId , flatContent } from "./common.service";

import ServerInstance from './serverInstance.service';

const DIST_FOLDER ='./filters'
const PATH_TO_INDEX_HTML = '../src/filters/index.html';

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
function _findJsFileName() {
    return new Promise((resolve, reject) => {
        fs.readdir(DIST_FOLDER, (err, files) => {
            if (err) {
                reject(err);
            }

            let jsFileNames = [];

            for (let key in files) {
                try {

                    if (files.hasOwnProperty(key)) {
                        let file = files[key];

                        if (file.endsWith('.js')) {
                            jsFileNames.push(file);
                        }
                    }
                } catch (error) {
                    reject(error);
                }
            }
            resolve(jsFileNames);
        })
    })
}
function _readStyles() {
    return new Promise((resolve, reject) => {
        fs.readdir(DIST_FOLDER, (err, files) => {
            let stylePromises = [];

            for (let file of files) {

                if (file.includes('.css')) {
                    stylePromises.push(_readFileAsync(`${DIST_FOLDER}/${file}`));
                }
            }

            Promise.all(stylePromises).then((styleFilesData) => {
                resolve(styleFilesData)
            }).catch((e) => {
                reject(e)
            })
        })
    })
}

async function getUserFormJson(reqUrl) {
    try {
        const formType = 10;
        const headers = getHeaders(reqUrl);
        const { data } = await ServerInstance.get(URL_CONSTANT.CAR_USER_FORM(formType), { headers });

        if (data?.screen.length !== 0) {
          // fetch and add options for first field in userForm
          const firstField = data.screen[0].fields[0]
          await getFieldOptions(firstField);
        }

        return {
          metaData:{
            countryProductId : CountryProductIds.HEALTH_INSURANCE
          },
          userForm:data
        }
    } catch (error) {
        console.error('[getUserFormJson] error:', error);
        throw error;
    }
  }

/**
 * Get form field options
 * Appends options to field
 * @param field
 * @returns {Promise<void>}
 */
async function getFieldOptions(field) {
  try {
    // if options are already fetched, return
    if (!field.fetch) return;
    // fetch options
    const { data } = await ServerInstance.get(field.fetchOptions.url, { headers: getHeaders() });
    // add options to field
    field.options = data;
    // set fetch to false
    field.fetch = false;
  } catch (e) {
    console.error('[getFieldOptions] error:', e);
  }
}


const renderFilterHandler = async (req, res) => {
    try {
        const isMobileRequest = req.isMobile;
        const [headerData, filterData, jsonData] = await Promise.all(
          [
            getHeaderCall(isMobileRequest,req.url),
            getFilterInitialData(req.url),
            getUserFormJson(req.url),
          ]
        );

        const { options, ...urlOptions } = await parseUrl(filterData, req);
        const quotes = await getQuotes(urlOptions.ids);

        const preloadedState = {
          [ReducerConstant.FILTERS_REDUCER]: {
            url: req.url,
            headerData: headerData && headerData.header || [],
            logoData: headerData && headerData.logo || null,
            shortLogoData: headerData && headerData.shortLogo || null,
            filters: filterData,
            params: req.params.filters,
            jsonData,
            isMobile: isMobileRequest,
            options,
            urlOptions,
            quotes
          }
        };

        const reduxStore = store(preloadedState);

        const InitialComponent = (
            <Provider store={reduxStore}>
                <StaticRouter location={req.url} context={reduxStore.getState()}>
                    <App />
                </StaticRouter>
            </Provider>
        );

        const app = ReactDOMServer.renderToString(InitialComponent);

        sendIndexPage(req, res, app, preloadedState);
    } catch (error) {
        console.log("ERR:::: In Filters.service.js ", error);
        throw error;
    }
};

const getHeaderCall = async (isMobileRequest = false,reqUrl) => {
  try {
    const { data } = await ServerInstance.get(
      URL_CONSTANT.GET_HEADER_LOGO,
      { headers: getHeaders(reqUrl) }
    );
    if (isMobileRequest) {
      data.header = flatContent(data.header);
    }
    return data;
  } catch (e) {
    console.error('[getHeaderCall] error:', e);
    throw e;
  }
}

const getFilterInitialData = async (reqUrl) => {
  try {
    const { data } = await ServerInstance.get(
      URL_CONSTANT.GET_FILTERS,
      { headers: getHeaders(reqUrl) }
    );
    return data;
  } catch (e) {
    console.error('[getFilterInitialData] error:', e);
    throw e;
  }
}

/**
 * Get filter options
 * @param {[]} filtersList - list of filters
 * @returns {Promise<{}>} - options object with key as filter key and value as options
 */
async function getFilterOptions(filtersList = []) {
  const options = {};

  try {
    // get options for each filter
    const promises = await Promise.all(
      filtersList.map(async filter => {
        // check if filter is age filter
        const isAgeFilter = filter.key.includes('age');
        // get filter options
        const { data } = await ServerInstance.get(filter.path, { headers: getHeaders() });
        return {
          key: filter.key,
          // if age options are in data.member
          options: isAgeFilter ? data.member : data
        };
      })
    );
    // set options
    for (const promiseResult of promises) {
      // set value as options to filter key
      options[promiseResult.key] = promiseResult.options;
    }
  } catch (e) {
    console.error('Error in fetching filter options', e);
  }

  return options;
}

/**
 * Get filter payload from url
 * @param {Request.url} pathName - url path
 * @param {{}} options - filter options
 * @param {{}} filter - filter object
 * @returns {{names: {}, paths: {}, ids: {}}} - filter payload
 */
const getFilterPayloadFromUrl = ( pathName, options, filter ) => {
  pathName = pathName && pathName.split("filter/")[1].replace("/", "").trim();
  let keyFromPath = pathName && pathName.split("+");
  let ids = {};
  let names = {};
  let paths = {};

  if (keyFromPath) {
    options &&
    options.map(( option ) => {
      if (keyFromPath.includes(option.path)) {
        ids[`${filter.key}`] = option.id;
        names[`${filter.key}`] = option.name;
        paths[`${filter.key}`] = option.path;
      }
      keyFromPath && keyFromPath.map(keyPath => {
        if (keyPath.includes('for') || keyPath.includes('with') || keyPath.includes('ped')) {
          if (keyPath.includes('for')) {
            keyPath = keyPath.replace('for-', ' ').trim()
            keyPath = keyPath.replace('-health-insurance', '').trim()
            keyPath = keyPath.replace('-health-insurance', '').trim()
          }
          if (keyPath.includes('with')) {
            keyPath = keyPath.replace('with-', '').trim()
            keyPath = keyPath.replace('-ped-cover', '').trim()
            // console.log(keyPath, 'keyPath')
          }
          if (keyPath.includes(option.path) && ( filter.fieldType == 'checkbox' || filter.fieldType == 'checkboxImage' )) {
            ids[`${filter.key}`] = [option.id];
            names[`${filter.key}`] = [option.name];
            paths[`${filter.key}`] = [option.path];
          }
        }
      })
    });
    keyFromPath && keyFromPath.map(keyPath => {
      if (keyPath.includes('for') || keyPath.includes('with') || keyPath.includes('ped')) {
        if (keyPath.includes('for')) {
          keyPath = keyPath.replace('for-', ' ').trim()
          keyPath = keyPath.replace('-health-insurance', '').trim()
          keyPath = keyPath.replace('-health-insurance', '').trim()
        }
        if (keyPath.includes('with')) {
          keyPath = keyPath.replace('with-', '').trim()
          keyPath = keyPath.replace('-ped-cover', '').trim()
        }
        if (keyPath.includes('and')) {
          let multipleKeyPath = keyPath.split('-and-')
          // console.log(multipleKeyPath, 'multipleKeyPath')
          multipleKeyPath.length > 0 && multipleKeyPath.map(( singleKeyPath, i ) => {
            options.map(option => {
              if (singleKeyPath.includes(option.path)) {
                if (i == 0) {
                  ids[`${filter.key}`] = [option.id];
                  names[`${filter.key}`] = [option.name];
                  paths[`${filter.key}`] = [option.path];
                } else {
                  ids[`${filter.key}`] && ids[`${filter.key}`].push(option.id);
                  names[`${filter.key}`] && names[`${filter.key}`].push(option.name);
                  paths[`${filter.key}`] && paths[`${filter.key}`].push(option.path);
                }
              }
            })
          })
        }
      }
    });
  }

  return { ids, paths, names };
}

const DOMESTIC_WORKER_PROFILE_ID = 4;

/**
 * Parse url, and get filter data
 * @param {[]} filtersList - list of filters
 * @param {Request} req - request object
 * @returns {Promise<{ ids: {}, names: {}, paths: {}, options: {} }>} - filter data
 */
async function parseUrl( filtersList, req ) {
  /** default ids, names, and paths */
  const
    ids = {
      age: 21,
      cover: 150000,
      income: 4001,
      profiles: 1,
    },
    names = {
      age: '21 years',
      cover: "AED 150,000",
      profiles: 'Self',
    },
    paths = {};

  const ageFilter = {};
  const filtersWithoutAge = filtersList.filter(filter => {
    if (filter.key.includes('age')) {
      Object.assign(ageFilter, filter);
      return false;
    }
    return true;
  });

  /** Get options for all filters except age, because age api requires profile value */
  const options = await getFilterOptions(filtersWithoutAge);
  /** parse all filters except age */
  parseAndAddData(filtersWithoutAge, options);

  /** update age api */
  ageFilter.path = ageFilter.path.replace(':profile', ids.profiles);

  /** Get options for age filter */
  const ageOptions = await getFilterOptions([ageFilter]);
  options[ageFilter.key] = ageOptions[ageFilter.key];
  /** parse age filter from url */
  parseAndAddData( [ageFilter], options );

  /** Parse url and update ids, names, and paths */
  function parseAndAddData( filterList = [], options ) {
    filterList.forEach(filter => {
      const parsedPayload = getFilterPayloadFromUrl(req.url, options[filter.key], filter);
      Object.assign(ids, parsedPayload.ids);
      Object.assign(names, parsedPayload.names);
      Object.assign(paths, parsedPayload.paths);
    });
  }

  if (ids.profiles === DOMESTIC_WORKER_PROFILE_ID) {
    /** set default income values for domestic worker */
    ids.income = 3999;
  }

  /** return ids, names, and paths */
  return { ids, names, paths, options };
}

/**
 * Get quotes
 * @param {Object} payload - payload
 * @returns {Promise<[]>} - quotes
 */
async function getQuotes(payload = {}) {
  try {
    // create body object
    const body = { members: [ payload ], sortBy: FILTER_PAGE_QUOTES_SORT_BY };
    // get quotes
    const { data } = await ServerInstance.post(URL_CONSTANT.GET_SEO_QUOTES, body, { headers: getHeaders() });
    // create quote stacks
    return createQuoteStacks(data.quotes || []);
  } catch (e) {
    console.error('Error in fetching quotes', e);
    return [];
  }
}

/**
 * Get request headers
 * @returns {{refererUrl: string, sourceId: string, countryProductId: string}} - headers
 */
function getHeaders(reqUrl) {
  return {
    refererUrl: 'policybazaar',
    sourceId: getSourceId().toString(),
    countryProductId: CountryProductIds.HEALTH_INSURANCE.toString(),
    'x-original-url': reqUrl || "",
  };
}

module.exports = {
    renderFilterHandler
}
