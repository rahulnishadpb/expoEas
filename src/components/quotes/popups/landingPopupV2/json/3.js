
export default {
    "titleText": "Need some more details to show the best quote for you!",
    "className": "quote-landing-popup-header modal-row",
    "fields": [
        {
            "key": "1A",
            "inputType": "html",
            "fieldId": "hasSponserExistingPolicyDDLabel",
            "className": "splash-popup-health",
            "info": "Does the sponsor have existing health insurance in the UAE?",
            "banner": {
                "src": "https://cdn.policybazaar.ae/quote/new/src/assets/images/Que-popup/banner-first.svg",
                "width": "243",
                "alt": "banner-first"
            }
        },
        {
            "key": "1A",
            "fieldId": "hasSponserExistingPolicyDD",
            "reqParamName": "hasSponserExistingPolicyDD",
            "inputType": "buttonGroup",
            "className": "btns-wrapper",
            "options": [
                {
                    "id": 1,
                    "name": "YES"
                },
                {
                    "id": 0,
                    "name": "NO"
                }
            ],
            "submitOnChange": true,
            "attributes": {
                "keyboardType": "default",
                "required": true,
                "disabled": false,
                "width": "100%"
            },
            "validations": [
                {
                    "type": "required",
                    "errorMessage": ""
                }
            ],
            "constraints": {
                "equations": [
                    {
                        "equation": "'healthSubCategory' == 2 && (!relationshipIds.includes(8) && !relationshipIds.includes(9) && !relationshipIds.includes(1) && !relationshipIds.includes(2) && !relationshipIds.includes(10))",
                        "keys": [
                            {
                                "key": "healthSubCategory",
                                "type": "number"
                            },
                            {   "key": "relationshipIds",
                                "type": "object"
                            },
                        ],
                        "id": "eq1"
                    }
                ],
                "masterEquation": "eq1"
            },
            "dataType": "number",
            "isConstraintFulfill": true
        },
        {
            "key": '1B',
            "compoundFieldId": 1,
            "fieldId": "sponsorPreviousInsurerDD",
            "info": "If yes, please specify the insurance provider:",
            "reqParamName": "sponsorPreviousInsurerDD",
            "inputType": "buttonGroup",
            "displayFormat": "",
            "className": "d-grid grid-cols-2 gap-15 mx-h-300 scroll-y scroll-thin bold-none",
            "classNamen": "d-grid order-none mx-auto",
            "classLabel":'label-plan',
            "fetchOptions": {
                "url":"$baseUrl/health/allInsurers",
                "idKey": "id",
                "valueKey": "name"
            },
            "submitOnChange": true,
            "attributes": {
                "keyboardType": "default",
                "required": true,
                "disabled": false,
                "width": "100%"
            },
            "validations": [
                {
                    "type": "required",
                    "errorMessage": "Please select insurer"
                }
            ],
            "constraints": {
                "equations": [
                    {
                        "equation": "hasSponserExistingPolicyDD==1",
                        "keys": [
                            {
                                "type": "string",
                                "key": "hasSponserExistingPolicyDD"
                            }
                        ],
                        "id": "eq1"
                    },
                ],
                "masterEquation": "eq1"
            },
            "dataType": "number",
            "isConstraintFulfill": true
        },
        {
            "key": 1,
            "inputType": "html",
            "fieldId": "isIllnessMedicalConditionLabel",
            "className": "splash-popup-health",
            "info": "Do you or any selected member take regular medication for any existing medical condition*?",
            "banner": {
                "src": 'https://cdn.policybazaar.ae/quote/new/src/assets/images/Que-popup/banner-first.svg',
                "width": "243",
                "alt": "banner-first"
            }
        },
        {
            "key": 1,
            "fieldId": "isIllnessMedicalCondition",
            "reqParamName": "isIllnessMedicalCondition",
            "inputType": "buttonGroup",
            "className": "btnsWrapperOneRow",
            "options": [
                {
                    "id": 1,
                    "name": "YES"
                },
                {
                    "id": 0,
                    "name": "NO"
                }
            ],
            "submitOnChange": true,
            "attributes": {
                "keyboardType": "default",
                "required": true,
                "disabled": false,
                "width": "100%"
            },
            "validations": [
                {
                    "type": "required",
                    "errorMessage": ""
                }
            ],
            "constraints": {
                "equations": [
                    {
                        "equation": "'isIllnessMedicalCondition' == 'null'",
                        "keys": [
                            {
                                "key": "isIllnessMedicalCondition",
                                "type": "number"
                            }
                        ],
                        "id": "eq1"
                    }
                ],
                "masterEquation": "eq1"
            },
            "dataType": "number",
            "isConstraintFulfill": true
        },
        {
            "key": 1,
            "inputType": "html",
            "fieldId": "isIllnessMedicalConditionFooter",
            "className": "modal-row",
            "info": "*medical condition are diseases such as hypertension, diabetes, cancer, Autoimmune disorder etc."
        },
        {
            "key": 2,
            "compoundFieldId": 1,
            "fieldId": "diseases",
            "info": "Select the disease type",
            "reqParamName": "diseases",
            "inputType": "checkbox2",
            "displayFormat": "",
            "className": "",
            "fetchOptions": {
                "url": "$baseUrl/user/health_disease_types",
                "idKey": "diseaseId",
                "valueKey": "name"
            },
            "attributes": {
                "type": "checkbox",
                "required": true
            },
            "validations": [
                {
                    "type": "required",
                    "errorMessage": "Please select atleast one disease"
                }
            ],
            "constraints": {
                "equations": [
                    {
                        "equation": "isIllnessMedicalCondition==1",
                        "keys": [
                            {
                                "type": "string",
                                "key": "isIllnessMedicalCondition"
                            }
                        ],
                        "id": "eq1"
                    },
                    {
                        "equation": "hasHyperTension != 1 && hasDiabetes != 1 && hasHeartProblem != 1 && hasRespiratoryProblem != 1 && anyOtherDiseaseDD != 1",
                        "keys": [
                            {
                                "type": "number",
                                "key": "hasHyperTension"
                            },
                            {
                                "type": "number",
                                "key": "hasDiabetes"
                            },
                            {
                                "type": "number",
                                "key": "hasHeartProblem"
                            },
                            {
                                "type": "number",
                                "key": "hasRespiratoryProblem"
                            },
                            {
                                "type": "number",
                                "key": "anyOtherDiseaseDD"
                            }
                        ],
                        "id": "eq2"
                    }
                ],
                "masterEquation": "eq1 && eq2"
            },
            "dataType": "number",
            "isConstraintFulfill": true
        },
        {
            "key": 2,
            "compoundFieldId": 1,
            "fieldId": "diseasesBanner",
            "className": "adssss",
            "inputType": "html",
            "constraints": {
                "equations": [
                    {
                        "equation": "isIllnessMedicalCondition==1",
                        "keys": [
                            {
                                "type": "string",
                                "key": "isIllnessMedicalCondition"
                            }
                        ],
                        "id": "eq1"
                    },
                    {
                        "equation": "hasHyperTension != 1 && hasDiabetes != 1 && hasHeartProblem != 1 && hasRespiratoryProblem != 1 && anyOtherDiseaseDD != 1",
                        "keys": [
                            {
                                "type": "number",
                                "key": "hasHyperTension"
                            },
                            {
                                "type": "number",
                                "key": "hasDiabetes"
                            },
                            {
                                "type": "number",
                                "key": "hasHeartProblem"
                            },
                            {
                                "type": "number",
                                "key": "hasRespiratoryProblem"
                            },
                            {
                                "type": "number",
                                "key": "anyOtherDiseaseDD"
                            }
                        ],
                        "id": "eq2"
                    }
                ],
                "masterEquation": "eq1 && eq2"
            }
        },
        {
            "key": 2,
            "fieldId": "submit",
            "inputType": "button",
            "label": "Proceed",
            "submitOnChange": true,
            "constraints": {
                "equations": [
                    {
                        "equation": "isIllnessMedicalCondition==1",
                        "keys": [
                            {
                                "type": "string",
                                "key": "isIllnessMedicalCondition"
                            }
                        ],
                        "id": "eq1"
                    },
                    {
                        "equation": "hasHyperTension != 1 && hasDiabetes != 1 && hasHeartProblem != 1 && hasRespiratoryProblem != 1 && anyOtherDiseaseDD != 1",
                        "keys": [
                            {
                                "type": "number",
                                "key": "hasHyperTension"
                            },
                            {
                                "type": "number",
                                "key": "hasDiabetes"
                            },
                            {
                                "type": "number",
                                "key": "hasHeartProblem"
                            },
                            {
                                "type": "number",
                                "key": "hasRespiratoryProblem"
                            },
                            {
                                "type": "number",
                                "key": "anyOtherDiseaseDD"
                            }
                        ],
                        "id": "eq2"
                    },
                    {
                        "equation": "diseases?.length > 0",
                        "keys": [
                            {
                                "type": "object",
                                "key": "diseases"
                            }
                        ],
                        "id": "eq3"
                    }
                ],
                "masterEquation": "eq1 && eq2 && eq3"
            }
        },
        {
            "key": 3,
            "inputType": "html",
            "fieldId": "isPregnantLabel",
            "className": "splash-popup-health",
            "info": "Any female member selected in the plan is currently pregnant or is planning a family?",
            "banner": {
                "src": 'https://cdn.policybazaar.ae/quote/new/src/assets/images/Que-popup/banner-third.svg',
                "width": "243",
                "alt": "banner"
            },
            "constraints": {
                "equations": [
                    {
                        "equation": "selfGender == 2 && selfMaritalStatus == 2 && dayjs().diff(dayjs('selfDateOfBirth', 'DD/MM/YYYY'),'year') >= 18",
                        "keys": [
                            {
                                "type": "string",
                                "key": "selfGender"
                            },
                            {
                                "type": "number",
                                "key": "selfMaritalStatus"
                            },
                            {
                                "type": "string",
                                "key": "selfDateOfBirth"
                            },
                            {
                                "type": "",
                                "key": "dayjs",
                                "wildCard": "dayjs"
                            }
                        ],
                        "id": "eq1"
                    },
                    {
                        "equation": "spouseGender == 2 && spouseMaritalStatus == 2 && dayjs().diff(dayjs('spouseDateOfBirth', 'DD/MM/YYYY'),'year') >= 18",
                        "keys": [
                            {
                                "type": "string",
                                "key": "spouseGender"
                            },
                            {
                                "type": "number",
                                "key": "spouseMaritalStatus"
                            },
                            {
                                "type": "string",
                                "key": "spouseDateOfBirth"
                            },
                            {
                                "type": "",
                                "key": "dayjs",
                                "wildCard": "dayjs"
                            }
                        ],
                        "id": "eq2"
                    },
                    {
                        "equation": "(selfGender == 2 && selfMaritalStatus == 2 && selfIsPregnant != null) || (spouseGender == 2 && spouseMaritalStatus == 2 && spouseIsPregnant != null)",
                        "keys": [
                            {
                                "type": "string",
                                "key": "selfGender"
                            },
                            {
                                "type": "number",
                                "key": "selfIsPregnant"
                            },
                            {
                                "type": "number",
                                "key": "selfMaritalStatus"
                            },
                            {
                                "type": "string",
                                "key": "spouseGender"
                            },
                            {
                                "type": "number",
                                "key": "spouseIsPregnant"
                            },
                            {
                                "type": "number",
                                "key": "spouseMaritalStatus"
                            }
                        ],
                        "id": "eq3"
                    }
                ],
                "masterEquation": "(eq1 || eq2) && !eq3"
            }
        },
        {
            "key": 3,
            "fieldId": "isPregnant",
            "dataType": 2,
            "reqParamName": "isPregnant",
            "inputType": "buttonGroup",
            "className": "btns-wrapper",
            "options": [
                {
                    "id": 1,
                    "name": "YES"
                },
                {
                    "id": 0,
                    "name": "NO"
                }
            ],
            "submitOnChange": true,
            "attributes": {
                "keyboardType": "default",
                "required": true,
                "disabled": false,
                "width": "100%"
            },
            "validations": [
                {
                    "type": "required",
                    "errorMessage": ""
                }
            ],
            "constraints": {
                "equations": [
                    {
                        "equation": "selfGender == 2 && selfMaritalStatus == 2 && dayjs().diff(dayjs('selfDateOfBirth', 'DD/MM/YYYY'),'year') >= 18",
                        "keys": [
                            {
                                "type": "string",
                                "key": "selfGender"
                            },
                            {
                                "type": "number",
                                "key": "selfMaritalStatus"
                            },
                            {
                                "type": "string",
                                "key": "selfDateOfBirth"
                            },
                            {
                                "type": "",
                                "key": "dayjs",
                                "wildCard": "dayjs"
                            }
                        ],
                        "id": "eq1"
                    },
                    {
                        "equation": "spouseGender == 2 && spouseMaritalStatus == 2 && dayjs().diff(dayjs('spouseDateOfBirth', 'DD/MM/YYYY'),'year') >= 18",
                        "keys": [
                            {
                                "type": "string",
                                "key": "spouseGender"
                            },
                            {
                                "type": "number",
                                "key": "spouseMaritalStatus"
                            },
                            {
                                "type": "string",
                                "key": "spouseDateOfBirth"
                            },
                            {
                                "type": "",
                                "key": "dayjs",
                                "wildCard": "dayjs"
                            }
                        ],
                        "id": "eq2"
                    },
                    {
                        "equation": "(selfGender == 2 && selfMaritalStatus == 2 && selfIsPregnant != null) || (spouseGender == 2 && spouseMaritalStatus == 2 && spouseIsPregnant != null)",
                        "keys": [
                            {
                                "type": "string",
                                "key": "selfGender"
                            },
                            {
                                "type": "number",
                                "key": "selfIsPregnant"
                            },
                            {
                                "type": "number",
                                "key": "selfMaritalStatus"
                            },
                            {
                                "type": "string",
                                "key": "spouseGender"
                            },
                            {
                                "type": "number",
                                "key": "spouseIsPregnant"
                            },
                            {
                                "type": "number",
                                "key": "spouseMaritalStatus"
                            }
                        ],
                        "id": "eq3"
                    }
                ],
                "masterEquation": "(eq1 || eq2) && !eq3"
            },
            "isConstraintFulfill": true
        }
    ]
}