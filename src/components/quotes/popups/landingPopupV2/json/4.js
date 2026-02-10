// import INVESTMENT_BANNER from '../../../../../assets/images/int-banner.png';

export default {
    "className": "pr-4",
    "titleText": "Need some more details to show the best quote for You!",
    "fields": [
        {
            "key": 0,
            "compoundFieldId": 1,
            "fieldId": "sub-header",
            "inputType": "html",
            "className": "mb-space-1",
            "info": "Enter the amount you want to invest",
            "banner": {
                // "src": INVESTMENT_BANNER,
                "height": "58",
                "width": "88",
                "alt": "image"
            },
            "constraints": null,
        },
        {
            "key": 0,
            "compoundFieldId": 1,
            "defaultValue": {
                "id": 12,
                "name": "Monthly"
            },
            "inputType": "tabs",
            "fieldId": "investmentFrequency",
            "reqParamName": "investmentFrequency",
            "className": "tab-buttons",
            "fetchOptions": {
                "url": "$baseUrl/user/investment_frequency",
                "param": null,
                "idKey": "id",
                "valueKey": "name",
                "async": false
            },
            "constraints": null,
            "validations": [
                {
                    "type": "required",
                    "errorMessage": "Investment Frequency is required"
                }
            ]
        },
        {
            "key": 0,
            "compoundFieldId": 1,
            "defaultValue": 1000,
            "error": null,
            "fetch": true,
            "label": "Investment Amount (AED)",
            "inputType": "slider/input",
            "fieldId": "investmentAmount",
            "reqParamName": "investmentAmount",
            "dataType": "number",
            "sliderRange": {
                "min": 1000,
                "max": 5000000,
                "step": 500
            },
            "attributes": {
                "type": "number",
                "required": true
            },
            "info": "",
            "constraints": null,
            "validations": [
                {
                    "type": "required",
                    "errorMessage": "Investment Amount should be between 1,000 and 5,000,000"
                },
                {
                    "type": "range",
                    "subType": "number",
                    "min": 1000,
                    "max": 5000000,
                    "errorMessage": "Investment Amount should be between 1,000 and 5,000,000"
                }
            ]
        },
        {
            "key": 0,
            "compoundFieldId": 1,
            "defaultValue": 10,
            "error": null,
            "fetch": true,
            "inputType": "slider/input",
            "fieldId": "investmentTerm",
            "reqParamName": "investmentTerm",
            "dataType": "number",
            "label": "How many years you want to invest for?",
            "attributes": {
                "type": "number",
                "required": true
            },
            "fetchOptions": {
                "url": "$baseUrl/investment/policy_terms",
                "param": null,
                "idKey": "id",
                "valueKey": "name",
                "async": false
            },
            "info": "",
            "constraints": {
                "equations": [
                    {
                        "equation": "investmentFrequency != 20",
                        "keys": [
                            {
                                "type": "number",
                                "key": "investmentFrequency"
                            }
                        ],
                        "id": "eq1"
                    }
                ],
                "masterEquation": "eq1"
            },
            "validations": [
                {
                    "type": "required",
                    "errorMessage": "Investment Term should be between 5 and 25"
                },
                {
                    "type": "range",
                    "subType": "number",
                    "min": 5,
                    "max": 25,
                    "errorMessage": "Investment Term should be between 5 and 25"
                }
            ]
        },
        {
            "key": 0,
            "compoundFieldId": 1,
            "defaultValue": 1000,
            "fieldId": "income",
            "reqParamName": "income",
            "inputType": "slider/input",
            "sliderRange": {
                "min": 1000,
                "max": 100000,
                "step": 500
            },
            "label": "Monthly Income (AED)",
            "attributes": {
                "type": "number",
                "required": true
            },
            "info": "",
            "validations": [
                {
                    "type": "required",
                    "errorMessage": "Monthly income is required"
                },
                {
                    "type": "range",
                    "subType": "number",
                    "min": 1000,
                    "max": 100000,
                    "errorMessage": "Monthly income should be between 1,000 and 100,000"
                }
            ],
            "dataType": "number",
            "constraints": null
        },
        {
            "key": 0,
            "compoundFieldId": 1,
            "fieldId": "email",
            "reqParamName": "email",
            "inputType": "emailInput",
            "label": "Email",
            "info": "Email",
            "displayFormat": "",
            "attributes": {
                "type": "email",
                "required": false,
                "disabled": false,
                "placeholder": "Email Address",
                "keyboardType": "email-address",
                "width": "100%"
            },
            "validations": [
                {
                    "type": "required",
                    "errorMessage": "Email is required"
                },
                {
                    "type": "regex",
                    "pattern": "^(([^<>()[\\]\\.,;:\\s@\"]+(\\.[^<>()[\\]\\.,;:\\s@\"]+)*)|(\".+\"))@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\])|(([a-zA-Z\\-0-9]+\\.)+[a-zA-Z]{2,}))$",
                    "errorMessage": "Email is invalid"
                }
            ],
            "constraints": {
                "equations": [
                    {
                        "equation": "`'email'=='null'`",
                        "keys": [
                            {
                                "type": "string",
                                "key": "email"
                            }
                        ],
                        "id": "eq1"
                    }
                ],
                "masterEquation": "eq1"
            }
        },
        {
            "key": 0,
            "compoundFieldId": 1,
            "fieldId": "dateOfBirth",
            "reqParamName": "dateOfBirth",
            "inputType": "date",
            "label": "Date of Birth (DD/MM/YYYY)",
            "info": "Date Of Birth",
            "displayFormat": "",
            "attributes": {
                "required": true,
                "disabled": false,
                "placeholder": "Date Of Birth",
                "keyboardType": "Date-Of-Birth",
                "width": "100%",
                "showYear": true,
                "allowManualInput": true,
                "placeholder": "DD/MM/YYYY",
                "calenderProps": {
                    "maxDetail": "month",
                    "defaultView": "decade"
                }
            },
            "validations": [
                {
                    "type": "required",
                    "errorMessage": "Date of birth is required"
                },
                {
                    "type": "regex",
                    "pattern": "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                    "errorMessage": "Date of birth is invalid"
                },
                {
                    "type": "date",
                    "pattern": "DD/MM/YYYY",
                    "errorMessage": "Date of birth is invalid"
                },
                {
                    "type": "range",
                    "min": 18,
                    "max": 75,
                    "subType": "age",
                    "errorMessage": "Age should be between 18 to 75"
                }
            ],
            "constraints": {
                "equations": [
                    {
                        "equation": "`'dateOfBirth'=='null'`",
                        "keys": [
                            {
                                "type": "string",
                                "key": "dateOfBirth"
                            }
                        ],
                        "id": "eq1"
                    }
                ],
                "masterEquation": "eq1"
            }
        },
        {
            "key": 0,
            "compoundFieldId": 1,
            "fieldId": "submit",
            "inputType": "button",
            "label": "Submit",
            "submitOnChange": true
        }
    ]
}
