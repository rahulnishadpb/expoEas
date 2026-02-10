export default {
    "className": "",
    "titleText": "Basic Details",
    "fields": [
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
            "compoundFieldId": 2,
            "compoundClassName": "removeGap",
            "fieldId": "basicIncome",
            "reqParamName": "basicIncome",
            "inputType": "input",
            "label": "Monthly Basic Income (AED)",
            "className": "w-100",
            "attributes": {
                "required": true,
                "type": "text",
                "fieldType": "number",
                "formatInput": true
            },
            "validations": [
                {
                    "type": "required",
                    "errorMessage": "Monthly income is required"
                },
                {
                    "type": "range",
                    "subType": "number",
                    "min": 500,
                    "max": 100000,
                    "errorMessage": "Monthly income should be between 500 and 100,000"
                },
                {
                    "type": "custom",
                    "fieldIds": [
                        "basicIncome",
                    ],
                    "errorMessage": "Basic income can not be more than gross income",
                    "constraints": {
                        "equations": [
                            {
                              "equation": "income >= basicIncome",
                              "keys": [
                                  {
                                      "type": "number",
                                      "key": "income"
                                  },
                                  {
                                      "type": "number",
                                      "key": "basicIncome"
                                  },
                              ],
                              "id": "eq1"
                            }
                        ],
                        "masterEquation": "eq1"
                    }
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