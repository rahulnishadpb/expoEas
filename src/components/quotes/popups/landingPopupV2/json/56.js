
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
                    "icon": "https://cdn.policybazaar.ae/pbuae/images/img-male-mobile-app.png"
                },
                {
                    "id": 2,
                    "name": "Female",
                    "icon": "https://cdn.policybazaar.ae/pbuae/images/imh-female-mobile-app.png"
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
                    "icon": "https://cdn.policybazaar.ae/pbuae/images/smoker.png"
                },
                {
                    "id": 1,
                    "name": "No",
                    "icon": "https://cdn.policybazaar.ae/pbuae/images/non-smoker.png"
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