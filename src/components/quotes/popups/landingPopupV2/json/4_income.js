
export default {
    "className": "pr-4",
    "titleText": "Need some more details to show the best quote for You!",
    "fields": [
        {
            "key": 0,
            "fieldId": "sub-header",
            "inputType": "html",
            "className": "mb-space-1 d-none inv-new-section",
            "info": "",
            "banner": {
                "src": 'https://cdn.policybazaar.ae/pbuae/images/inv-banner.svg',
                "height": "120",
                "width": "150",
                "alt": "image"
            },
              "constraints": {
                "equations": [
                   
                  {
                        "equation": "income != null",
                        "keys": [
                            {
                                "type": "number",
                                "key": "income"
                            }
                        ],
                        "id": "eq1"
                    },
                ],
                "masterEquation": "eq1"
            }
        },
        {
            "key": 0,
            "compoundFieldId": 1,
            "fieldId": "email2",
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
                    },
                    {
                        "equation": "income != null",
                        "keys": [
                            {
                                "type": "number",
                                "key": "income"
                            }
                        ],
                        "id": "eq2"
                    },
                    {
                        "equation": "'investmentAmount' == 'null' || 'investmentTerm' == 'null' || 'withdrawalTerm' == 'null' || 'investmentFrequency' == 'null'",
                        "keys": [
                            {
                                "type": "number",
                                "key": "investmentAmount"
                            },
                            {
                                "type": "number",
                                "key": "investmentTerm"
                            },
                            {
                                "type": "number",
                                "key": "withdrawalTerm"
                            },
                            {
                                "type": "number",
                                "key": "investmentFrequency"
                            }
                        ],
                        "id": "eq3"
                    }
                ],
                "masterEquation": "eq1 && eq2 && eq3"
            }
        },
        {
            "key": 0,
            "compoundFieldId": 1,
            "fieldId": "dateOfBirth2",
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
                    },
                  {
                        "equation": "income != null",
                        "keys": [
                             {
                                "type": "number",
                                "key": "income"
                            }
                        ],
                        "id": "eq2"
                    },
                ],
                "masterEquation": "eq1 && eq2"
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
