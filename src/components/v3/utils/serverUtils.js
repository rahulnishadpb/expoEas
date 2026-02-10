/**
 * @file Contains Utils & Main Service Helper functions
 * @note this file should only be imported from server
 * 
 */
// Service
import CacheService from './../services/cache.service'
// COnfig
import config from './../config/config';
// Utils
import { getProductJourneyArticleUrlFromProductId } from './utils';
import { URL_CONSTANT } from './urls';
import {CategoriesProductIds, DEFAULT_DOMAIN_ID, PAGE_TYPE_IDS, PAGE_URLS, PLACEHOLDER} from './constants';
import ServerInstance from '../services/serverInstance.service';
// ServiceWorkerRegistration={


const getQuotesData = (productId, pageTypeId, url) => {  // use for both quotes and multiplequote component.
    // console.log("PRODUCTID: ", productId, typeof productId, pageTypeId)
    
    //-------------- NOTE : IF ACTION OBJ IS ADDED IN QUOTESDATA, METHOD AND URL KEY-VALUE PAIR IS MANDATORY TO SPECIFY IN IT , ELSE DO NOT ADD ACTION OBJ --------------- // (FOR MORE DETAILS WALK THROUGH MULTIPLEQUOTES COMPONENT)
    let QuotesData = null;
    switch (parseInt(productId)) {
        case 1: { // Car
            QuotesData = {
                "title": "Best Car Insurance in UAE",
                "description": "Some of the best and the cheapest car insurance quotes in Dubai are:",
                "cardClass": "generic-card",
                // "disclaimer": "*Above mentioned prices are for Nissan Altima S2.5 L, 2017 model.",
                "disclaimer": "*Above mentioned prices are for :make :model :variant, :modelYear model.",
                "cardsLimit": 5,
                "horizontalScroll": false,
                "hideFields":true,
                keysToFilter :[{
                    quoteKey: "planType",
                    fieldValueKey: "planTypeFilter"
                }, {
                    quoteKey: "label",
                    fieldValueKey: "insurerFilter"
                }
                  ],
                fields: [{
                    type: 'dropdown',
                    label: "Make",
                    id: "make",
                    journeyId:"makeId",
                    required: true,
                    placeHolder: 'Select Make',
                    fetchOptions: {
                        "url": `${config.API.BASE_URL}carmakes`,
                        "params": null,
                        "idKey": "id",
                        "valueKey": "name",
                        "async": true
                    },
                    options: [{ id: 41, name: "Honda" }],
                    value: { id: 41, name: "Honda" }
                }, {
                    type: 'dropdown',
                    label: "Year",
                    id: "modelYear",
                    journeyId:"modelYear",
                    required: true,
                    placeHolder: 'Select Year',
                    fetchOptions: {
                        "url": `${config.API.BASE_URL}model_years`,
                        "params": null,
                        "idKey": "id",
                        "valueKey": "name",
                        "async": true
                    },
                    options: [{ id: 2017, name: "2017" }],
                    value: { id: 2017, name: "2017" }
                }, {
                    type: 'dropdown',
                    label: "Model",
                    id: "model",
                    journeyId:"modelId",
                    required: true,
                    placeHolder: 'Select Model',
                    fetchOptions: {
                        "url": `${config.API.BASE_URL}carmodels/:modelYear/:make`,
                        "params": [
                            "make",
                            "modelYear"
                        ],
                        "idKey": "id",
                        "valueKey": "name",
                        "async": true
                    },
                    options: [{ id: 371, name: "City" }],
                    value: { id: 371, name: "City" }
                }, {
                    type: 'dropdown',
                    label: "Variant",
                    id: "variant",
                    journeyId:"variantId",
                    required: true,
                    placeHolder: 'Select Variant',
                    fetchOptions: {
                        "url": `${config.API.BASE_URL}carvariants/:modelYear/:make/:model`,
                        "params": [
                            "make",
                            "model",
                            "modelYear"
                        ],
                        "idKey": "id",
                        "valueKey": "name",
                        "async": true
                    },
                    options: [{ id: 1371, name: "EX 1.5L" }],
                    value: { id: 1371, name: "EX 1.5L" }
                }],
                filters: [{
                    id: 'plan-type-filter', // unique identifier
                    label: "",
                    quoteKey: 'planType',
                    options: [{
                        label: "Comprehensive",
                        value: 'comprehensive',
                    },{
                        label: "Third Party",
                        value: 'third party',
                    }],
                    value: "comprehensive"
                }],
                action: {
                    method: 'post',
                    url: `${config.API.CAR_URL}seo/quotes`,
                }
            }
            break;
        }
        case 2 : {
            QuotesData = {
                title: "Top Travel Insurance Plans in UAE",
                description: "Some of the best Travel Insurance quotes in UAE & Dubai are :",
                cardClass: "bnk-acc-card",
                "cardsLimit": 4,
                "horizontalScroll": false,
                "hideFields":true,
                // keysToFilter :[{
                //     quoteKey: "label",
                //     fieldValueKey: "bankName"
                // }, {
                //     quoteKey: "offerText",
                //     fieldValueKey: "accountType"
                // }
                //   ],
                action: {
                    method: 'post',
                    url: `${config.API.URL}travel/seo/quotes`,
                }
            }
            break;
        }
        case 3 : {
            QuotesData = {
                "title": "Health Insurance UAE Plans",
                "description": "",
                // "disclaimer": "The above plans and premiums are for :cover Sum insured for 1 Adult of :age for :city city.",
                "disclaimer": "Plans shown as per selected filters. T&Cs apply",
                "cardsLimit": 5,
                "horizontalScroll": false,
                // "hideFields" : (pageTypeId == 1 ? false : true ),   // hide fields for all pageType except BU Pages. 
                "hideFields" : true,
                fields: [{
                    type: 'dropdown',
                    label: "Profile",
                    id: "profiles",
                    journeyId: "profiles",
                    fetchOptions: {
                        "url": `${config.API.HEALTH_BASE_URL}seo/profile`,
                        "params": null,
                        "idKey": "id",
                        "valueKey": "name",
                        "async": true
                    },
                    options: [{ id: 1, name: "Self" }],
                    value: { id: 1, name: "Self" }
                }, {
                    type: 'dropdown',
                    label: "Age",
                    id: "age",
                    journeyId: "insuredAge",
                    fetchOptions: {
                        "url": `${config.API.HEALTH_BASE_URL}seo/age/profile`,
                        "params": null,
                        "idKey": "id",
                        "valueKey": "name",
                        "async": true
                    },
                    options: [{ id: 30, name: "30 Years" }],
                    value: { id: 30, name: "30 Years" }
                }, {
                    type: 'dropdown',
                    label: "Cover",
                    id: "cover",
                    journeyId: "coverId",
                    fetchOptions: {
                        "url": `${config.API.HEALTH_BASE_URL}seo/sum-insured`,
                        "params": null,
                        "idKey": "id",
                        "valueKey": "name",
                        "async": true
                    },
                    fetched : true, // Flag for options.
                    options: [{ id: 150000, name: "AED 150,000" } ,{id: 250000,name:"AED 250,000"}, { id: 500000, name: "AED 500,000" },{ id: 1000000, name: "AED 1,000,000" },{ id: 3000000, name: "AED 3,000,000" },{ id: 5000000, name: "AED 5,000,000" }],
                    value: { id: 1000000, name: "AED 1,000,000" }
                }, {
                    type: 'dropdown',
                    label: "City",
                    id: "city",
                    journeyId: "cityId",
                    fetchOptions: {
                        "url": `${config.API.HEALTH_BASE_URL}seo/city`,
                        "params": null,
                        "idKey": "id",
                        "valueKey": "name",
                        "async": true
                    },
                    options: [{ id: 1, name: "Dubai" }],
                    value: { id: 1, name: "Dubai" }
                },{
                    type: 'multiSelect',
                    label: "Insurer",
                    id: "insurers",
                    isMulti: true,
                    defaultOptions: true,
                    placeHolder: "Insurer Name",
                    required: false,
                    fetchOptions: {
                        "url": `${config.API.HEALTH_BASE_URL}seo/insurers`,
                        "params": null,
                        "idKey": "id",
                        "valueKey": "name",
                        "async": true
                    },
                    options: [],
                    value: [],
                    isFieldToHide : true // Flag for render this field or not.
                }, ],
                action : {
                    url:`${config.API.HEALTH_BASE_URL}seo/quotes`,
                    method:"post",
                },
                showTabs : true,
                tabData:[
                    {
                        id: 0,
                        label:'Individual',
                        members: [
                            {profiles: 1, age: 30, cover: 1000000, city: 1, insurers: []}
                        ]

                    },
                    {
                        id: 1,
                        label:'Senior Citizen',
                        members: [
                            {profiles: 1, age: 61, cover: 1000000, city: 1, insurers: []}
                        ]

                    },
                    {
                        id: 2,
                        label:'Family',
                        members: [
                            {"profiles":1,"age":32,"cover":1000000,"city":1,"insurers":[],"relationship":9, "gender" : 1}, //self
                            {"profiles":1,"age":28,"cover":1000000,"city":1,"insurers":[],"relationship":8, "gender" : 2}, //spouse
                            {"profiles":1,"age":6,"cover":1000000,"city":1,"insurers":[],"relationship":5, "gender" : 1}, //son
                            {"profiles":1,"age":2,"cover":1000000,"city":1,"insurers":[],"relationship":6, "gender" : 2} //daughter
                            ]

                    }
                ]

            }
            break;
        }
        case 4 : { // Investment
            QuotesData = {
                title: "Best Investment Plans in UAE",
                description: "Some of the best Investment quotes in UAE & Dubai are:",
                cardClass: "investment-quotes",
                "cardsLimit": 5,
                "horizontalScroll": false,
                "hideFields":false,
                fields: [{
                    type: 'dropdown',
                    label: "Policy Term",
                    id: "term",
                    journeyId: "term",
                    fetchOptions: {
                        "url": `${config.API.INVESTMENT_BASE_URL}seo/filtersPayTerms`,
                        "params": null,
                        "idKey": "id",
                        "valueKey": "name",
                        "async": true
                    },
                    fetched:false,
                    value: { id: 10, name: "10 Years" }
                }, {
                    type: 'dropdown',
                    label: "Investment Amount",
                    id: "amount",
                    journeyId: "amount",
                    fetchOptions: {
                        "url": `${config.API.INVESTMENT_BASE_URL}seo/filtersInvestmentAmount`,
                        "params": null,
                        "idKey": "id",
                        "valueKey": "name",
                        "async": true
                    },
                    fetched:false,
                    value: { id: 4000, name: "4000 AED" }
                },
                {
                    type:'switchButton',
                    label:'Payment Frequency',
                    id:'paymentFrequencyId',
                    journeyId:'paymentFrequencyId',
                    className:'term-frequency-switch',
                    fetched:true,
                    options: [{ id: 1, name: "Yearly" }, { id: 12, name: "Monthly" }],
                    value:{id: 12 , name : 'Monthly'},
                    fetchOptions:{
                        "idKey":"id"
                    }
                }
                
             ],
                keysToFilter :[{
                    quoteKey: "insurerName",
                    fieldValueKey: "insurer"
                }],
                action: {
                    method: 'post',
                    url: `${config.API.URL}investment/seo/quotes`,
                }
            }
            break;

        }
        case 5 : { // Term
            QuotesData = {
                title: "Best Term Insurance Plans in UAE",
                description: "Some of the best Term Insurance quotes in UAE & Dubai are:",
                cardClass: "term-quotes",
                "cardsLimit": 5,
                "horizontalScroll": false,
                "hideFields":false,
                fields: [{
                    type: 'dropdown',
                    label: "Policy Term",
                    id: "term",
                    journeyId: "term",
                    fetchOptions: {
                        "url": `${config.API.TERM_BASE_URL}seo/filtersTerms`,
                        "params": null,
                        "idKey": "id",
                        "valueKey": "name",
                        "async": true
                    },
                    fetched:false,
                    value: { id: 10, name: "10 Years" }
                }, {
                    type: 'dropdown',
                    label: "Age",
                    id: "age",
                    journeyId: "insuredAge",
                    fetchOptions: {
                        "url": `${config.API.TERM_BASE_URL}seo/filtersAges`,
                        "params": null,
                        "idKey": "id",
                        "valueKey": "name",
                        "async": true
                    },
                    fetched:false,
                    value: { id: 30, name: "30 Years" }
                }, {
                    type: 'dropdown',
                    label: "Cover",
                    id: "cover",
                    journeyId: "coverId",
                    fetchOptions: {
                        "url": `${config.API.TERM_BASE_URL}seo/filtersCovers`,
                        "params": null,
                        "idKey": "id",
                        "valueKey": "name",
                        "async": true
                    },
                    fetched:false,
                    value: { id: 1000000, name: "AED 1000000" }
                },
                {
                    type:'switchButton',
                    label:'Payment Frequency',
                    id:'paymentFrequencyId',
                    journeyId:'paymentFrequencyId',
                    className:'term-frequency-switch',
                    fetched:true,
                    options: [{ id: 1, name: "Yearly" } ,{id: 12,name:"Monthly"}],
                    value:{id:12,name:'Monthly'},
                    fetchOptions:{
                        "idKey":"id"
                    }
                }
             ],
                keysToFilter :[{
                    quoteKey: "insurerName",
                    fieldValueKey: "insurer"
                }],
                action: {
                    method: 'post',
                    url: `${config.API.URL}term/seo/quotes`,
                }
            }
            break;

        }
        case 7: { // Credit Cards
                QuotesData = {
                    title: "Most Popular Credit Card in UAE ",
                    description: "",
                    "cardClass": "credit-card-cashback",
                    "cardsLimit": 5,
                    "horizontalScroll": false,
                    keysToFilter :[{  // filter keys respective to each other.
                        quoteKey: "label",
                        fieldValueKey: "cardFilter"
                    }],
                    "hideFields":false,
                    fields: [{
                        type: 'multiSelect',
                        label: "Bank Name",
                        id: "bankIds",
                        isMulti: true,
                        defaultOptions: true,
                        placeHolder: "Bank Name",
                        required: false,
                        fetchOptions: {
                            "url": `${config.API.CREDIT_CARD_BASE_URL}banks`,
                            "params": null,
                            "idKey": "id",
                            "valueKey": "name",
                            "async": true
                        },
                        options: [
                            {
                                "id": 28,
                                "name": "Commercial Bank of Dubai"
                            },
                            {
                                "id": 34,
                                "name": "Citibank"
                            },
                            {
                                "id": 26,
                                "name": "Emirates NBD"
                            },
                            {
                                "id": 27,
                                "name": "Emirates Islamic"
                            },
                            {
                                "id": 35,
                                "name": "Abu Dhabi Commercial Bank"
                            },
                            {
                                "id": 25,
                                "name": "First Abu Dhabi Bank"
                            },
                            {
                                "id": 33,
                                "name": "Abu Dhabi Islamic Bank"
                            },
                            {
                                "id": 29,
                                "name": "RAKBANK"
                            },
                            {
                                "id": 30,
                                "name": "Mashreq Bank"
                            },
                            {
                                "id": 46,
                                "name": "Dubai Islamic Bank"
                            },
                            {
                                "id": 36,
                                "name": "Deem Finance"
                            },
                            {
                                "id": 32,
                                "name": "HSBC"
                            },
                            {
                                "id": 31,
                                "name": "Standard Chartered Bank"
                            },
                            {
                                "id": 47,
                                "name": "Dubai First"
                            },
                            {
                                "id": 43,
                                "name": "Ajman Bank"
                            },
                            {
                                "id": 39,
                                "name": "Sharjah Islamic Bank"
                            },
                            {
                                "id": 85,
                                "name": "Liv."
                            },
                            {
                                "id": 66,
                                "name": "Al Hilal"
                            },
                            {
                                "id": 86,
                                "name": "Al Masraf"
                            },
                            {
                                "id": 41,
                                "name": "Arab Bank"
                            },
                            {
                                "id": 90,
                                "name": "Wio"
                            },
                            {
                                "id": 91,
                                "name": "Zand"
                            },
                            {
                                "id": 92,
                                "name": "Mashreq Neo"
                            },
                            {
                                "id": 93,
                                "name": "Aafaq"
                            }
                        ],
                        value: []
                    }, {
                        type: 'multiSelect',
                        label: "Reward Type",
                        id: "rewardTypeIds",
                        isMulti: true,
                        defaultOptions: true,
                        placeHolder: "Reward Type",
                        required: false,
                        fetchOptions: {
                            "url": `${config.API.CREDIT_CARD_BASE_URL}rewardTypes`,
                            "params": null,
                            "idKey": "id",
                            "valueKey": "name",
                            "async": true
                        },
                        options: [
                            {
                                "id": 1,
                                "name": "Cashback"
                            },
                            {
                                "id": 2,
                                "name": "Airmiles"
                            },
                            {
                                "id": 3,
                                "name": "Points"
                            },
                            {
                                "id": 4,
                                "name": "Rewards"
                            },
                            {
                                "id": 5,
                                "name": "Smiles"
                            }
                        ] ,
                        value: []
                    }, {
                        type: 'multiSelect',
                        label: "Feature Type",
                        id: "featureIds",
                        isMulti: true,
                        defaultOptions: true,
                        placeHolder: "Feature Type",
                        required: false,
                        fetchOptions: {
                            "url": `${config.API.CREDIT_CARD_BASE_URL}features`,
                            "params": null,
                            "idKey": "id",
                            "valueKey": "name",
                            "async": true
                        },
                        options: [
                            {
                                "id": 1,
                                "name": "Free for Life"
                            },
                            {
                                "id": 2,
                                "name": "Free for 1st year"
                            },
                            {
                                "id": 3,
                                "name": "Cashback"
                            },
                            {
                                "id": 4,
                                "name": "Welcome Bonus"
                            },
                            {
                                "id": 5,
                                "name": "Airport Lounge Access"
                            },
                            {
                                "id": 6,
                                "name": "Movie Discounts"
                            },
                            {
                                "id": 7,
                                "name": "Dining Discounts"
                            },
                            {
                                "id": 8,
                                "name": "Valet Parking"
                            },
                            {
                                "id": 9,
                                "name": "Golf Benefits"
                            },
                            {
                                "id": 10,
                                "name": "Travel Discounts / Benefits"
                            },
                            {
                                "id": 11,
                                "name": "Hotel Discounts"
                            },
                            {
                                "id": 12,
                                "name": "Etihad Miles"
                            },
                            {
                                "id": 13,
                                "name": "Smart Miles"
                            },
                            {
                                "id": 14,
                                "name": "Special Discounts"
                            },
                            {
                                "id": 15,
                                "name": "Exclusive for UAE Nationals"
                            },
                            {
                                "id": 16,
                                "name": "Health Club Memberships"
                            },
                            {
                                "id": 17,
                                "name": "Travel Insurance"
                            },
                            {
                                "id": 18,
                                "name": "Airport Meet & Greet"
                            },
                            {
                                "id": 19,
                                "name": "Airport Pick-Up / Drop"
                            },
                            {
                                "id": 20,
                                "name": "Roadside Assistance"
                            },
                            {
                                "id": 21,
                                "name": "Purchase Protection & Extended Warranty"
                            },
                            {
                                "id": 22,
                                "name": "Vehicle Registration & Servicing Pick-Up/Drop"
                            },
                            {
                                "id": 23,
                                "name": "Balance Transfer"
                            },
                            {
                                "id": 24,
                                "name": "Airport Transfer"
                            },
                            {
                                "id": 25,
                                "name": "Anghami Membership"
                            },
                            {
                                "id": 26,
                                "name": "Airport Spa"
                            },
                            {
                                "id": 27,
                                "name": "Careem Rides"
                            },
                            {
                                "id": 28,
                                "name": "Insurance"
                            },
                            {
                                "id": 29,
                                "name": "Flexible Payments"
                            },
                            {
                                "id": 30,
                                "name": "Financial Benefit"
                            },
                            {
                                "id": 31,
                                "name": "Amazon Prime Membership"
                            },
                            {
                                "id": 32,
                                "name": "Agoda Offer"
                            },
                            {
                                "id": 33,
                                "name": "Bicestor Village Shopping"
                            },
                            {
                                "id": 34,
                                "name": "Avis Car Rental"
                            },
                            {
                                "id": 35,
                                "name": "Salik Top Up"
                            },
                            {
                                "id": 36,
                                "name": "Accident Insurance"
                            },
                            {
                                "id": 37,
                                "name": "Education Cover"
                            },
                            {
                                "id": 38,
                                "name": "Lifestyle Benefits"
                            },
                            {
                                "id": 39,
                                "name": "Emergency Assistance"
                            },
                            {
                                "id": 40,
                                "name": "High Credit Limits"
                            },
                            {
                                "id": 41,
                                "name": "Loyalty Benefits"
                            },
                            {
                                "id": 42,
                                "name": "Amazon Gift Card"
                            },
                            {
                                "id": 43,
                                "name": "Skywards Miles"
                            },
                            {
                                "id": 44,
                                "name": "Skywards Silver Membership"
                            },
                            {
                                "id": 45,
                                "name": "Skywards Gold Membership"
                            },
                            {
                                "id": 46,
                                "name": "No minimum spend"
                            },
                            {
                                "id": 47,
                                "name": "Nol Card"
                            },
                            {
                                "id": 48,
                                "name": "RTA Transport Payments"
                            },
                            {
                                "id": 49,
                                "name": "Fuel Spends"
                            },
                            {
                                "id": 50,
                                "name": "EI SmartMiles"
                            },
                            {
                                "id": 51,
                                "name": "Instant Purchase"
                            },
                            {
                                "id": 52,
                                "name": "Easy Redemption"
                            },
                            {
                                "id": 53,
                                "name": "Metal Card"
                            },
                            {
                                "id": 54,
                                "name": "Etihad Gold Status"
                            },
                            {
                                "id": 55,
                                "name": "Etihad Silver Status"
                            },
                            {
                                "id": 56,
                                "name": "Inflight Wifi vouchers"
                            },
                            {
                                "id": 57,
                                "name": "Fitness First Privileges"
                            },
                            {
                                "id": 58,
                                "name": "Salaam Points"
                            },
                            {
                                "id": 59,
                                "name": "Travel Benefits"
                            },
                            {
                                "id": 60,
                                "name": "Touch Points"
                            },
                            {
                                "id": 61,
                                "name": "Free Supplementary Cards"
                            },
                            {
                                "id": 62,
                                "name": "Zomato Pro Membership"
                            },
                            {
                                "id": 63,
                                "name": "0% Balance Transfer"
                            },
                            {
                                "id": 64,
                                "name": "Up to 5 free supplementary credit cards"
                            },
                            {
                                "id": 65,
                                "name": "Fitness & Wellness Memberships"
                            },
                            {
                                "id": 66,
                                "name": "AED 100 of Carrefour & Amazon Vouchers"
                            },
                            {
                                "id": 67,
                                "name": "Zero Cash Advance Fees"
                            },
                            {
                                "id": 68,
                                "name": "Spa"
                            },
                            {
                                "id": 69,
                                "name": "Flight bookings"
                            },
                            {
                                "id": 70,
                                "name": "Welcome Miles"
                            },
                            {
                                "id": 71,
                                "name": "Etihad Guest Miles on spend"
                            },
                            {
                                "id": 72,
                                "name": "Complimentary Class upgrades"
                            },
                            {
                                "id": 73,
                                "name": "Fast track to Etihad Gold Tiers"
                            },
                            {
                                "id": 74,
                                "name": "Fast track to Etihad Silver Tiers"
                            },
                            {
                                "id": 75,
                                "name": "Complimentary Lounge Access"
                            },
                            {
                                "id": 76,
                                "name": "VIP access"
                            },
                            {
                                "id": 77,
                                "name": "SHARE points"
                            },
                            {
                                "id": 78,
                                "name": "Protection Benefits"
                            },
                            {
                                "id": 79,
                                "name": "30% discount on Emaar Attraction"
                            },
                            {
                                "id": 80,
                                "name": "Lowest interest rates on spending"
                            },
                            {
                                "id": 81,
                                "name": "Payment plans"
                            },
                            {
                                "id": 82,
                                "name": "Welcome Benefits & Savings up to AED 1,000"
                            },
                            {
                                "id": 83,
                                "name": "Welcome Benefits & Savings up to AED 2,000"
                            },
                            {
                                "id": 84,
                                "name": "Free for 1st year (Limited period offer till 5th September)"
                            },
                            {
                                "id": 85,
                                "name": "Noon Gift voucher of AED 500*"
                            },
                            {
                                "id": 86,
                                "name": "Noon Gift voucher of AED 200*"
                            },
                            {
                                "id": 87,
                                "name": "Get up to 100,000 Skywards Miles"
                            },
                            {
                                "id": 88,
                                "name": "Up to 3.5 Skywards Miles per USD spent"
                            },
                            {
                                "id": 89,
                                "name": "Fast Track to Emirates Skywards Gold Tier membership"
                            },
                            {
                                "id": 90,
                                "name": "Complimentary golf, airport lounge access, valet parking and much more"
                            },
                            {
                                "id": 91,
                                "name": "AED 500 Welcome Bonus"
                            },
                            {
                                "id": 92,
                                "name": "Talabat credit on spends"
                            },
                            {
                                "id": 93,
                                "name": "Unlimited free delivery on talabat"
                            },
                            {
                                "id": 94,
                                "name": "Personalized card design"
                            }
                        ],
                        value: []
                    }, {
                        type: 'text',
                        label: "Filter (Label)",
                        id: "cardType",
                        placeHolder: "Filter (Label)",
                        required: false,
                        fetchOptions: {},
                        options: [],
                        value: '',
                        isHidden: true // Used for handling the visibilty in filters
                    }],
                    action: {
                        method: 'post',
                        url: `${config.API.CREDIT_CARD_BASE_URL}cachePlans/searches`,
                    }
            }
            break;
        }        
        case 8: { // Personal Loans
            QuotesData = {
                "title": "Best Personal Loans in UAE",
                "description": "",
                "cardClass": "generic-card",
                "disclaimer": "",
                "cardsLimit": 5,
                "horizontalScroll": false,
                "hideFields":true,
                keysToFilter :[],
                fields: [{
                    type: 'dropdown',
                    label: "Provider",
                    id: "providerId",
                    journeyId:"providerId",
                    required: false,
                    placeHolder: 'Select Provider',
                    fetchOptions: {
                        "url": `${config.API.PL_BASE_URL}/banks`, // an random enuiryId
                        "params": null,
                        "idKey": "id",
                        "valueKey": "name",
                        "async": true
                    },
                    options: [],
                    value: null
                }],
                filters: [],
                action: {
                    method: 'post',
                    url: `${config.API.PL_BASE_URL}/seo/quotes`,
                }
            }
            break;
        }
        case 12: {
            QuotesData = {
                title: "Best Bank Accounts",
                description: "Some of the Best Bank Accounts in UAE:",
                cardClass: "bnk-acc-card",
                "cardsLimit": 4,
                "horizontalScroll": false,
                "hideFields":false,
                keysToFilter :[{
                    quoteKey: "label",
                    fieldValueKey: "bankName"
                }, {
                    quoteKey: "offerText",
                    fieldValueKey: "accountType"
                }
                  ],
                action: {
                    method: 'post',
                    url: `${config.API.BANK_ACCOUNTS_BASE_URL}cachePlans/searches`,
                }
            }
            break;

        }
        case 13 : { // SME
            QuotesData = {
                "title": "Best SME Insurance in UAE",
                "description": "Some of the best and the cheapest sme insurance quotes in Dubai are:",
                "cardClass": "generic-card",
                "cardsLimit": 5,
                "horizontalScroll": false,
                "hideFields":true, 
            action: {
                    method: 'post',
                    url: `${config.API.SME_BASE_URL}seo/quotes`,
                }
            }
            break;
        }
        case 14 : { // Home Insurance
            QuotesData = {
                "title": "Best Home Insurance in UAE",
                "description": "Some of the best and the cheapest Home insurance quotes in Dubai are:",
                "cardClass": "generic-card",
                "cardsLimit": 5,
                "horizontalScroll": false,
                "hideFields":true, 
            action: {
                    method: 'post',
                    url: `${config.API.HOME_INSURANCE_BASE_URL}seo/quotes`,
                }
            }
            break;
        }
        case 56 : { // CRITICAL_ILLNESS
                QuotesData = {
                    title: "Buy Critical Illness Insurance Plans In UAE",
                    description: "",
                    cardClass: "term-quotes",
                    "cardsLimit": 5,
                    "horizontalScroll": false,
                    "hideFields":true,
                    "disclaimer": "*The monthly premium is for an 18-year-old non-smoker seeking a 5-year term Critical Illness insurance policy with a sum assured of 100,000 AED.",
                    // fields: [],
                    action: {
                        method: 'post',
                        url: `${config.API.URL}term/seo/quotes`,
                    }
                }
                break;
        }
    
        default: {

        }
    }


    if (QuotesData && productId == 7 ) {  // logic moved to individual products
        QuotesData.hideFields = true;
    }

    if(QuotesData && url === PAGE_URLS.DOMESTIC_WORKER){ 
        QuotesData.fields.push({
            type: 'input',
            label: "Income",
            id: "income",
            attributes: {
                "type": "number",
                "required": true,
                "readonly": true,
                "placeholder": "Search..."
            },
            value: 4000
        })
    }
    return QuotesData;
}

const getMultipleQuotesData = (productId) => {
    let fieldValues = null;
    switch (parseInt(productId)) {
        case 7: {
            fieldValues = {
                tabLabel: "Credit Card",
                tabImgUrl: "https://cdn.policybazaar.ae/pbuae/images/credit-card-tab-img.svg",
                redirectUrl : `${config.API.HOME_URL}credit-cards`
            }
            break;
        }
        case 10: {
            fieldValues = {
                tabLabel: "Home Loan",
                tabImgUrl: "https://cdn.policybazaar.ae/pbuae/images/home-loan-tab-img.svg",
                redirectUrl : `${config.API.HOME_URL}mortgage-loan`
            }
            break;
        }
        case 11: {
            fieldValues = {
                tabLabel: "Car Loan",
                tabImgUrl: "https://cdn.policybazaar.ae/pbuae/images/car-loan-tab-img.svg",
                redirectUrl : `${config.API.HOME_URL}car-loans`
            }
            break;
        }
        case 12: {
            fieldValues = {
                tabLabel: "Bank Account",
                tabImgUrl: "https://cdn.policybazaar.ae/pbuae/images/icon-savings-account.svg",
                redirectUrl :  `${config.API.HOME_URL}bank-accounts`
            }
            break;
        }
        default: {
            fieldValues = {
                tabLabel: "Label Not Found",
                tabImgUrl: "https://cdn.policybazaar.ae/pbuae/images/images-not-found.svg",
                redirectUrl : [config.API.HOME_URL]
            }
        }
    }

    return fieldValues;
}

const getRelatedWidgetContent = async (productId, pageTypeId, component) => {
    // console.log("PRODUCTID: ", productId, typeof productId, pageTypeId);
    try {
        let { fieldValues , type : componentType = "RELATED_WIDGET" } = component;
        let type = (fieldValues && fieldValues.widgetType) ? fieldValues.widgetType.value : 0;
        let pageId = (fieldValues && fieldValues.pageTypeId) ? fieldValues.pageTypeId.value : pageTypeId;
        let content = null;
        

        switch (parseInt(productId)) {
            case 1: {   // Car Insurance
                content = await CacheService.getComponentConfig(productId, pageId , componentType, undefined  );

                if (type == 1) {        // Type decide the design of widget.
                    content = {
                        ...content,
                        widgetClass: "car-brand-widgets-container", // root level class
                        bottomLinkText: "View details",            // text of bottom link
                        isViewButton: true,                       // flag for Button
                    }
                } else if (type == 2) {
                    content = {
                        ...content,
                        widgetClass: "car-addons-container",     // root level class
                        bottomLinkText: "",                     // text of bottom link
                        isViewButton: false,                   // flag for Button
                    }
                } else {
                    content = {
                        widgetClass: "",
                        bottomLinkText: "",
                        isViewButton: true,
                        ...content,
                    }
                }
                break;
            }
            case 2: case 3: case 12: { // Travel Insurance , Health Insurance , Bank Accounts
                content = await CacheService.getComponentConfig(productId, pageId ,componentType,undefined);
                break;
            }
            case 7: { // Credit Cards
                const bankList = [
                    {
                        "id": 34,
                        "name": "Citibank",
                        "img": "https://cdn.policybazaar.ae/pbuae/images/ccoffers/cashback-img1.png",
                        "cardBg": "bg-card-green"
                    },
                    {
                        "id": 31,
                        "name": "Standard Chartered Bank",
                        "img": "https://cdn.policybazaar.ae/pbuae/images/ccoffers/cashback-img2.png",
                        "cardBg": "bg-card-blue"
                    },
                    {
                        "id": 32,
                        "name": "HSBC",
                        "img": "https://cdn.policybazaar.ae/pbuae/images/ccoffers/cashback-img3.png",
                        "cardBg": "bg-card-pink"
                    },
                    {
                        "id": 26,
                        "name": "Emirates NBD",
                        "img": "https://cdn.policybazaar.ae/pbuae/images/ccoffers/cashback-img4.png",
                        "cardBg": "bg-card-green"
                    },
                    {
                        "id": 29,
                        "name": "RAKBANK",
                        "img": "https://cdn.policybazaar.ae/pbuae/images/ccoffers/cashback-img5.png",
                        "cardBg": "bg-card-lgt-pink"
                    },
                    // {
                    //     "id": 30,
                    //     "name": "Mashreq Bank",
                    //     "img": "https://cdn.policybazaar.ae/pbuae/images/ccoffers/cashback-img6.png",
                    //     "cardBg": "bg-card-yellow"
                    // },
                    {
                        "id": 25,
                        "name": "First Abu Dhabi Bank",
                        "img": "https://cdn.policybazaar.ae/pbuae/images/ccoffers/cashback-img7.png",
                        "cardBg": "bg-card-grey"
                    },
                    {
                        "id": 28,
                        "name": "Commercial Bank of Dubai",
                        "img": "https://cdn.policybazaar.ae/pbuae/images/ccoffers/cashback-img8.png",
                        "cardBg": "bg-card-cream"
                    }
                ]
                const offersList = [
                    {
                        "id": 1,
                        "name": "Cashback",
                        "img": "https://cdn.policybazaar.ae/pbuae/images/ccoffers/hsbc-icon1.png",
                        "cardBg": ""
                    },
                    {
                        "id": 4,
                        "name": "Welcome Bonus",
                        "img": "https://cdn.policybazaar.ae/pbuae/images/ccoffers/hsbc-icon2.png",
                        "cardBg": ""
                    },
                    {
                        "id": 1,
                        "name": "Free for Life",
                        "img": "https://cdn.policybazaar.ae/pbuae/images/ccoffers/hsbc-icon3.png",
                        "cardBg": ""
                    },
                    {
                        "id": 2,
                        "name": "Airmiles",
                        "img": "https://cdn.policybazaar.ae/pbuae/images/ccoffers/hsbc-icon4.png",
                        "cardBg": ""
                    },
                    {
                        "id": 5,
                        "name": "Airport Lounge Access",
                        "img": "https://cdn.policybazaar.ae/pbuae/images/ccoffers/hsbc-icon6.png",
                        "cardBg": ""
                    },
                    {
                        "id": 6,
                        "name": "Movie Discounts",
                        "img": "https://cdn.policybazaar.ae/pbuae/images/ccoffers/hsbc-icon5.png",
                        "cardBg": ""
                    },
                    {
                        "id": 7,
                        "name": "Dining Discounts",
                        "img": "https://cdn.policybazaar.ae/pbuae/images/ccoffers/hsbc-icon7.png",
                        "cardBg": ""
                    },
                    {
                        "id": 11,
                        "name": "Hotel Discounts",
                        "img": "https://cdn.policybazaar.ae/pbuae/images/ccoffers/hsbc-icon8.png",
                        "cardBg": ""
                    }
                ]
                const widgetType = component.fieldValues && component.fieldValues.widgetType ? component.fieldValues.widgetType.value : 'bankCards';
                switch (parseInt(pageTypeId)) {

                    case 30: {
                        let arr = [];
                        content = {
                            title: "You Might Be Interested In",
                            itemsToShow: 3,
                            showBottomDots: false,
                            showBottomButton: true,
                            infiniteScroll: true,
                            autoCorousel: false,  // true to start corousel automatically
                            data: [],
                            widgetClass: "",      // root level class
                            bottomLinkText: "Know more >",      // text of bottom link
                            bottomLinkClass: ""       // text of bottom link

                        }
                        let selectedBank = {
                            "id": 32,
                            "name": "HSBC"
                        };
                        let selectedOffer = {
                            "id": 1,
                            "name": "Cashback"
                        };

                        if (widgetType === 'bankCards') {
                            content.widgetClass = 'cashback-slide-container';
                            content.title = 'Cashback Offers from other Popular Banks';
                            content.bottomLinkClass = '';
                        } else if (widgetType === 'offerCards') {
                            content.widgetClass = 'widgets-Card-Offer-container';
                            content.title = 'Other Offers from HSBC';
                            content.bottomLinkClass = 'lft-btm';
                            content.bottomLinkText = 'View offers >'
                        }

                        if (component.quoteFields && component.quoteFields.fieldValues) {

                            selectedBank = component.quoteFields.fieldValues.bankIds && component.quoteFields.fieldValues.bankIds.length ? component.quoteFields.fieldValues.bankIds[0] : selectedBank;
                            selectedOffer = component.quoteFields.fieldValues.rewardTypeIds && component.quoteFields.fieldValues.rewardTypeIds.length ? component.quoteFields.fieldValues.rewardTypeIds[0] : component.quoteFields.fieldValues.featureIds && component.quoteFields.fieldValues.featureIds.length ? component.quoteFields.fieldValues.featureIds[0] : selectedOffer;
                            let bankName = component.quoteFields && component.quoteFields.fieldValues && component.quoteFields.fieldValues.bankIds && component.quoteFields.fieldValues.bankIds.length ? component.quoteFields.fieldValues.bankIds[0].name : 'HSBC';
                            let offerName = component.quoteFields && component.quoteFields.fieldValues && component.quoteFields.fieldValues.rewardTypeIds && component.quoteFields.fieldValues.rewardTypeIds.length ? component.quoteFields.fieldValues.rewardTypeIds[0].name : component.quoteFields.fieldValues.featureIds && component.quoteFields.fieldValues.featureIds.length ? component.quoteFields.fieldValues.featureIds[0].name : 'Cashback';
                            if (widgetType === 'bankCards') {
                                arr = bankList;
                                content.title = `Top Bank's ${offerName} Credit Card Offers`;
                            } else if (widgetType === 'offerCards') {
                                arr = offersList;
                                content.title = `Other Offers on ${bankName} Credit Card`;
                            }
                            arr = arr.filter(item => {
                                if (widgetType === 'bankCards') {
                                    return item.name !== selectedBank.name && item.id !== selectedBank.id;
                                } else {
                                    return item.name !== selectedOffer.name && item.id !== selectedOffer.id;
                                }
                            })
                            const data = arr.map(item => {
                                if (widgetType === 'bankCards') {
                                    bankName = item.name;
                                } else if (widgetType === 'offerCards') {
                                    offerName = item.name;
                                }

                                const obj = {
                                    img: item.img,
                                    title: bankName,
                                    row2: widgetType === 'bankCards' ? `${offerName} Offer` : offerName,
                                    classes: item.classes,
                                    href: `https://www.policybazaar.ae/credit-cards/${bankName.toLowerCase().replace(/ /g, '-')}-credit-card-${offerName.toLowerCase().replace(/[^\w\s]/gi, '').replace(/ /g, '-').replace(/--/g, '-')}-offers/`,
                                    offerStripeText: widgetType === 'bankCards' ? "Special Offer" : '',
                                    cardBg: item.cardBg
                                }

                                // obj.title = obj.title + obj.row2

                                return obj
                            })

                            content.data = data;
                        }
                        break;
                    }
                    default: { // BU
                        content = await CacheService.getComponentConfig(productId, pageId , componentType,undefined );
                        break;
                    }
                }
                break;
            }
            case 8: { // Personal Loans
                content = {
                    title: "You Might Be Interested In",
                    itemsToShow: 3,
                    showBottomDots: false,
                    showBottomButton: true,
                    infiniteScroll: true,
                    autoCorousel: false,
                    data: [],
                }
                const getWidgetClass = index => {
                    const classes = ['mtr-ins','thrd-ins','comp-car-ins','car-ins-cal']
                    return classes[index % classes.length]
                }
                const pagesData = await CacheService.getPageDataFromCache({productId, pageTypeId : pageId});
                const data = pagesData.data.map((page,index) => { 
                    return {
                        img: page.pageImageUrl,
                        title: page.pageName,
                        href: `${config.BASE_PATH}/${page.refUrl}`,
                        cardBg: getWidgetClass(index)
                    }
                })
                content.data = data
                break;
            }
            case 17: {
                switch (Number(pageTypeId)) {
                    case 3: { // Provider
                        // Get Page Data
                        const pagesData = await CacheService.getPageDataFromCache({ productId, pageTypeId });
                        // Format Data
                        const data = pagesData.data.map(page => {
                            return {
                                img: page.pageImageUrl,
                                title: page.journeyTitle,
                                href: `${config.BASE_PATH}/${page.refUrl}`,
                                cardBg: ""
                            }
                        })
                        content = await CacheService.getComponentConfig(productId, pageTypeId ,componentType,undefined);
                        content.data = data;
                    
                        
                        break;
                    }
                    default: {
                        content = await CacheService.getComponentConfig(productId, pageId , componentType,undefined);
                        break;
                    }
                }
                break;
            }
            default: {
                content = await CacheService.getComponentConfig(productId, pageId , componentType,undefined); // Default case, in case of config is added for the new product and pageType.
            }
        }
        return content;

    } catch (error) {
        console.error(`[getRelatedWidgetContent] error : {  name : ${error?.name} , message : ${error?.message}  }`)
    }
}
// https://apiqa.policybazaar.ae/health/seo/network-hospitals?insurerId=5&skip=0&city=Ajman&type=Clinics&networkName=Network - PCP C/RN3&limit=10&order=desc

const getNetworkHospitalsData = async (productId, pageTypeId) => {
    const data = {
        title: "Top Network Hospital List",
        content: "",
        bottomText: "*Network lists are subject to change as per the discretion of the Insurer.",
        listingTitle: `<###> <InsurerName> Health Insurance Network Hospitals List in <City>`,
        skip: 0,
        limit: 10,
        form: {
            fields: [
                //     {
                //     type: 'input',
                //     label: "Hospitals",
                //     id: "providerName",
                //     "attributes": {
                //         // "params": {
                //         //     "maxLength": ,
                //         //     "minLength":  
                //         // },
                //         "type": "text",
                //         "required": true,
                //         "readonly": true,
                //         "placeholder": "Your Name",
                //         // "width": "59%"
                //     },
                // },
                {
                    type: 'dropdown',
                    label: "Select Insurer",
                    id: "insurerId",
                    errorMessage : '',
                    isSearchable: true, // user can search item from options list and also remove selected value
                    fetchOptions: {
                        "url": `${config.API.HEALTH_BASE_URL}allInsurers?hasNetworkPage=1`,
                        "params": null,
                        "idKey": "id",
                        "valueKey": "name",
                        "async": true
                    },
                    options:  await CacheService.getInsurerListInHospitalNetwork(),
                    fetched : true,
                },
                // {
                //     type: 'dropdown',
                //     label: "Type",
                //     id: "type",
                //     fetchOptions: {
                //         "url": `${config.API.HEALTH_BASE_URL}seo/network-type`,
                //         "params": null,
                //         "idKey": "id",
                //         "valueKey": "name",
                //         "async": true
                //     },
                //     options: []
                // }, 
                {
                    type: 'dropdown',
                    label: "Select City",
                    id: "city",
                    errorMessage : '',
                    isSearchable: true, // user can search item from options list and also remove selected value
                    fetchOptions: {
                        "url": `${config.API.BASE_URL}health_cities`,
                        "params": null,
                        "idKey": "name",
                        "valueKey": "name",
                        "async": true
                    },
                    fetched :true,
                    options: [
                        {
                          "id": 1,
                          "name": "Dubai",
                          "img": null
                        },
                        {
                          "id": 2,
                          "name": "Sharjah",
                          "img": null
                        },
                        {
                          "id": 3,
                          "name": "Abu Dhabi",
                          "img": null
                        },
                        {
                          "id": 4,
                          "name": "Ras Al Khaimah",
                          "img": null
                        },
                        {
                          "id": 5,
                          "name": "Al Ain",
                          "img": null
                        },
                        {
                          "id": 6,
                          "name": "Ajman",
                          "img": null
                        },
                        {
                          "id": 7,
                          "name": "Fujairah",
                          "img": null
                        },
                        {
                          "id": 8,
                          "name": "Umm Al Quwain",
                          "img": null
                        }
                      ]
                }],
            filters: [{
                type: 'input',
                label: "Search",
                id: "providerName",
                "attributes": {
                    // "params": {
                    //     "maxLength": ,
                    //     "minLength":  
                    // },
                    "type": "text",
                    "required": true,
                    "readonly": true,
                    "placeholder": "Search...",
                    // "width": "59%"
                },
            }, {
                type: 'dropdown',
                label: "Plan Name",
                id: "planId",
                isSearchable: true, // user can search item from options list and also remove selected value
                fetchOptions: {
                    "url": `${config.API.HEALTH_BASE_URL}insurer-plan/:insurerId`,
                    "params": ["insurerId"],
                    "idKey": "id",
                    "valueKey": "name",
                    "async": true
                },
                options: []
            }, {
                type: 'dropdown',
                label: "Type",
                id: "type",
                isSearchable: true, // user can search item from options list and also remove selected value
                fetchOptions: {
                    "url": `${config.API.HEALTH_BASE_URL}seo/network-type`,
                    "params": null,
                    "idKey": "id",
                    "valueKey": "name",
                    "async": true
                },
                options: []
            }]
        }
    }
    return data;
}

const getCalculatorData = (productId, pageTypeId, calculatorType = "") => {
    let data = null;
    switch(calculatorType) {
        case "calorie": { // Personal Loans
            data = {
                "title": "Daily Calorie Intake Calculator",
                "description": "",
                fields: [{
                        type: 'radio',
                        label: "Gender",
                        id: "gender",
                        required: true,
                        fetchOptions: {                       
                            "idKey": "value",
                            "valueKey": "label"
                        },
                        validations: null,
                        options: [
                            { label: "Male", value: 'male' },
                            { label: "Female", value: 'female' }
                        ],
                        value: { label: "Male", value: 'male' }
                    }, {
                    type: 'number',
                    label: "Age",
                    id: "age",
                    disclaimer: "between 15 yrs to 120 yrs",
                    unitLabel: 'YEARS',
                    validations: [
                        {
                            "type": "required",
                            "errorMessage": "Age is required"
                        },
                        {
                            "type": "regex",
                            "pattern": "^[0-9]+$",
                            "errorMessage": "Age is invalid"
                        },
                        {
                            "type": "range",
                            "min": 15,
                            "max": 120,
                            "errorMessage": "Age should be between 2 to 120"
                        }
                    ],
                    // placeHolder: 'Select Make',
                    fetchOptions: null,
                    value: 34
                }, {
                    type: 'number',
                    label: "Height",
                    id: "height",
                    // disclaimer: "Reducing Rate (1% - 50%)",
                    unitLabel: 'CM',
                    validations: [
                        {
                            "type": "required",
                            "errorMessage": "Height is required"
                        },
                        {
                            "type": "regex",
                            "pattern": "^[0-9]+$",
                            "errorMessage": "Height is invalid"
                        }
                    ],
                    required: true,
                    // placeHolder: 'Select Make',
                    fetchOptions: null,
                    value: 173
                }, {
                    type: 'number',
                    label: "Weight",
                    id: "weight",
                    unitLabel: 'KG',
                    // disclaimer: "(Minimum 1 and Maximum 240 months)",
                    validations: [
                        {
                            "type": "required",
                            "errorMessage": "Weight is required"
                        },
                        {
                            "type": "regex",
                            "pattern": "^[0-9]+$",
                            "errorMessage": "Weight is invalid"
                        }
                    ],
                    fetchOptions: null,
                    value: 74
                    // defaultValue: '120/$type'
                }, {
                    type: 'dropdown',
                    label: "Activity Level",
                    id: "activity",
                    required: true,
                    // placeHolder: '',
                    fetchOptions: {                       
                        "idKey": "value",
                        "valueKey": "label",
                    },
                    validations: null,
                    options: [
                        { label: "Sedentary: little or no exercise", value: 1.2 },
                        { label: "Light: exercise 1-3 times/week", value: 1.375 },
                        { label: "Moderate: exercise 4-5 times/week", value: 1.55 },
                        { label: "Active: daily exercise or intense exercise 3-4 times/week", value: 1.725 },
                        { label: "Very Active: intense exercise 6-7 times/week", value: 1.9 }
                    ],
                    value: { label: "Moderate: exercise 4-5 times/week", value: 1.55 }

                }],
                dailyCalories: '2051'
            }
            break;
        }
        case "bmi": { // Personal Loans
            data = {
                "title": "Calculate your Body Mass Index",
                "description": "",
                fields: [{
                    type: 'number',
                    label: "Age",
                    id: "age",
                    disclaimer: "between 2 yrs to 120 yrs",
                    unitLabel: 'YEARS',
                    validations: [
                        {
                            "type": "required",
                            "errorMessage": "Age is required"
                        },
                        {
                            "type": "regex",
                            "pattern": "^[0-9]+$",
                            "errorMessage": "Age is invalid"
                        },
                        {
                            "type": "range",
                            "min": 2,
                            "max": 120,
                            "errorMessage": "Age should be between 2 to 120"
                        }
                    ],
                    // placeHolder: 'Select Make',
                    fetchOptions: null,
                    value: 34
                }, {
                    type: 'number',
                    label: "Height",
                    id: "height",
                    // disclaimer: "Reducing Rate (1% - 50%)",
                    unitLabel: 'CM',
                    validations: [
                        {
                            "type": "required",
                            "errorMessage": "Height is required"
                        },
                        {
                            "type": "regex",
                            "pattern": "^[0-9]+$",
                            "errorMessage": "Height is invalid"
                        }
                    ],
                    required: true,
                    // placeHolder: 'Select Make',
                    fetchOptions: null,
                    value: 173
                }, {
                    type: 'number',
                    label: "Weight",
                    id: "weight",
                    unitLabel: 'KG',
                    // disclaimer: "(Minimum 1 and Maximum 240 months)",
                    validations: [
                        {
                            "type": "required",
                            "errorMessage": "Weight is required"
                        },
                        {
                            "type": "regex",
                            "pattern": "^[0-9]+$",
                            "errorMessage": "Weight is invalid"
                        }
                    ],
                    fetchOptions: null,
                    value: 74
                    // defaultValue: '120/$type'
                }],
                bmi: '26.06'
            }
            break;
        }
        case 'sip' : {
            data = {
                sip : {
                    "title": "SIP Calculator",
                    "description": "",
                    fields: [{
                        type: 'number',
                        label: "Monthly Investment",
                        id: "investment",
                        disclaimer: "(From AED 500 to AED 100,000)",
                        unitLabel: 'AED',
                        validations: [
                            {
                                "type": "required",
                                "errorMessage": "Monthly Investment is required"
                            },
                            {
                                "type": "regex",
                                "pattern": "^[0-9]+$",
                                "errorMessage": "Monthly Investment is invalid"
                            },
                            {
                                "type": "range",
                                "min": 500,
                                "max": 100000,
                                "errorMessage": "Monthly Investment should be between 500 to 100000"
                            }
                        ],
                        isCommasSeperatedNumber : true,
                        dependentFields: [],
                        // placeHolder: 'Select Make',
                        fetchOptions: null,
                        value: 500
                    }, {
                        type: 'number',
                        label: "Expected ROI(p.a)",
                        id: "expectedROI",
                        disclaimer: "Reducing Rate (1% - 30%)",
                        unitLabel: '%',
                        validations: [
                            {
                                "type": "required",
                                "errorMessage": "Interest Rate is required"
                            },
                            {
                                "type": "regex",
                                "pattern": "^[0-9]+$",
                                "errorMessage": "Interest Rate is invalid"
                            },
                            {
                                "type": "range",
                                "min": 1,
                                "max": 30,
                                "errorMessage": "Interest Rate should be between 1 to 30"
                            }
                        ],
                        required: true,
                        // placeHolder: 'Select Make',
                        fetchOptions: null,
                        value: 12
                    }, {
                        type: 'number',
                        label: "Time period",
                        id: "timePeriod",
                        disclaimer: "(From 1 to 40 Years)",
                        unitLabel :'Years',
                        validations: [
                            {
                                "type": "required",
                                "errorMessage": "Time period is required"
                            },
                            {
                                "type": "regex",
                                "pattern": "^[0-9]+$",
                                "errorMessage": "Time period is invalid"
                            },
                            {
                                "type": "range",    // range in year format
                                "min": 1,    
                                "max": 40,
                                "errorMessage": "Time period should be between 1 to 40"
                            }
                        ],
                        // placeHolder: 'Select Make',
                        fetchOptions: null,
                        value: 10
                    }]
                },
                lumpsum :{
                    "title": "Lumpsum Calculator",
                    "description": "",
                    fields: [{
                        type: 'number',
                        label: "Total Investment",
                        id: "investment",
                        disclaimer: "(From AED 500 to AED 1,000,000)",
                        unitLabel: 'AED',
                        validations: [
                            {
                                "type": "required",
                                "errorMessage": "Investment is required"
                            },
                            {
                                "type": "regex",
                                "pattern": "^[0-9]+$",
                                "errorMessage": "Investment is invalid"
                            },
                            {
                                "type": "range",
                                "min": 500,
                                "max": 1000000,
                                "errorMessage": "Investment should be between 500 to 1000000"
                            }
                        ],
                        isCommasSeperatedNumber : true,
                        dependentFields: [],
                        // placeHolder: 'Select Make',
                        fetchOptions: null,
                        value: 5000
                    }, {
                        type: 'number',
                        label: "Expected ROI(p.a)",
                        id: "expectedROI",
                        disclaimer: "Reducing Rate (1% - 30%)",
                        unitLabel: '%',
                        validations: [
                            {
                                "type": "required",
                                "errorMessage": "Interest Rate is required"
                            },
                            {
                                "type": "regex",
                                "pattern": "^[0-9]+$",
                                "errorMessage": "Interest Rate is invalid"
                            },
                            {
                                "type": "range",
                                "min": 1,
                                "max": 30,
                                "errorMessage": "Interest Rate should be between 1 to 30"
                            }
                        ],
                        required: true,
                        // placeHolder: 'Select Make',
                        fetchOptions: null,
                        value: 12
                    }, {
                        type: 'number',
                        label: "Time period",
                        id: "timePeriod",
                        disclaimer: "(From 1 to 40 Years)",
                        unitLabel :'Years',
                        validations: [
                            {
                                "type": "required",
                                "errorMessage": "Time period is required"
                            },
                            {
                                "type": "regex",
                                "pattern": "^[0-9]+$",
                                "errorMessage": "Time period is invalid"
                            },
                            {
                                "type": "range",    // range in year format
                                "min": 1,    
                                "max": 40,
                                "errorMessage": "Time period should be between 1 to 40"
                            }
                        ],
                        // placeHolder: 'Select Make',
                        fetchOptions: null,
                        value: 10
                    }]
                },

            }
            break;
        }
        case 'growth': {
            data = {
                title: "Investment Calculator",
                description : "",
            }
            break;
        }
        case "term": {
            data = {
                "title": "Term Life Insurance Premium Calculator",
                "subTitle": 'Calculate Premium in <span>One Click</span>',
                "description": "",
                fields: [{
                    type: 'dropdown',
                    label: "Age",
                    id: "age",
                    validations: null,
                    fetchOptions: {
                        "url": `${config.API.TERM_BASE_URL}seo/filtersAges`,
                        "params": null,
                        "idKey": "id",
                        "valueKey": "name",
                        "async": true
                    },
                    options: [{ id: 30, name: "30 years" }],
                    value: { id: 30, name: "30 years" }
                }, {
                    type: 'dropdown',
                    label: "Tenure",
                    id: "term",
                    validations: null,
                    fetchOptions: {
                        "url": `${config.API.TERM_BASE_URL}seo/filtersTerms`,
                        "params": null,
                        "idKey": "id",
                        "valueKey": "name",
                        "async": true
                    },
                    options: [{ id: 10, name: "10 years" }],
                    value: { id: 10, name: "10 years" }
                }, {
                    type: 'dropdown',
                    label: "Cover",
                    id: "cover",
                    validations: null,
                    fetchOptions: {
                        "url": `${config.API.TERM_BASE_URL}seo/filtersCovers`,
                        "params": null,
                        "idKey": "id",
                        "valueKey": "name",
                        "async": true
                    },
                    options: [{ id: 1000000, name: "1000000 AED" }],
                    value: { id: 1000000, name: "1000000 AED" }
                }],
                premium: {
                    unit: "AED", 
                    amount: "50",
                    paymentFrequency: "Monthly" 
                },
                action : {
                    url:`${config.API.TERM_BASE_URL}seo/quotes`,
                    method:"",
                    onStateChangeFlag: true,
                    className :""
                }
            }
            break;
        }
        case "pregnancy": {
            data = {
                "title": "Pregnancy Due Date <span>Calculator</span>",
                "subTitle": '',
                "description": "",
                fields: [{
                    type: 'text',
                    label: "Calculation Method",
                    id: "calcMethod",
                    validations: null,
                    disabled: true,
                    value: "Last Period"
                },
                {
                    type: 'text',
                    label: "Cycle Length",
                    id: "cycleLength",
                    validations: null,
                    disabled: true,
                    value: "280 days"
                },
                {
                    type: 'datepicker',
                    label: "The first day of your last period",
                    id: "lastPeriodDate",
                    validations: null,
                    fetchOptions: {
                        "idKey": "id",
                        "valueKey": "name",
                    },
                }],
            }
            break;
        }
        default: {
            switch (parseInt(productId)) {
                case 1: {
                    data = {
                        title: "Get your car insured anytime, anywhere",
                        subTitle: '<span>Calculate</span> your Car Insurance Premium',
                        img: "https://cdn.policybazaar.ae/seo/images/calc-banner.svg",
                        fields: [{
                            type: 'dropdown',
                            label: "Make",
                            id: "make",
                            journeyId: "makeId",
                            fetchOptions: {
                                "url": `${config.API.BASE_URL}carmakes`,
                                "params": null,
                                "idKey": "id",
                                "valueKey": "name",
                                "async": true
                            },
                            options: [{ id: 7, name: "Nissan" }],
                            value: { id: 7, name: "Nissan" }
                        }, {
                            type: 'dropdown',
                            label: "Year",
                            id: "modelYear",
                            journeyId: "modelYear",
                            fetchOptions: {
                                "url": `${config.API.BASE_URL}model_years`,
                                "params": null,
                                "idKey": "id",
                                "valueKey": "name",
                                "async": true
                            },
                            options: [{ id: 2019, name: "2019" }],
                            value: { id: 2019, name: "2019" }
                        }, {
                            type: 'dropdown',
                            label: "Model",
                            id: "model",
                            journeyId: "modelId",
                            fetchOptions: {
                                "url": `${config.API.BASE_URL}carmodels/:modelYear/:make`,
                                "params": [
                                    "make",
                                    "modelYear"
                                ],
                                "idKey": "id",
                                "valueKey": "name",
                                "async": true
                            },
                            options: [{ id: 80, name: "Maxima" }],
                            value: { id: 80, name: "Maxima" }
                        }, {
                            type: 'dropdown',
                            label: "Variant",
                            id: "variant",
                            journeyId: "variantId",
                            fetchOptions: {
                                "url": `${config.API.BASE_URL}carvariants/:modelYear/:make/:model`,
                                "params": [
                                    "make",
                                    "model",
                                    "modelYear"
                                ],
                                "idKey": "id",
                                "valueKey": "name",
                                "async": true
                            },
                            options: [{ id: 267, name: "SR 3.5L" }],
                            value: { id: 267, name: "SR 3.5L" }
                        }],
                        premium: 630,
                        action : {
                            url:`${config.API.CAR_URL}calculate_min_premium`,
                            method:"",
                            onStateChangeFlag: true,
                            className :""
                        }
                    }
                    break;
                }
                case 3: {
                    data = {
                        title: "Calculate Your Premium in",
                        subTitle: 'Just <span> One Click </span>',
                        img: "https://cdn.policybazaar.ae/pbuae/images/health-calculator-banner.png",
                        fields: [{
                            type: 'dropdown',
                            label: "Who would you like to insure",
                            id: "profiles",
                            journeyId: "profiles",
                            fetchOptions: {
                                "url": `${config.API.HEALTH_BASE_URL}seo/profile`,
                                "params": null,
                                "idKey": "id",
                                "valueKey": "name",
                                "async": true
                            },
                            options: [{ id: 1, name: "Self" }],
                            value: { id: 1, name: "Self" }
                        }, {
                            type: 'dropdown',
                            label: "Sponsor Age",
                            id: "age",
                            journeyId: "insuredAge",
                            fetchOptions: {
                                "url": `${config.API.HEALTH_BASE_URL}seo/age/profile`,
                                "params": null,
                                "idKey": "id",
                                "valueKey": "name",
                                "async": true
                            },
                            options: [{ id: 32, name: "32 Years" }],
                            value: { id: 32, name: "32 Years" }
                        }, {
                            type: 'dropdown',
                            label: "Cover",
                            id: "cover",
                            journeyId: "coverId",
                            fetchOptions: {
                                "url": `${config.API.HEALTH_BASE_URL}seo/sum-insured`,
                                "params": null,
                                "idKey": "id",
                                "valueKey": "name",
                                "async": true
                            },
                            fetched : true,
                            options: [{ id: 150000, name: "AED 150,000" } ,{id: 250000,name:"AED 250,000"}, { id: 500000, name: "AED 500,000" },{ id: 1000000, name: "AED 1,000,000" },{ id: 3000000, name: "AED 3,000,000" },{ id: 5000000, name: "AED 5,000,000" }],
                            value: { id: 500000, name: "AED 500,000" }
                        }, {
                            type: 'dropdown',
                            label: "City",
                            id: "city",
                            journeyId: "cityId",
                            fetchOptions: {
                                "url": `${config.API.HEALTH_BASE_URL}seo/city`,
                                "params": null,
                                "idKey": "id",
                                "valueKey": "name",
                                "async": true
                            },
                            options: [{ id: 1, name: "Dubai" }],
                            value: { id: 1, name: "Dubai" }
                        }],
                        action : {
                            url:`${config.API.HEALTH_BASE_URL}seo/quotes`,
                            method:"",
                            onStateChangeFlag: false,
                            className :"health-seo-container",
                            buttonText : "Calculate"
                        }
                    }
                    break;
                }
        
                case 8: { // Personal Loans
                    // data = {
                    //     "title": "Personal Loan EMI Calculator",
                    //     "description": "",
                    //     fields: [{
                    //         type: 'number',
                    //         label: "Loan Amount",
                    //         id: "loanAmount",
                    //         disclaimer: "(From AED 10,000 to AED 10,000,000)",
                    //         unitLabel: 'AED',
                    //         validations: [
                    //             {
                    //                 "type": "required",
                    //                 "errorMessage": "Loan Amount is required"
                    //             },
                    //             {
                    //                 "type": "regex",
                    //                 "pattern": "^[0-9]+$",
                    //                 "errorMessage": "Loan Amount is invalid"
                    //             },
                    //             {
                    //                 "type": "range",
                    //                 "min": 10000,
                    //                 "max": 10000000,
                    //                 "errorMessage": "Loan Amount should be between 10000 to 10000000"
                    //             }
                    //         ],
                    //         // placeHolder: 'Select Make',
                    //         fetchOptions: null,
                    //         value: 150000
                    //     }, {
                    //         type: 'number',
                    //         label: "Interest Rate",
                    //         id: "interestRate",
                    //         disclaimer: "Reducing Rate (1% - 50%)",
                    //         unitLabel: '%',
                    //         validations: [
                    //             {
                    //                 "type": "required",
                    //                 "errorMessage": "Interest Rate is required"
                    //             },
                    //             {
                    //                 "type": "regex",
                    //                 "pattern": "^[0-9]+$",
                    //                 "errorMessage": "Interest Rate is invalid"
                    //             },
                    //             {
                    //                 "type": "range",
                    //                 "min": 1,
                    //                 "max": 50,
                    //                 "errorMessage": "Interest Rate should be between 1 to 50"
                    //             }
                    //         ],
                    //         required: true,
                    //         // placeHolder: 'Select Make',
                    //         fetchOptions: null,
                    //         value: 4
                    //     }, {
                    //         type: 'number',
                    //         label: "Loan Tenure",
                    //         id: "loanTenure",
                    //         disclaimer: "(Minimum 1 and Maximum 240 months)",
                    //         validations: [
                    //             {
                    //                 "type": "required",
                    //                 "errorMessage": "Loan Tenure is required"
                    //             },
                    //             {
                    //                 "type": "regex",
                    //                 "pattern": "^[0-9]+$",
                    //                 "errorMessage": "Loan Tenure is invalid"
                    //             },
                    //             {
                    //                 "type": "range",
                    //                 "min": 1,
                    //                 "max": 240,
                    //                 "errorMessage": "Loan Tenure should be between 1 to 240"
                    //             }
                    //         ],
                    //         dependsOn: ['type'],
                    //         // placeHolder: 'Select Make',
                    //         fetchOptions: null,
                    //         value: 120,
                    //         defaultValue: '120/$type'
                    //     }, {
                    //         type: 'radio',
                    //         label: "",
                    //         id: "type",
                    //         required: true,
                    //         // placeHolder: 'Select Make',
                    //         fetchOptions: null,
                    //         dependentFields: ['loanTenure'],
                    //         validations: null,
                    //         options: [
                    //             { label: "Month", value: 1 },
                    //             { label: "Year", value: 12 }
                    //         ],
                    //         value: { label: "Month", value: 1 }
                    //     }],
                    //     action: {
                    //         method: 'post',
                    //         url: `${config.API.CAR_URL}seo/quotes`,
                    //     }
                    // }
                    data = {
                        "title": "Personal Loan EMI Calculator",
                        "description": "",
                        "btnText": "Apply for Personal Loan",
                        fields: [
                            {
                            type: 'inputWithRange',
                            label: "Loan Amount",
                            id: "loanAmount",
                            attributes : {
                                min : 10000,
                                max : 10000000,
                                step : 10000,
                                unit : 'AED',
                                maxLength: 15,
                                type: "text"
                            },
                            // disclaimer: "(From AED 10,000 to AED 10,000,000)",
                            // unitLabel: 'AED',
                            validations: [
                                {
                                    "type": "required",
                                    "errorMessage": "Loan Amount is required"
                                },
                                {
                                    "type": "regex",
                                    "pattern": "^[0-9]+$",
                                    "errorMessage": "Loan Amount is invalid"
                                },
                                {
                                    "type": "range",
                                    "min": 10000,
                                    "max": 10000000,
                                    "errorMessage": "Loan Amount should be between 10000 to 10000000"
                                }
                            ],
                            // placeHolder: 'Select Make',
                            fetchOptions: null,
                            value: 150000
                        }, {
                            type: 'inputWithRange',
                            label: "Interest Rate",
                            id: "interestRate",
                            disclaimer: "Reducing Rate (1% - 50%)",
                            // unitLabel: '%',
                            attributes: {
                                min: 1,
                                max: 50,
                                step: 0.5,
                                unit: '%',
                                maxLength: 5,
                                type : "number"
                            },
                            validations: [
                                {
                                    "type": "required",
                                    "errorMessage": "Interest Rate is required"
                                },
                                {
                                    "type": "regex",
                                    "pattern": "^[0-9]+$",
                                    "errorMessage": "Interest Rate is invalid"
                                },
                                {
                                    "type": "range",
                                    "min": 1,
                                    "max": 50,
                                    "errorMessage": "Interest Rate should be between 1 to 50"
                                }
                            ],
                            required: true,
                            // placeHolder: 'Select Make',
                            fetchOptions: null,
                            value: 4
                        }, {
                            type: 'inputWithRange',
                            label: "Loan Tenure",
                            id: "loanTenure",
                            attributes: {
                                min: 1,
                                max: 240,
                                step: 1,
                                unit: '%',
                                maxLength: 3,
                                type: "number",
                            },
                            disclaimer: "(Minimum & Maximum Months)",
                            // disclaimer: "(Minimum 1 and Maximum 240 months)",
                            validations: [
                                {
                                    "type": "required",
                                    "errorMessage": "Loan Tenure is required"
                                },
                                {
                                    "type": "regex",
                                    "pattern": "^[0-9]+$",
                                    "errorMessage": "Loan Tenure is invalid"
                                },
                                {
                                    "type": "range",
                                    "min": 1,
                                    "max": 240,
                                    "errorMessage": "Loan Tenure should be between 1 to 240"
                                }
                            ],
                            // dependsOn: ['type'],
                            // placeHolder: 'Select Make',
                            fetchOptions: null,
                            value: 120,
                            // defaultValue: '120/$type'
                        },
                        ],
                        action: {
                            method: 'post',
                            url: `${config.API.CAR_URL}seo/quotes`,
                        }
                    }
                    break;
                }
                case 11: { // Car Loan

                    // data = {
                    //     "title": "Car Loan EMI Calculator",
                    //     "description": "",
                    //     fields: [{
                    //         type: 'number',
                    //         label: "Car Price",
                    //         id: "assetPrice",
                    //         disclaimer: "(From AED 10,000 to AED 10,000,000)",
                    //         unitLabel: 'AED',
                    //         validations: [
                    //             {
                    //                 "type": "required",
                    //                 "errorMessage": "Car Price is required"
                    //             },
                    //             {
                    //                 "type": "regex",
                    //                 "pattern": "^[0-9]+$",
                    //                 "errorMessage": "Car Price is invalid"
                    //             },
                    //             {
                    //                 "type": "range",
                    //                 "min": 10000,
                    //                 "max": 10000000,
                    //                 "errorMessage": "Car Price should be between 10000 to 10000000"
                    //             }
                    //         ],
                    //         dependentFields: ['downPayment'],
                    //         // placeHolder: 'Select Make',
                    //         fetchOptions: null,
                    //         value: 150000
                    //     }, {
                    //         type: 'number',
                    //         label: "Interest Rate",
                    //         id: "interestRate",
                    //         disclaimer: "Reducing Rate (1% - 50%)",
                    //         unitLabel: '%',
                    //         validations: [
                    //             {
                    //                 "type": "required",
                    //                 "errorMessage": "Interest Rate is required"
                    //             },
                    //             {
                    //                 "type": "regex",
                    //                 "pattern": "^[0-9]+$",
                    //                 "errorMessage": "Interest Rate is invalid"
                    //             },
                    //             {
                    //                 "type": "range",
                    //                 "min": 1,
                    //                 "max": 50,
                    //                 "errorMessage": "Interest Rate should be between 1 to 50"
                    //             }
                    //         ],
                    //         required: true,
                    //         // placeHolder: 'Select Make',
                    //         fetchOptions: null,
                    //         value: 1.92
                    //     }, {
                    //         type: 'number',
                    //         label: "Loan Tenure",
                    //         id: "loanTenure",
                    //         disclaimer: "(Maximum 5 Years)",
                    //         validations: [
                    //             {
                    //                 "type": "required",
                    //                 "errorMessage": "Loan Tenure is required"
                    //             },
                    //             {
                    //                 "type": "regex",
                    //                 "pattern": "^[0-9]+$",
                    //                 "errorMessage": "Loan Tenure is invalid"
                    //             },
                    //             {
                    //                 "type": "range",
                    //                 "min": 1,
                    //                 "max": 60,
                    //                 "errorMessage": "Loan Tenure should be between 1 to 60"
                    //             }
                    //         ],
                    //         // placeHolder: 'Select Make',
                    //         fetchOptions: null,
                    //         value: 2
                    //     }, {
                    //         type: 'radio',
                    //         label: "",
                    //         id: "type",
                    //         required: true,
                    //         hideField: true,
                    //         // placeHolder: 'Select Make',
                    //         fetchOptions: null,
                    //         dependentFields: ['loanTenure'],
                    //         validations: null,
                    //         options: [
                    //             { label: "Month", value: 1 },
                    //             { label: "Year", value: 12 }

                    //         ],
                    //         value: { label: "Year", value: 12 }
                    //     },{
                    //         type: 'number',
                    //         label: "Down Payment",
                    //         id: "downPayment",
                    //         disclaimer: "(20% - 100%) of Car Price",
                    //         unitLabel: 'AED',
                    //         validations: [
                    //             {
                    //                 "type": "required",
                    //                 "errorMessage": "Down Payment is required"
                    //             },
                    //             {
                    //                 "type": "regex",
                    //                 "pattern": "^[0-9]+$",
                    //                 "errorMessage": "Down Payment is invalid"
                    //             },
                    //             {
                    //                 "type": "range",
                    //                 "min": '.2*$carPrice',
                    //                 "max": '$carPrice',
                    //                 "errorMessage": "Down Payment should be between .2*$carPrice to $carPrice",
                    //             }
                    //         ],
                    //         dependsOn: ['carPrice'],
                    //         defaultValue: '.2*$carPrice',
                    //         // placeHolder: 'Select Make',
                    //         fetchOptions: null,
                    //         value: 30000
                    //     }]
                    // }

                    data = {
                        "title": "Car Loan EMI Calculator",
                        "description": "",
                        "btnText": "Apply for Car Loan",
                        fields: [
                            {
                            type: 'inputWithRange',
                            label: "Loan Amount",
                            id: "loanAmount",
                            attributes: {
                                min: 10000,
                                max: 10000000,
                                step: 10000,
                                unit: 'AED',
                                maxLength : 15,
                                type: "text",
                            },
                            // disclaimer: "(From AED 10,000 to AED 10,000,000)",
                            // unitLabel: 'AED',
                            validations: [
                                {
                                    "type": "required",
                                    "errorMessage": "Loan Amount is required"
                                },
                                {
                                    "type": "regex",
                                    "pattern": "^[0-9]+$",
                                    "errorMessage": "Loan Amount is invalid"
                                },
                                {
                                    "type": "range",
                                    "min": 10000,
                                    "max": 10000000,
                                    "errorMessage": "Loan Amount should be between 10000 to 10000000"
                                }
                            ],
                            // dependentFields: ['downPayment'],
                            // placeHolder: 'Select Make',
                            fetchOptions: null,
                            value: 150000
                        },
                        {
                            type: 'inputWithRange',
                            label: "Interest Rate",
                            id: "interestRate",
                            disclaimer: "Reducing Rate (1% - 50%)",
                            // unitLabel: '%',
                            attributes: {
                                min: 1,
                                max: 50,
                                step: 0.5,
                                unit: '%',
                                maxLength: 4,
                                type: "number",
                            },
                            validations: [
                                {
                                    "type": "required",
                                    "errorMessage": "Interest Rate is required"
                                },
                                {
                                    "type": "regex",
                                    "pattern": "^[0-9]+$",
                                    "errorMessage": "Interest Rate is invalid"
                                },
                                {
                                    "type": "range",
                                    "min": 1,
                                    "max": 50,
                                    "errorMessage": "Interest Rate should be between 1 to 50"
                                }
                            ],
                            required: true,
                            // placeHolder: 'Select Make',
                            fetchOptions: null,
                            value: 1.92
                        },
                        {
                            type: 'inputWithRange',
                            label: "Loan Tenure",
                            id: "loanTenure",
                            attributes: {
                                min: 1,
                                max: 60,
                                step: 1,
                                unit: '',
                                maxLength: 2,
                                type: "number",
                            },
                            disclaimer: "(Minimum & Maximum Months)",
                            validations: [
                                {
                                    "type": "required",
                                    "errorMessage": "Loan Tenure is required"
                                },
                                {
                                    "type": "regex",
                                    "pattern": "^[0-9]+$",
                                    "errorMessage": "Loan Tenure is invalid"
                                },
                                {
                                    "type": "range",
                                    "min": 1,
                                    "max": 60,
                                    "errorMessage": "Loan Tenure should be between 1 to 60"
                                }
                            ],
                            // placeHolder: 'Select Make',
                            fetchOptions: null,
                            value: 2
                        },
                    ]
                    }
                    break;
                }
                case 18 : {

                    // data = {
                    //     "title": "Home Loan EMI Calculator",
                    //     "description": "",
                    //     fields: [{
                    //         type: 'number',
                    //         label: "Property Value",
                    //         id: "assetPrice",
                    //         disclaimer: "(From AED 250,000 to AED 5,000,000)",
                    //         unitLabel: 'AED',
                    //         validations: [
                    //             {
                    //                 "type": "required",
                    //                 "errorMessage": "Property Value is required"
                    //             },
                    //             {
                    //                 "type": "regex",
                    //                 "pattern": "^[0-9]+$",
                    //                 "errorMessage": "Property Value is invalid"
                    //             },
                    //             {
                    //                 "type": "range",
                    //                 "min": 250000,
                    //                 "max": 5000000,
                    //                 "errorMessage": "Property Value should be between 250,000 to 5,000,000"
                    //             }
                    //         ],
                    //         isCommasSeperatedNumber : true,
                    //         dependentFields: ['downPayment'],
                    //         // placeHolder: 'Select Make',
                    //         fetchOptions: null,
                    //         value: 150000
                    //     }, {
                    //         type: 'number',
                    //         label: "Interest Rate",
                    //         id: "interestRate",
                    //         disclaimer: "Reducing Rate (1% - 50%)",
                    //         unitLabel: '%',
                    //         validations: [
                    //             {
                    //                 "type": "required",
                    //                 "errorMessage": "Interest Rate is required"
                    //             },
                    //             {
                    //                 "type": "regex",
                    //                 "pattern": "^[0-9]+$",
                    //                 "errorMessage": "Interest Rate is invalid"
                    //             },
                    //             {
                    //                 "type": "range",
                    //                 "min": 1,
                    //                 "max": 50,
                    //                 "errorMessage": "Interest Rate should be between 1 to 50"
                    //             }
                    //         ],
                    //         required: true,
                    //         // placeHolder: 'Select Make',
                    //         fetchOptions: null,
                    //         value: 2.99
                    //     }, {
                    //         type: 'number',
                    //         label: "Loan Tenure",
                    //         id: "loanTenure",
                    //         disclaimer: "(From 5 to 25 Years)",
                    //         validations: [
                    //             {
                    //                 "type": "required",
                    //                 "errorMessage": "Loan Tenure is required"
                    //             },
                    //             {
                    //                 "type": "regex",
                    //                 "pattern": "^[0-9]+$",
                    //                 "errorMessage": "Loan Tenure is invalid"
                    //             },
                    //             {
                    //                 "type": "range",    // range in month format
                    //                 "min": 5*12,
                    //                 "max": 25*12,
                    //                 "errorMessage": "Loan Tenure should be between 5 to 25"
                    //             }
                    //         ],
                    //         // placeHolder: 'Select Make',
                    //         fetchOptions: null,
                    //         value: 5
                    //     }, {
                    //         type: 'radio',
                    //         label: "",
                    //         id: "type",
                    //         required: true,
                    //         hideField: true,
                    //         // placeHolder: 'Select Make',
                    //         fetchOptions: null,
                    //         dependentFields: ['loanTenure'],
                    //         validations: null,
                    //         options: [
                    //             { label: "Month", value: 1 },
                    //             { label: "Year", value: 12 }

                    //         ],
                    //         value: { label: "Year", value: 12 }
                    //     },{
                    //         type: 'number',
                    //         label: "Down Payment",
                    //         id: "downPayment",
                    //         disclaimer: "(15% - 80%) of Property Value",
                    //         unitLabel: 'AED',
                    //         validations: [
                    //             {
                    //                 "type": "required",
                    //                 "errorMessage": "Down Payment is required"
                    //             },
                    //             {
                    //                 "type": "regex",
                    //                 "pattern": "^[0-9]+$",
                    //                 "errorMessage": "Down Payment is invalid"
                    //             },
                    //             {
                    //                 "type": "range",
                    //                 "min": '.15*$assetPrice',
                    //                 "max": '.8*$assetPrice',
                    //                 "errorMessage": "Down Payment should be between .15*$assetPrice to .8*$assetPrice",
                    //             }
                    //         ],
                    //         dependsOn: ['assetPrice'],
                    //         isCommasSeperatedNumber : true,
                    //         defaultValue: '.2*$assetPrice',
                    //         percValueWithResToAssetPrice : "$downPayment*100/$assetPrice",
                    //         defaultPercValueWithResToAssetPrice : 20,   // value in percentage
                    //         // placeHolder: 'Select Make',
                    //         fetchOptions: null,
                    //         value: 30000
                    //     }]
                    // }

                    data = {
                        "title": "Home Loan EMI Calculator",
                        "description": "",
                        "btnText": "Apply for Home Loan",
                        fields: [
                            {
                            type: 'inputWithRange',
                            label: "Loan Amount",
                            id: "loanAmount",
                            attributes: {
                                min: 250000,
                                max: 5000000,
                                step: 10000,
                                unit: 'AED',
                                maxLength: 15,
                                type: "text",
                            },
                            // disclaimer: "(From AED 250,000 to AED 5,000,000)",
                            // unitLabel: 'AED',
                            validations: [
                                {
                                    "type": "required",
                                    "errorMessage": "Loan Amount is required"
                                },
                                {
                                    "type": "regex",
                                    "pattern": "^[0-9]+$",
                                    "errorMessage": "Loan Amount is invalid"
                                },
                                {
                                    "type": "range",
                                    "min": 250000,
                                    "max": 5000000,
                                    "errorMessage": "Loan Amount should be between 250,000 to 5,000,000"
                                }
                            ],
                            // isCommasSeperatedNumber: true,
                            // dependentFields: ['downPayment'],
                            // placeHolder: 'Select Make',
                            fetchOptions: null,
                            value: 150000
                        }, {
                            type: 'inputWithRange',
                            label: "Interest Rate",
                            id: "interestRate",
                            attributes: {
                                min: 1,
                                max: 50,
                                step: 0.5,
                                unit: '%',
                                maxLength: 5,
                                type: "number",
                            },
                            disclaimer: "Reducing Rate (1% - 50%)",
                            // unitLabel: '%',
                            validations: [
                                {
                                    "type": "required",
                                    "errorMessage": "Interest Rate is required"
                                },
                                {
                                    "type": "regex",
                                    "pattern": "^[0-9]+$",
                                    "errorMessage": "Interest Rate is invalid"
                                },
                                {
                                    "type": "range",
                                    "min": 1,
                                    "max": 50,
                                    "errorMessage": "Interest Rate should be between 1 to 50"
                                }
                            ],
                            required: true,
                            // placeHolder: 'Select Make',
                            fetchOptions: null,
                            value: 2.99
                        }, {
                            type: 'inputWithRange',
                            label: "Loan Tenure",
                            id: "loanTenure",
                            attributes: {
                                min: 60,
                                max: 300,
                                step: 1,
                                unit: '%',
                                maxLength: 3,
                                type: "number",
                            },
                            // disclaimer: "(From 5 to 25 Years)",
                            disclaimer: "(Minimum & Maximum Months)",
                            validations: [
                                {
                                    "type": "required",
                                    "errorMessage": "Loan Tenure is required"
                                },
                                {
                                    "type": "regex",
                                    "pattern": "^[0-9]+$",
                                    "errorMessage": "Loan Tenure is invalid"
                                },
                                {
                                    "type": "range",    // range in month format
                                    "min": 60,
                                    "max": 300,
                                    "errorMessage": "Loan Tenure should be between 60 to 300"
                                }
                            ],
                            // placeHolder: 'Select Make',
                            fetchOptions: null,
                            value: 60
                        },
                    ]
                    }

                    break;
                }
                // case 5: {
                //     data = {
                //         "title": "<p class='heading'>Calculate your Term </br>Insurance Premium</p>",
                //         "content": "",
                //         "variables": [
                //             {
                //                 "id": "age",
                //                 "title": "Age",
                //                 "values": {
                //                     "min": 18,
                //                     "max": 65,
                //                     "defaultValue": 25,
                //                     "step": 1,
                //                     "type": "Number"
                //                 }
                //             },
                //             {
                //                 "id": "gender",
                //                 "title": "Gender",
                //                 "values": {
                //                     "min": 1,
                //                     "max": 2,
                //                     "defaultValue": 1,
                //                     "step": 1,
                //                     "type": "Gender"
                //                 }
                //             },
                //             {
                //                 "id": "lifeCover",
                //                 "title": "Life Cover",
                //                 "values": {
                //                     "min": 2000000,
                //                     "max": 200000000,
                //                     "defaultValue": 10000000,
                //                     "step": 500000,
                //                     "type": "Currency"
                //                 }
                //             },
                //             {
                //                 "id": "coverUpto",
                //                 "title": "Cover Upto",
                //                 "values": {
                //                     "min": 28,
                //                     "max": 100,
                //                     "defaultValue": 45,
                //                     "step": 1,
                //                     "type": "Number"
                //                 }
                //             }
                //         ]
                //     }
                // }
                default: {
        
                }
            }
        }
    }
    return data;
}

const updateDoorWayContent = async (component, productId,pageTypeId, url) => {
    // console.log(productId, "updateDoorWayContent  ", component);
    try {
        if (!component.fieldValues || !component.fieldValues.pageTypeId || !productId) {
            return component;
        }
        const doorWayPageTypeId = parseInt(component.fieldValues.pageTypeId)
        const args = {
            productId: Number(productId),
            pageTypeId: doorWayPageTypeId,
            urlPattern: component.fieldValues.urlPattern,
            sortBy: "pageRanking",  // Priorities the Page according to pageRanking.
            sortOrder: "asc",
            skip: 0,
            limit: 50,
            secondarySortBy:'url'
        }
        if (component.fieldValues && component.fieldValues.pageTag) {    // add pageTag filter in args in array type.  handled extra spaces from front and back of string and extra '/';
            let pageTag = component.fieldValues.pageTag.split('/').filter(word => word).map(word => word.trim().toLowerCase()).join(); // Ex: "WHERE /WHY /WHO// TRAVEL INSURANCE////"-----> "where,why,who,travel insurance" 
            args.pageTag = pageTag || ''
        }
        const pagesData = await CacheService.getPageDataFromCache(args);

        let filteredPageData = { ...pagesData };

        filteredPageData.data = pagesData && pagesData.data.length > 0 && pagesData.data.filter((item) => item.url !== url); // Filter the data respective to url

        filteredPageData.totalCountDiffAfterFilter = (pagesData.data && filteredPageData.data) ? (pagesData.data.length - filteredPageData.data.length) : 0; // TotalCount difference after filter.

        filteredPageData.totalCount = filteredPageData.totalCount - filteredPageData.totalCountDiffAfterFilter; // Calculating the TotalCount after filter.

        component.content = filteredPageData;
        return component;

    } catch (error) {
        console.error(`[...In UpdateDoorWayContent] error : {  name : ${error?.name} , message : ${error?.message}  }`)
        return component;
    }
}


const getArticlesComponentTab = async (productId, pageTypeId = 2 ,limit, isArabicPage, pageTag) => {

    try {

    const params = {
        productId,
        pageTypeId,
        isArabicPage
    }
    let filteredArticlesData = []
    if(pageTag?.length > 0) {
        filteredArticlesData = (await CacheService.getPageDataFromCache({...params , pageTag : pageTag}))?.data
    }
    if (limit) params.limit = limit; // articles limit
    let tabs = []
    if (pageTypeId === PAGE_TYPE_IDS.NEWS_AND_UPDATE) {
        tabs.push(
            {
                tabTitle: "Latest News & Update",
                type: "recent",
                data: (await CacheService.getPageDataFromCache(params))?.data,
                "autoCorousel": false,
                "infiniteScroll": false,
            }
        )
    } else {
        filteredArticlesData?.length > 0 && tabs.push({
            tabTitle: "Similar Articles",
            type: "similar",
            data: filteredArticlesData,
            "autoCorousel": false,
            "infiniteScroll": false,
        })
        tabs.push({
            tabTitle: "Recent Articles ",
            type: "recent",
            data: (await CacheService.getPageDataFromCache(params))?.data,
            "autoCorousel": false,
            "infiniteScroll": false,
        })
        tabs.push({
            tabTitle: "Popular Articles",
            type: "popular",
            data: (await CacheService.getPageDataFromCache({
                ...params,
                sortBy: 'pageViews',
                sortOrder: 'desc'
            }))?.data,
            "autoCorousel": false,
            "infiniteScroll": false,
        })
      
    }

    const articlesTabs = tabs.length !== 0 && tabs[0].data?.length !==0 ? {
        "type": "ARTICLE_TAB",
        "priority": 1,
        "key": 99,
        "productArticlePage": getProductJourneyArticleUrlFromProductId(productId, false),
        tabs
    } : null;

    return articlesTabs;

    }catch(error) {
        console.error("[....getArticlesComponentTab]" , error)   
        return null;
    }
}


const getBanner = (index, productId, tag) => {
    const banners = {
        1: { // car insurance
            'h2': {
                2: {
                    mwebImg: "https://cdn.policybazaar.ae/seo/images/car-insurance-aug-mobile.jpg",
                    webImg: "https://cdn.policybazaar.ae/seo/images/car-insurance-aug.jpg"
                },
                5: {
                    mwebImg: "https://cdn.policybazaar.ae/pbuae/images/car-insurance-fine-mweb.png",
                    webImg: "https://cdn.policybazaar.ae/pbuae/images/car-insurance-fine.png"
                }
            }
        },
        2: { // travel
            'h2': {
                2: {
                    mwebImg: "https://cdn.policybazaar.ae/pbuae/images/travel-insurance-sidebar-sticky-banner.webp",
                    webImg: "https://cdn.policybazaar.ae/pbuae/images/travel-insurance.png"
                },
                5: {
                    mwebImg: "https://cdn.policybazaar.ae/pbuae/images/travel-insurance-sidebar-sticky-banner.webp",
                    webImg: "https://cdn.policybazaar.ae/pbuae/images/travel-insurance.png"
                }
            }
        },
        3: { // health
            'h2': {
                2: {
                    mwebImg: "https://cdn.policybazaar.ae/seo/images/health-insurance-creative-offers.jpg",
                    webImg: "https://cdn.policybazaar.ae/seo/images/health-insurance-offer.jpg"
                },
                5: {
                    mwebImg: "https://cdn.policybazaar.ae/seo/images/health-insurance-350x300.jpg",
                    webImg: "https://cdn.policybazaar.ae/seo/images/health-insurance_offer_banner.png"
                }
            }
        },
        4: { // Investment
            'h2': {
                2: {
                    mwebImg: "https://cdn.policybazaar.ae/pbuae/images/investment-sidebar-sticky-banner.webp",
                    webImg: "https://cdn.policybazaar.ae/pbuae/images/investment-plans-in-uae.png"
                },
                5: {
                    mwebImg: "https://cdn.policybazaar.ae/pbuae/images/investment-sidebar-sticky-banner.webp",
                    webImg: "https://cdn.policybazaar.ae/pbuae/images/investment-plans-in-uae.png"
                }
            }
        },
        7: { // Credit Cards
            'h2': {
                2: {
                    mwebImg: "https://cdn.policybazaar.ae/pbuae/images/credit—card-350x350-mobile-–-2-2-(1).png",
                    webImg: "https://cdn.policybazaar.ae/pbuae/images/no-annual-fee-credit-card-740x180-desktop.png"
                },
                5: {
                    mwebImg: "https://cdn.policybazaar.ae/seo/images/trip-offer-350x300-mobile.jpg",
                    webImg: "https://cdn.policybazaar.ae/seo/images/trip-offer-740x200.jpg"
                }
            }
        },
        8: { // Personal loan
            'h2': {
                2: {
                    mwebImg: "https://cdn.policybazaar.ae/seo/images/personal-loan3-350x300.jpg",
                    webImg: "https://cdn.policybazaar.ae/seo/images/personal-loan3-740x180.jpg"
                },
                5: {
                    mwebImg: "https://cdn.policybazaar.ae/seo/images/check-your-personal-loan2-350x300.jpg",
                    webImg: "https://cdn.policybazaar.ae/seo/images/chaek-your-personal-loan2-740x180.jpg"
                }
            }
        },
        11: { // Car loan
            'h2': {
                2: {
                    mwebImg: "https://cdn.policybazaar.ae/pbuae/images/best-car-loan-350-x-300-com-2.png",
                    webImg: "https://cdn.policybazaar.ae/pbuae/images/best-car-loan-740-x-180-com-2.png"
                },
                5: {
                    mwebImg: "https://cdn.policybazaar.ae/pbuae/images/car-loan-creative-final-2-350-x-300-com.png",
                    webImg: "https://cdn.policybazaar.ae/pbuae/images/car-loan-creative-740-x-180-com.png"
                }
            }
        },
        18: { // International Mortgages Loans
            'h2': {
                2: {
                    mwebImg: "https://cdn.policybazaar.ae/pbuae/images/01-home-loan-creative-m-web-com.png",
                    webImg: "https://cdn.policybazaar.ae/pbuae/images/01-home-loan-creative-com.png"
                },
                5: {
                    mwebImg: "https://cdn.policybazaar.ae/pbuae/images/01-home-loan-creative-m-web-com.png",
                    webImg: "https://cdn.policybazaar.ae/pbuae/images/01-home-loan-creative-com.png"
                }
            }
        },
        31: { // Credit Score
            'h2': {
                2: {
                    mwebImg: "https://cdn.policybazaar.ae/seo/images/credit-score-sidebar-sticky-banner.webp",
                    webImg: "https://cdn.policybazaar.ae/seo/images/check-your-credit-score-for-free-in-uae.png"
                },
                5: {
                    mwebImg: "https://cdn.policybazaar.ae/seo/images/credit-score-sidebar-sticky-banner.webp",
                    webImg: "https://cdn.policybazaar.ae/seo/images/check-your-credit-score-for-free-in-uae.png"
                }
            }
        }
    }

    const productBannerImagesObj = banners[productId][tag][index];
    const banner = productBannerImagesObj ? `<a class='scroll-top'><picture><source media='(max-width: 799px)' srcset=${productBannerImagesObj.mwebImg || ""} /><source media='(min-width: 800px)' srcset=${productBannerImagesObj.webImg || ""} /><img alt='' src=${productBannerImagesObj.webImg || ""} /></picture></a>` : '';
    return banner || '';
}

const dateFormatHandler = (data = [], keyName = "publishAt", formatOption = { day: 'numeric', month: 'long', year: 'numeric' }) => {
    data.map((item) => {
        let date = new Date(item[keyName]);
        return item[keyName] = date.toLocaleString('default',formatOption);
    })
    return data;
}

const getReviewsComponentTab = async (productId, reviewMeta={}) => {
    try {
        const reviewsData = await CacheService.getReviewsFromCache(productId, reviewMeta);
        if(!reviewsData) {
            return null;
        }
        const reviewConfig = await CacheService.getComponentConfig(undefined,undefined,"REVIEWS_AND_RATINGS",undefined);
        reviewsData.result.data = dateFormatHandler(reviewsData.result.data);
        return { data : reviewsData.result.data , reviewConfig};    
    } catch (error) {
        console.error(`[getReviewsComponentTab] error : {  name : ${error?.name} , message : ${error?.message}  }`)
        return null;
    }
}
    

const isRequestFromMobile = (userAgent) => {
    let check = false;
    if (typeof userAgent !== 'undefined' && typeof userAgent !== 'undefined') {
        (function (a, b) { if (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(a) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0, 4))) check = true })(userAgent);
    }
    return check;
};

const getCoverageWidgetData = () => {
    return [
        {
            row1: '150K',
            row2: 'Health Insurance',
            pageUrl: '/health-insurance/filter/health-insurance+150-thousands-aed-sum-insured+in-dubai/',
            itemClass: 'cssAED'
        },
        {
            row1: '250K',
            row2: 'Health Insurance',
            pageUrl: '/health-insurance/filter/health-insurance+250-thousands-aed-sum-insured+in-dubai/',
            itemClass: 'cssAED2'
        },
        {
            row1: '500K',
            row2: 'Health Insurance',
            pageUrl: '/health-insurance/filter/health-insurance+500-thousands-aed-sum-insured+in-dubai/',
            itemClass: 'cssAED3'
        },
        {
            row1: '1Million',
            row2: 'Health Insurance',
            pageUrl: '/health-insurance/filter/health-insurance+1-millions-aed-sum-insured+in-dubai/',
            itemClass: 'cssAED2'
        },
        {
            row1: '3Million',
            row2: 'Health Insurance',
            pageUrl: '/health-insurance/filter/health-insurance+3-millions-aed-sum-insured+in-dubai/',
            itemClass: 'cssAED'
        },
        {
            row1: '5Million',
            row2: 'Health Insurance',
            pageUrl: '/health-insurance/filter/health-insurance+5-millions-aed-sum-insured+in-dubai/',
            itemClass: 'cssAED2'
        },
        {
            row1: '7.5Million',
            row2: 'Health Insurance',
            pageUrl: '/health-insurance/filter/health-insurance+7.5-millions-aed-sum-insured+in-dubai/',
            itemClass: 'cssAED'
        },
        {
            row1: '10Million',
            row2: 'Health Insurance',
            pageUrl: '/health-insurance/filter/health-insurance+10-millions-aed-sum-insured+in-dubai/',
            itemClass: 'cssAED2'
        },
        {
            row1: '15Million',
            row2: 'Health Insurance',
            pageUrl: '/health-insurance/filter/health-insurance+15-millions-aed-sum-insured+in-dubai/',
            itemClass: 'cssAED3'
        }
    ]
}

const getPodcasts = async (skip, limit) => {
    try {
        const params = {
            domainId: DEFAULT_DOMAIN_ID,
            skip: skip ?? 0,
            limit: limit ?? 4
        }
        const url = URL_CONSTANT.GET_PODCASTS(params);
        const response = await ServerInstance.get(url);
        return response && response.data;
    } catch (error) {
        console.error(`[getPodcasts] error : {  name : ${error?.name} , message : ${error?.message}  }`)
    }
}

/**
 * moved to common.service.js
 */
// const flatContent = (content = []) => {
// 	let productsList = content.flatMap((item) => item.contentType === 'dropdown' ? item.content : []);

// 	productsList = productsList.reduce((accum, currVal) => {
// 		accum.push(currVal);
// 		currVal.content.map((item, idx) => {
// 			if(item.contentType === "heading") {
// 				accum.push(item);
// 				currVal.content.splice(idx, 1);
// 				return {};
// 			} else {
// 				return item;
// 			}
// 		})
// 		// currVal.content = content;
// 		return accum;

// 	},[])
// 	return productsList;
// }


/**
 * replace unique keycode with respective to their heading (H and th tag) value
 * 
 * @param {string} str 
 * @param {Object} headings 
 * @returns {string} modified string
 */
const decodeHeading = (str = '', headings = {}) => {
    if (JSON.stringify(headings) === '{}') return str;
    const regex = new RegExp(Object.keys(headings).join('|'), 'g'); //ex : /#9522#|#4878#|#1649#|#3709#|#4954#/
    str = str.replace(regex, matched => headings[matched]);
    return str;
}


/**
 * replace Heading (Heading , th , img ,anchor  tag) with unique keycode
 * @param {string} str 
 * @param {Object} headings 
 * @returns {string} modified string
 */
const encodeHeading = (str = '', headings = {}) => {
    // /(?<=<h.>).*?(?=<\/h.>)/g
    // let regex = /<h.*?>(.*?)<\/h.*?>/g; // extract H tag.
    // let regex = /(<h.*?>(.*?)<\/h.*?>|<\bth\b.*?>(.*?)<\/th.*?>)/gs // extract H and th tag

    let regex = /(<h[1-6]\b[^>]*>(.*?)<\/h[1-6]\s*>|<table\b[^>]*>(.*?)<\/table\s*>|<th\b[^>]*>(.*?)<\/th\s*>|<img\b[^>]*>|<a\b[^>]*>.*?<\/a\s*>)/gs // extract H,table,th,img,anchor tag

    function modifyMatch(matched, override = false) {
        let randomId = override ? '#' + Math.floor(Math.random() * new Date()).toString(32) + '#' : Math.floor(Math.random() * new Date()).toString(32);
        if (headings[randomId]) { 
            if (!override) randomId = modifyMatch(matched, true); // if key exists, recursive call with override flag.
            headings[randomId] = matched;
            return randomId;
        } else headings[randomId] = matched;
        return randomId;
    }

    str = str.replace(regex, matched => modifyMatch(matched));
    return str;
}

/**
 * add anchor link to keyword.
 * @param {Object} component 
 * @param {Object []} keyWordToLink 
 * @param {boolean} isfirstTitleParagraph
 * @returns {object} modified component 
 */
const addLinkTokeyWord = (component = {}, keyWordToLink = [], isfirstTitleParagraph = false) => {

    let cloneKeyWordLink = JSON.parse(JSON.stringify(keyWordToLink)) || [];
    let subStrBeforeFirstH2 = '';
    let content = component.content || '';
    let headings = {}

    if (isfirstTitleParagraph) {
        subStrBeforeFirstH2 = content.split('</h2>', 1)?.[0] || '';
        content = content.slice(subStrBeforeFirstH2.length);
        if (content.length == 0 || content.length == component?.content.length) {
            return component;
        }
    }

    content = encodeHeading(content, headings); // usecase  : to exclude heading (H and th tag) for inter-linking

    for (let [idx, { linkUrl = '', keyWords = [], isActive = true }] of cloneKeyWordLink.entries()) {

        for (const word of keyWords) {
            const regex = new RegExp(`\\b${word}\\b`, 'im'); //  word boundary regex.
            let modifiedContent = content.replace(regex, `<a class='inter-link' id='${word + ' ' + 'link'}' href='${config.BASE_PATH}/${linkUrl}/'>${word}</a>`);
            if (modifiedContent.length > content.length && isActive) {
                keyWordToLink[idx].isActive = false;
                content = encodeHeading(modifiedContent,headings) // again encode the modified content to exclude the anchor tag for next iteration.
                break;
            }

        }
    }

    content = decodeHeading(content, headings);

    component.content = isfirstTitleParagraph ? (subStrBeforeFirstH2 + content) : content
    return component;
}

/**
 * modify the keyWordToLink array
 * 
 * @param {Object} component 
 * @param {Object []} keyWordToLink 
 */
const verifyExisitingLink = (component = {}, keyWordToLink = []) => {

    let content = component.content;
    let cloneKeyWordLink = JSON.parse(JSON.stringify(keyWordToLink));

    for (let [idx, { linkUrl = '', isActive = true }] of cloneKeyWordLink.entries()) {
        // let regex = new RegExp(`<\s*a.*href=\/*\\*\s*"https:\/\/(www)|(uaeqa)\.policybazaar\.ae\/${linkUrl}\/\/*\\*".*>`, 'im') //match regex ,(example : < a (anything) href="uaeqa.policybazaar.ae/credit-card/" (anything) >)
        // let regx = /href=\/*\\*\s*"https:\/\/(www|uaeqa)\.policybazaar\.ae\/credit-score\/*\\*\s*"/i
        let regex = new RegExp(`href=\/*\\\\*\\s*"https:\/\/(www|uaeqa)\\.policybazaar\\.ae\/${linkUrl}\/*\\\\*\\s*"`,'i') // create dynamic regex for exisitingLink to match.

        if (isActive && regex.test(content)) {
            keyWordToLink[idx].isActive = false;
        }
    }
};

/**
 *  disable the match grp from keyWordToLink array
 * @param {string} url active page url
 * @param {Array.<Object>} keyWordToLink 
 * @returns {void} 
 */
const excludePageUrl = (url = '', keyWordToLink = []) => {

    for (let [idx, { linkUrl = '', isActive = true }] of keyWordToLink.entries()) {
        let modifiedLinkUrl = linkUrl.replace(/\//g, '-');
        if (isActive && modifiedLinkUrl === url) {
            keyWordToLink[idx].isActive = false;
        }
    }
}



/**
 * 
 * @param {array} data 
 * @param {Object []} keyWordToLink 
 * @returns null 
 */
const disableExisitingLink = (data = [], keyWordToLink = [] ,url = '') => {
    let isfirstTitleParagraph = true;
    excludePageUrl (url ,keyWordToLink); // exclude the activePage Url.
    data.map((component) => {
        if (component.type === 'NAV_TABS') {
            component.tabs?.map(tab => {
                tab.content?.map((tabComponent) => {
                    if (tabComponent.type === "TITLE_PARAGRAPH") {
                        if (isfirstTitleParagraph) tabComponent.isfirstTitleParagraph = isfirstTitleParagraph;
                        verifyExisitingLink(tabComponent, keyWordToLink);
                        isfirstTitleParagraph = false;
                    }
                })
            })
        } else if (component.type === "TITLE_PARAGRAPH") {
            if (isfirstTitleParagraph) component.isfirstTitleParagraph = isfirstTitleParagraph;
            verifyExisitingLink(component, keyWordToLink);
            isfirstTitleParagraph = false;
        }
    })
    return null;
}


/**
 * fetch policyDetails on the basis of planId and cityId - (default cityId : dubai)
 * 
 * @param {Object} component
 * @param {string} domain 
 * @returns {Object} modified component
 */
const getPolicyDetails = async (component = {}, domain = 'policybazaar.ae') => {
    try {
        const { fieldValues: { planId, cityId = 1 , providerId } = {} } = component;
        const url = URL_CONSTANT.GET_POLICY_DETAILS(planId, cityId, providerId);
        const response = await ServerInstance.get(url, {
            headers: {
                refererUrl: domain,
            }
        });
        component.content = response.data || {};
    } catch (error) {
        console.error(`[...getPolicyDetails] error : {  name : ${error?.name} , message : ${error?.message}  }`)
    } finally {
        return component
    }
}

/**
 * fetch cross-links from componentConfig collection.
 * @param {string} url page url
 * @param {number} productId 
 * @returns {Object}  crossLinkData  
 */
const getCrossLinks = async (url = '', productId = undefined) => {
    
    let category = findCategoryOfProduct(productId) || '';

    const config = await CacheService.getComponentConfig(undefined, undefined, 'CROSS_LINK_PROVIDERS',undefined);

    if (!config || !category) {
        return {};

    }
    const { enabledProducts = [], providers = {} ,titlePrefix = 'Other Insurance By' } = config?.[category] || {};

    let crossLink = {};

    if (enabledProducts.includes(productId)) {
        for (const provider in providers) {
            // let regex = new RegExp(`^\\b${provider}\\b`);
            let regex = createRegex(provider, category);
            if (providers[provider].isActive && regex.test(url)) {
                crossLink['provider'] = provider;
                crossLink.data = providers[provider].crossLink;
                crossLink.titlePrefix = titlePrefix;
                break;
            }
        }
    }
    if (crossLink.data?.length <= 1) {
        return {}
    }
    return crossLink;
}

/**
 * find category of productId
 * @param {number} productId 
 * @returns {string | undefined}
 */
const findCategoryOfProduct = (productId) => {
    if (!productId) return undefined
    else if (CategoriesProductIds['INSURANCE'][productId]) return 'INSURANCE';
    else if (CategoriesProductIds['BANKING'][productId]) return 'BANKING';
}

/**
 * generate dynamic content by using crosslink data array.
 * @param {Object} crossLinkData 
 * @param {string} url 
 * @returns {string}
 */
const generateContent = (crossLinkData = {}, url = '') => {
    const { provider = '', data = [] , titlePrefix = 'Other Insurance By' } = crossLinkData;
    let str = '';
    data.map((page) => {
        if (page.url != url) str = str + `<li><a class='${provider}-cross-link' href='${config.API.HOME_URL}${page.refUrl || page.url}' >${page.pageName || provider + 'Insurance'}</a></li>`
    })
    let content = `<div class='container-tagbox cross-link'><span class='tag-title'>${titlePrefix} ${provider}</span><ul class='taglist-button ${(data.length - 1) == 3 ? 'cols-3' : (data.length - 1) == 2 ? 'cols-2' : (data.length - 1) == 1 ? 'cols-1' : '' }'>${str}</ul></div>`;
    return content;
}


/**
 * note : handled special case for banking product (cross-linking)
 * @param {string} pattern eg : fab 
 * @param {string} category 
 * @returns {regex} eg : /^\bfab\b/ ,  /^(\bfab\b)|(\bmortgage-loan-fab\b)|(\bcar-loans-fab\b)/
 */
const createRegex = (pattern = '', category = 'INSURANCE') => {
    let regex;
    if (category == 'BANKING') regex = new RegExp(`^(\\b${pattern}\\b)|(\\bmortgage-loan-${pattern}\\b)|(\\bcar-loans-${pattern}\\b)`);
    else regex = new RegExp(`^(\\b${pattern}\\b)|(\\binsurance-companies-${pattern}\\b)`);
    return regex;
}
/**
 *  Get "INSURANCE_PARTNERS" config 
 */
const getInsurancePartners = async () => {
    const componentType = "INSURANCE_PARTNERS";
    return CacheService.getComponentConfig(undefined,undefined,componentType,undefined);
}

/**
 * @note Moved this logic to ExtractStyle Class
 * 
 * Extract style tag from htmlstring (TITLE_PARAGRAPH)
 *  @param {object} component 
 *  @returns {[]}  array containing style tags.
 */
// const extractStyleFromHtmlString = (component = {}) => {
//     const { content } = component;
//     const regex = /<style.*?>(.*?)<\/style.*?>/gs
//     const style = []
//     function matched(match) {
//         style.push(match.replace(/(<style.*?>|<\/style.*?>)/gs ,''))
//         return '';
//     }
//     component.content = content.replace(regex, matched);
//     return style;
// }

const getCreditCardQuotesFilterJson = () => {
    return (
        {
            "key": "1",
            "name": "<p>Apply for Credit Cards in 20 Seconds!</p>",
            "headerText": "Apply for Credit Cards in 20 Seconds!",
            "sections": [
                {
                    "key": "section1",
                    "name": "",
                    "forms": [
                        {
                            "rows": [
                                {
                                    "fields": [
                                        {
                                            "fieldId": "employmentTypeId",
                                            "fieldType": "radioOption",
                                            "label": "Select the Employment type",
                                            "info": "Employment type",
                                            "fetch": true,
                                            "fetchOptions": {
                                                "url": `${config.API.BASE_URL}excluded_employment_types`,
                                                "param": null,
                                                "idKey": "id",
                                                "valueKey": "name",
                                                "async": false
                                            },
                                            "attributes": {
                                                "required": true,
                                                "notFormMember": false,
                                                "width": "100%"
                                            },
                                            "validations": [
                                                {
                                                    "type": "required",
                                                    "errorMessage": "Employment type is required"
                                                }
                                            ],
                                            "constraints": null
                                        }
                                    ]
                                },
                                {
                                    "fields": [
                                        {
                                            "fieldId": "income",
                                            "fieldType": "sliderInput",
                                            "label": "Your Salary",
                                            "info": "Your Salary",
                                            "displayFormat": "",
                                            "min": 100,
                                            "max": 99999,
                                            "errorMessage": 'Salary should be between 100 to 99,999',
                                            "attributes": {
                                                "required": true,
                                                "disabled": false,
                                                "placeholder": "Salary",
                                                "minlength": 1,
                                                "maxlength": 6,
                                                "pattern": "numeric",
                                                "width": "100%"
                                            },
                                            "validations": [
                                                {
                                                    "type": "required",
                                                    "errorMessage": "Salary is required"
                                                },
                                                {
                                                    "type": "regex",
                                                    "pattern": "^[0-9]+$",
                                                    "errorMessage": "Salary is invalid"
                                                },
                                                {
                                                    "type": "range",
                                                    "min": 100,
                                                    "max": 99999,
                                                    "errorMessage": "Salary should be between 100 to 99,999"
                                                }
                                            ],
                                            "constraints": null
                                        }
                                    ]
                                },
                                {
                                    "fields": [
                                        {
                                            "fieldId": "filterValues",
                                            "fieldType": "multiSelectCheckbox",
                                            "label": "Card features",
                                            "info": "Features",
                                            "fetch": true,
                                            "fetchOptions": {
                                                "url": `${config.API.URL}creditCards/getMarketingFeatures`,
                                                "param": null,
                                                "idKey": "id",
                                                "valueKey": "name",
                                                "async": false
                                            },
                                            "attributes": {
                                                "required": true,
                                                "width": "100%",
                                                "placeholder": "Select"
                                            },
                                            "validations": [
                                                {
                                                    "type": "required",
                                                    "errorMessage": "Employment type is required"
                                                }
                                            ],
                                            "constraints": null
                                        }
                                    ]
                                }
                            ],
                            "multiple": false,
                            "constraints": null
                        }
                    ]
                }
            ],
            "nextButton": {
                "label": "View Cards",
                "action": {
                    "method": "POST",
                    "url": `${config.API.URL}creditCards/quotes/rates`,
                    "urlParams": ['income', 'employmentType', 'filterValues']
                },
            }
        }
    )
}

const getUploadJson = () => {
    return {
        fieldId: "videoUrls",
        redirectUrl: `${config.API.HOME_URL}car-insurance/`,
        successMessage: "Congratulations your video has been uploaded",
        attributes: {
            type: "file",
            accept: "video/*",
            multiple: false,
            maxFileSize: 16,
            fileSizeUnit: "MB",
            docId: 158,
            capture: "environment"
        },
        title: "Instructions to capture car video",
        instruction: [
        { text: "Capture all sides of the car" ,id : 1 },
        { text: "Keep the engine running to record engine sound" ,id :2 }, 
        {
            text: "Ensure your camera is stable, and there's adequate lighting with minimal background noise.",
            id: 3
        }
        ]
    }
}

const parseSchemaData = async (schemaData, productId) => {
    if (!schemaData) return null;
    const firstFoldRatingConfig = await CacheService.getComponentConfig(null, null, "FIRST_FOLD_RATING");
    const componentConfig = firstFoldRatingConfig[productId] ?? firstFoldRatingConfig["default"];
    const ratingValue = componentConfig.rating;
    const reviewCount = componentConfig.reviewCount;
    return schemaData
        .replace(PLACEHOLDER.SCHEMA_RATING_VALUE, ratingValue ?? "")
        .replace(PLACEHOLDER.SCHEMA_REVIEW_COUNT, reviewCount ?? "");
}

const getDisclaimerData = async (productId, pageTypeId, productSubTypeId, url) => {
   
    try {
        const disclaimerConfig = await CacheService.getComponentConfig(productId, pageTypeId, "DISCLAIMER", productSubTypeId, url);
        return disclaimerConfig || null;
    } catch (error) {
        console.error(`[getDisclaimerData] error : {  name : ${error?.name} , message : ${error?.message}  }`)
        return null;
    }
}

module.exports = {
    getQuotesData,
    getMultipleQuotesData,
    getRelatedWidgetContent,
    getNetworkHospitalsData,
    getCalculatorData,
    updateDoorWayContent,
    getArticlesComponentTab,
    getBanner,
    getReviewsComponentTab,
    getCoverageWidgetData,
    isRequestFromMobile,
    getPodcasts,
    // flatContent,
    dateFormatHandler,
    disableExisitingLink,
    addLinkTokeyWord,
    getPolicyDetails,
    getCrossLinks,
    generateContent,
    getInsurancePartners,
    // extractStyleFromHtmlString,
    getCreditCardQuotesFilterJson,
    getUploadJson,
    parseSchemaData,
    getDisclaimerData
};