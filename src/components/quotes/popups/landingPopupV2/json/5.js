
export default {
    "className": "",
    "titleText": "Basic Details",
    "fields": [
        {
            "key": 0,
            "compoundFieldId": 1,
            "fieldId": "gender",
            "reqParamName": "gender",
            "inputType": "radio2",
            "info": "Select Your Gender",
            "displayFormat": "",
            "options": [
                {
                    "id": 1,
                    "name": "Male",
                    "icon": "https://cdnqa.policybazaar.ae/quote/new/src/assets/images/male.svg"
                },
                {
                    "id": 2,
                    "name": "Female",
                    "icon": "https://cdnqa.policybazaar.ae/quote/new/src/assets/images/female.svg"
                }
            ],
            "attributes": {
                "keyboardType": "default",
                "required": true,
                "disabled": false,
                "width": "100%",
                "isSearchable": true,
                "name": "gender"
            },
            "constraints": {
                "equations": [
                    {
                        "equation": "gender==null",
                        "keys": [
                            {
                                "type": "number",
                                "key": "gender"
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
                    "errorMessage": "Gender is required"
                }
            ],
            "dataType": "number",
            "isConstraintFulfill": true
        },
        {
            "key": 0,
            "compoundFieldId": 1,
            "fieldId": "smoker",
            "reqParamName": "smoker",
            "inputType": "radio2",
            "info": "Do You Smoke?",
            "displayFormat": "",
            "options": [
                {
                    "id": 2,
                    "name": "Yes",
                    "icon": "https://cdnqa.policybazaar.ae/quote/new/src/assets/images/smoker.svg"
                },
                {
                    "id": 1,
                    "name": "No",
                    "icon": "https://cdnqa.policybazaar.ae/quote/new/src/assets/images/non-smoker.svg"
                }
            ],
            "attributes": {
                "keyboardType": "default",
                "required": true,
                "disabled": false,
                "width": "100%",
                "isSearchable": true,
                "name": "smoker"
            },
            "constraints": {
                "equations": [
                    {
                        "equation": "smoker==null",
                        "keys": [
                            {
                                "type": "number",
                                "key": "smoker"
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
                    "errorMessage": "Smoker is required"
                }
            ],
            "dataType": "number",
            "isConstraintFulfill": true
        },
        {
            "key": 0,
            "compoundFieldId": 2,
            "compoundClassName": "removeGap",
            "fieldId": "income",
            "reqParamName": "income",
            "inputType": "input",
            "label": "Monthly Income (AED)",
            "className": "w-100",
            "attributes": {
                "required": true,
                "type": "text",
                "fieldType": "number",
                "formatInput": true
            },
            "dependentFields": [
                "income2"
            ],
            "modifyDependentFields": true,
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
            "dataType": "number"
        },
        {
            "key": 0,
            "compoundFieldId": 2,
            "fieldId": "input-warning-banner",
            "inputType": "html",
            "info": "<p>Please ensure the above value is your monthly income !</p>",
            "className": "warning-banner w-100",
            "constraints": {
                "equations": [
                    {
                        "equation": "income > 40000",
                        "keys": [
                            {
                                "type": "number",
                                "key": "income"
                            }
                        ],
                        "id": "eq1"
                    }
                ],
                "masterEquation": "eq1"
            },
            "shouldRenderIf": "income"
        },
        {
            "key": 0,
            "compoundFieldId": 2,
            "fieldId": "income2",
            "inputType": "radio2",
            "className": "trmBtnsGrd",
            "attributes": {
                "required": true
            },
            "dependentFields": [
                "income"
            ],
            "modifyDependentFields": true,
            "options": [
                { "id": 2000, "name": "Upto 3000" },
                { "id": 4000, "name": "3001 - 5000" },
                { "id": 7000, "name": "5001 - 8000" },
                { "id": 9000, "name": "8001 - 10000" },
                { "id": 12500, "name": "10001 - 15000" },
                { "id": 17500, "name": "15001 - 20000" },
                { "id": 22500, "name": "20001 - 25000" },
                { "id": 27500, "name": "25001 - 30000" },
                { "id": 35000, "name": "30001 - 40000" },
                { "id": 42500, "name": "Above 40000" }
            ],
            "dataType": "number",
            "shouldRenderIf": "income"
        },
        {
            "key": 0,
            "fieldId": "email",
            "reqParamName": "email",
            "inputType": "emailInput",
            "label": "Email Address",
            "displayFormat": "",
            "className": "email--field",
            "attributes": {
                "keyboardType": "default",
                "required": true,
                "disabled": false,
                "width": "100%",
                "isSearchable": true
            },
            "constraints": {
                "equations": [
                    {
                        "equation": "email==null",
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
            "dataType": "string",
            "isConstraintFulfill": true
        },
        {
            "key": 0,
            "fieldId": "dateOfBirth",
            "reqParamName": "dateOfBirth",
            "inputType": "dateOfBirth",
            "label": "Date Of Birth",
            "displayFormat": "",
            "iconStart": "https://static.pbcdn.ae/pbuae/images/input-age.svg",
            "attributes": {
                "isSearchable": true,
                "required": true,
                "disabled": false,
                "placeholder": "Date Of Birth",
                "keyboardType": "Date-Of-Birth",
                "width": "100%",
                "showYear": true,
                "placeholder": "DD/MM/YYYY",
                "allowManualInput": true,
                "calenderProps": {
                    "maxDetail": "month",
                    "defaultView": "decade"
                }
            },
            "constraints": {
                "equations": [
                    {
                        "equation": "dateOfBirth==null",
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
            "dataType": "string",
            "isConstraintFulfill": true
        }
    ],
    "footer": {
        "key": 0,
        "fieldId": "submit",
        "inputType": "button",
        "label": "Submit",
        "submitOnChange": true,
        "className": "trmFootBtn"
    }
}