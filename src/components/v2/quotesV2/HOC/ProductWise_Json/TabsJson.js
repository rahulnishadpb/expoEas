import moment from "moment";
import Configs from '../../../../../api/Configs';

const base_url = `${Configs.BASE_URL}/`;
export let BasicDetail = {
  7: {
    forms: [
      {
        fieldsType: "compound",
        fields: [
          {
            fieldId: "name",
            fieldType: "input",
            label: "Name",
            info: "Name",
            displayFormat: "",
            value: "",
            error: null,
            fetch: false,
            fetchOptions: null,
            attributes: {
              type: "name",
              required: true,
              disabled: false,
              placeholder: "Name",
              width: "100%",
              isFieldVisible: true,
            },
            validations: [
              {
                type: "required",
                errorMessage: "Name is required",
              },
              {
                type: "regex",
                pattern: "^[a-zA-Z]{2,}(?: [a-zA-Z ]*)?$",
                errorMessage: "Name is invalid"
              },
            ],
            constraints: null,
            dependentFields: null,
          },
          {
            fieldId: "email",
            fieldType: "input",
            label: "Email",
            info: "Email",
            displayFormat: "",
            value: "",
            error: null,
            fetch: false,
            fetchOptions: null,
            attributes: {
              type: "email",
              required: true,
              disabled: false,
              placeholder: "Email",
              keyboardType: "email-address",
              width: "100%",
              isFieldVisible: true,
            },
            validations: [
              {
                type: "required",
                errorMessage: "Email is required",
              },
              {
                type: "regex",
                pattern:
                  '^(([^<>()[\\]\\.,;:\\s@"]+(\\.[^<>()[\\]\\.,;:\\s@"]+)*)|(".+"))@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\])|(([a-zA-Z\\-0-9]+\\.)+[a-zA-Z]{2,}))$',
                errorMessage: "Email is invalid",
              },
            ],
            constraints: null,
            dependentFields: null,
          },
          {
            fieldId: "companyEmail",
            fieldType: "input",
            label: "Company Email",
            info: "Company Email",
            displayFormat: "",
            value: "",
            error: null,
            fetch: false,
            fetchOptions: null,
            attributes: {
              type: "email",
              required: false,
              disabled: false,
              placeholder: "Email",
              keyboardType: "email-address",
              width: "100%",
              isFieldVisible: true,
            },
            validations: [
              {
                type: "regex",
                pattern:
                  '^(([^<>()[\\]\\.,;:\\s@"]+(\\.[^<>()[\\]\\.,;:\\s@"]+)*)|(".+"))@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\])|(([a-zA-Z\\-0-9]+\\.)+[a-zA-Z]{2,}))$',
                errorMessage: "Company email is invalid",
              },
              {
                type: "domain",
                errorMessage: "Please enter your official email id.",
                disallowedDomains: ['gmail', 'yahoo', 'reddiffmail', 'hotmail']
              }
            ],
            constraints: null,
            dependentFields: null,
          },
          {
            fieldId: "mobileNumber",
            fieldType: "input",
            label: "Mobile Number",
            info: "mobile number",
            value: "",
            error: null,
            attributes: {
              type: "text",
              isCountryFixed: true,
              countryCode: "+971",
              required: true,
              disabled: true,
              placeholder: "Mobile Number",
              maxlength: 9,
              keyboardType: "phone-pad",
              width: "50%",
              isFieldVisible: true,
            },
            fetch: false,
            fetchOptions: null,
            validations: [],
            constraints: null,
            dependentFields: [],
          },
          {
            fieldId: "altMobileNumber",
            fieldType: "altMobile",
            value: "",
            error: null,
            attributes: {
              type: "text",
              required: true,
              disabled: false,
              placeholder: "",
              width: "83%",
              isFieldVisible: true,
            },
            constraints: null,
            displayFormat: "",
            fetch: true,
            fetchOptions: {
              url: base_url + "user/countries/calling_codes",
              method: "GET",
            },
            info: "",
            label: "Get updates on WhatsApp",
            validations: [
              {
                type: "required",
                errorMessage: "WhatsApp mobile number is required",
              },
            ],
            dependentFields: null,
          },
          {
            fieldId: "isWhatsappEnabled",
            fieldType: "switchButton",
            displayFormat: "",
            attributes: {
              required: true,
              notFormMember: false,
              width: "16%",
              isFieldVisible: true,
            },
            value: "",
            error: null,
            validations: [],
            constraints: null,
            fetch: false,
            fetchOptions: null,
            dependentFields: null,
          },
        ],
      },
      {
        fields: [
          {
            fieldId: "homeCountry",
            fieldType: "dropdown",
            label: "Nationality",
            info: "Select Nationality",
            // question: "Nationality",
            value: "",
            error: null,
            attributes: {
              placeholder: "Select Nationality",
              notFormMember: false,
              required: true,
              defaultError: "Nationality is required",
              width: "50%",
              isFieldVisible: true,
            },
            fetch: true,
            fetchOptions: {
              url: base_url + "user/nationalities",
              method: "GET",
              params: null,
            },
            validations: [
              {
                type: "required",
                errorMessage: "This field is required",
              },
            ],
            constraints: null,
            dependentFields: null,
          },
          {
            fieldId: "city",
            fieldType: "dropdown",
            label: "City (As per Visa)",
            info: "Select City",
            // question: "City (As per Visa)",
            value: "",
            error: null,
            attributes: {
              placeholder: "Select City",
              notFormMember: false,
              required: true,
              defaultError: "City is required",
              maxItems: 8,
              isFieldVisible: true,
            },
            fetch: true,
            fetchOptions: {
              url: base_url + "user/cities",
              method: "GET",
              params: null,
            },
            validations: [
              {
                type: "required",
                errorMessage: "This field is required",
              },
            ],
            constraints: null,
            dependentFields: [],
          },
          {
            fieldId: "emiratesId",
            fieldType: "input",
            "label": "Emirates ID",
            info: "Emirates ID",
            displayFormat: "",
            value: "",
            error: null,
            fetch: false,
            fetchOptions: null,
            attributes: {
              type: "emiratesId",
              required: false,
              disabled: false,
              placeholder: "Emirates ID",
              width: "100%",
              isFieldVisible: true,
              isInternal: true,
              type: "number",
              maxlength: 18,
            },
            validations: [
              {
                "type": "required",
                "errorMessage": "Emirates ID is required"
              },
              {
                "type": "regex",
                "pattern": "^784\\d{4}\\d{7}\\d{1}",
                "errorMessage": "Emirates ID is invalid"
              },
              {
                "type": "emiratesId",
                "errorMessage": "Emirates ID is invalid1",
                "subType": "",
                "minDate": ""
              },
            ],
            dependencies: [
              {
                id: "dateOfBirth",
                value: null,
              },
            ],
            "constraints": {
              "equations": [
                {
                  "equation": "isInternalIp==true",
                  "keys": [
                    {
                      "type": "boolean",
                      "key": "isInternalIp"
                    }
                  ],
                  "id": "eq1"
                }
              ],
              "masterEquation": "eq1"
            },
            dependentFields: null,
          },
        ],
      },
    ],
    next: {
      label: "Next",
    },
  },
  8: {
    forms: [
      {
        fieldsType: "compound",
        fields: [
          {
            fieldId: "name",
            fieldType: "input",
            label: "Name",
            info: "Name",
            displayFormat: "",
            value: "",
            error: null,
            fetch: false,
            fetchOptions: null,
            attributes: {
              type: "name",
              required: true,
              disabled: false,
              placeholder: "Name",
              width: "100%",
              isFieldVisible: true,
            },
            validations: [
              {
                type: "required",
                errorMessage: "Name is required",
              },
              {
                type: "regex",
                pattern: "^[a-zA-Z]{2,}(?: [a-zA-Z ]*)?$",
                errorMessage: "Name is invalid"
              },
            ],
            constraints: null,
            dependentFields: null,
          },
          {
            fieldId: "email",
            fieldType: "input",
            label: "Email",
            info: "Email",
            displayFormat: "",
            value: "",
            error: null,
            fetch: false,
            fetchOptions: null,
            attributes: {
              type: "email",
              required: true,
              disabled: false,
              placeholder: "Email",
              keyboardType: "email-address",
              width: "100%",
              isFieldVisible: true,
            },
            validations: [
              {
                type: "required",
                errorMessage: "Email is required",
              },
              {
                type: "regex",
                pattern:
                  '^(([^<>()[\\]\\.,;:\\s@"]+(\\.[^<>()[\\]\\.,;:\\s@"]+)*)|(".+"))@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\])|(([a-zA-Z\\-0-9]+\\.)+[a-zA-Z]{2,}))$',
                errorMessage: "Email is invalid",
              },
            ],
            constraints: null,
            dependentFields: null,
          },
          {
            fieldId: "mobileNumber",
            fieldType: "input",
            label: "Mobile Number",
            info: "mobile number",
            value: "",
            error: null,
            attributes: {
              type: "text",
              isCountryFixed: true,
              countryCode: "+971",
              required: true,
              disabled: true,
              placeholder: "Mobile Number",
              maxlength: 9,
              keyboardType: "phone-pad",
              width: "50%",
              isFieldVisible: true,
            },
            fetch: false,
            fetchOptions: null,
            validations: [],
            constraints: null,
            dependentFields: [],
          },
          {
            fieldId: "altMobileNumber",
            fieldType: "altMobile",
            value: "",
            error: null,
            attributes: {
              type: "text",
              required: true,
              disabled: false,
              placeholder: "",
              width: "83%",
              isFieldVisible: true,
            },
            constraints: null,
            displayFormat: "",
            fetch: true,
            fetchOptions: {
              url: base_url + "user/countries/calling_codes",
              method: "GET",
            },
            info: "",
            label: "Get updates on WhatsApp",
            validations: [
              {
                type: "required",
                errorMessage: "WhatsApp mobile number is required",
              },
            ],
            dependentFields: null,
            customData: [
              {
                countryCode: "",
              },
            ],
          },
          {
            fieldId: "isWhatsappEnabled",
            fieldType: "switchButton",
            displayFormat: "",
            attributes: {
              required: true,
              notFormMember: false,
              width: "16%",
              isFieldVisible: true,
            },
            value: "",
            error: null,
            constraints: null,
            fetch: false,
            fetchOptions: null,
            validations: [
              {
                type: "required",
                errorMessage: "WhatsApp mobile number is required",
              },
            ],
            dependentFields: null,
          },
        ],
      },
      {
        fields: [
          {
            fieldId: "homeCountry",
            fieldType: "dropdown",
            label: "Nationality",
            info: "Select Nationality",
            // question: "Nationality",
            value: "",
            error: null,
            attributes: {
              placeholder: "Select Nationality",
              notFormMember: false,
              required: true,
              defaultError: "Nationality is required",
              width: "50%",
              isFieldVisible: true,
            },
            fetch: true,
            fetchOptions: {
              url: base_url + "user/nationalities",
              method: "GET",
              params: null,
            },
            validations: [
              {
                type: "required",
                errorMessage: "This Field is required",
              },
            ],
            constraints: null,
            dependentFields: null,
          },
          {
            fieldId: "city",
            fieldType: "dropdown",
            label: "City (As per Visa)",
            info: "Select City",
            // question: "City (As per Visa)",
            value: "",
            error: null,
            attributes: {
              placeholder: "Select City",
              notFormMember: false,
              required: true,
              defaultError: "City is required",
              maxItems: 8,
              isFieldVisible: true,
            },
            fetch: true,
            fetchOptions: {
              url: base_url + "user/cities",
              method: "GET",
              params: null,
            },
            validations: [
              {
                type: "required",
                errorMessage: "This field is required",
              },
            ],
            constraints: null,
            dependentFields: [],
          },
          {
            fieldId: "emiratesId",
            fieldType: "input",
            "label": "Emirates ID",
            info: "Emirates ID",
            displayFormat: "",
            value: "",
            error: null,
            fetch: false,
            fetchOptions: null,
            attributes: {
              type: "emiratesId",
              required: false,
              disabled: false,
              placeholder: "Emirates ID",
              width: "100%",
              isFieldVisible: true,
              isInternal: true,
              type: "number",
              maxlength: 18,
            },
            validations: [
              {
                "type": "required",
                "errorMessage": "Emirates ID is required"
              },
              {
                "type": "regex",
                "pattern": "^784\\d{4}\\d{7}\\d{1}",
                "errorMessage": "Emirates ID is invalid"
              },
              {
                "type": "emiratesId",
                "errorMessage": "Emirates ID is invalid1",
                "subType": "",
                "minDate": ""
              },
            ],
            dependencies: [
              {
                id: "dateOfBirth",
                value: null,
              },
            ],
            "constraints": {
              "equations": [
                {
                  "equation": "isInternalIp==true",
                  "keys": [
                    {
                      "type": "boolean",
                      "key": "isInternalIp"
                    }
                  ],
                  "id": "eq1"
                }
              ],
              "masterEquation": "eq1"
            },
            dependentFields: null,
          },
        ],
      },
    ],
    next: {
      label: "Next",
    },
  },
  1: {
    forms: [
      {
        fieldsType: "compound",
        fields: [
          {
            fieldId: "email",
            fieldType: "input",
            label: "Email",
            info: "Email",
            displayFormat: "",
            value: "",
            error: null,
            fetch: false,
            fetchOptions: null,
            attributes: {
              type: "email",
              required: true,
              disabled: false,
              placeholder: "Email",
              keyboardType: "email-address",
              width: "100%",
              isFieldVisible: true,
            },
            validations: [
              {
                type: "required",
                errorMessage: "Email is required",
              },
              {
                type: "regex",
                pattern:
                  '^(([^<>()[\\]\\.,;:\\s@"]+(\\.[^<>()[\\]\\.,;:\\s@"]+)*)|(".+"))@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\])|(([a-zA-Z\\-0-9]+\\.)+[a-zA-Z]{2,}))$',
                errorMessage: "Email is invalid",
              },
            ],
            constraints: null,
            dependentFields: null,
          },
          {
            fieldId: "mobileNumber",
            fieldType: "input",
            label: "Mobile Number",
            info: "mobile number",
            value: "",
            error: null,
            attributes: {
              type: "text",
              isCountryFixed: true,
              countryCode: "+971",
              required: true,
              disabled: true,
              placeholder: "Mobile Number",
              maxlength: 9,
              keyboardType: "phone-pad",
              width: "50%",
              isFieldVisible: true,
            },
            fetch: false,
            fetchOptions: null,
            validations: [],
            constraints: null,
            dependentFields: [],
          },
          {
            fieldId: "altMobileNumber",
            fieldType: "altMobile",
            value: "",
            error: null,
            attributes: {
              type: "text",
              required: true,
              disabled: false,
              placeholder: "",
              width: "83%",
              isFieldVisible: true,
            },
            constraints: null,
            displayFormat: "",
            fetch: true,
            fetchOptions: {
              url: base_url + "user/countries/calling_codes",
              method: "GET",
            },
            info: "",
            label: "Get updates on WhatsApp",
            validations: [
              {
                type: "required",
                errorMessage: "WhatsApp mobile number is required",
              },
            ],
            dependentFields: null,
            customData: [
              {
                countryCode: "",
              },
            ],
          },
          {
            fieldId: "isWhatsappEnabled",
            fieldType: "switchButton",
            displayFormat: "",
            attributes: {
              required: true,
              notFormMember: false,
              width: "16%",
              isFieldVisible: true,
            },
            value: "",
            error: null,
            constraints: null,
            fetch: false,
            fetchOptions: null,
            validations: [
              {
                type: "required",
                errorMessage: "WhatsApp mobile number is required",
              },
            ],
            dependentFields: null,
          },
        ],
      },
      {
        fields: [
          {
            fieldId: "homeCountry",
            fieldType: "dropdown",
            label: "Nationality",
            info: "Nationality",
            // question: "Nationality",
            value: "",
            error: null,
            attributes: {
              placeholder: "Select Nationality",
              notFormMember: false,
              required: true,
              defaultError: "Nationality is required",
              width: "50% form--container-flex",
              isFieldVisible: true,
            },
            fetch: true,
            fetchOptions: {
              url: base_url + "user/nationalities",
              method: "GET",
              params: null,
            },
            validations: [
              {
                type: "required",
                errorMessage: "Nationality is required",
              },
            ],
            constraints: null,
            dependentFields: null,
          },
          {
            fieldId: "dateOfBirth",
            fieldType: "date",
            label: "Date of Birth (DD/MM/YYYY)",
            info: "Date of Birth (DD/MM/YYYY)",
            displayFormat: "",
            attributes: {
              type: "text",
              required: true,
              disabled: false,
              placeholder: "DD/MM/YYYY",
              keyboardType: "number-pad",
              isFieldVisible: true,
              width: " form--container-flex",
              calendarName: "car--calander-in"
            },
            validations: [
              {
                type: "required",
                errorMessage: "Date of birth is required",
              },
              {
                type: "regex",
                pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                errorMessage: "Date of birth is invalid",
              },
              {
                type: "date",
                pattern: "DD/MM/YYYY",
                errorMessage: "Date of birth is invalid",
              },
              {
                type: "range",
                subType: "age",
                min: 18,
                max: 90,
                errorMessage: "Age should be between 18 to 90",
              },
            ],
            constraints: null,
            // dependentFields: null,
            dependentFields: [
              "uaeDrivingExperience",
              "lastClaim",
              "proofType",
            ],
          },
          {
            fieldId: "uaeDrivingExperience",
            fieldType: "dropdown",
            label: "UAE Driving Exp.",
            info: "UAE Driving Experience",
            // question: "UAE Driving Exp.",
            attributes: {
              placeholder: "Select UAE Driving Experience",
              notFormMember: false,
              required: true,
              defaultError: "UAE Driving Experience is required",
              maxItems: 10,
              isFieldVisible: true,
              width: " form--container-flex",
            },
            isSearchable: true,
            fetch: true,
            fetchOptions: {
              url: base_url + "user/uae_driving_experience/dateOfBirth",
              params: [
                {
                  id: "dateOfBirth",
                  value: null,
                },
              ],
              idKey: "id",
              valueKey: "name",
              async: false,
              method: "GET",
            },
            validations: [
              {
                type: "required",
                errorMessage: "UAE Driving Experience is required",
              },
            ],
            constraints: null,
            dependencies: [
              {
                id: "dateOfBirth",
                value: null,
              },
            ],
            // "dependsOn": ["dateOfBirth"],
            dependentFields: ["lastClaim", "proofType", "internationalDrivingExperience"],
          },
          {
            fieldId: "internationalDrivingExperience",
            fieldType: "dropdown",
            label: "International Driving Exp.",
            info: "International Driving Exp.",
            // question: "International Driving Exp.",
            attributes: {
              placeholder: "Select..",
              notFormMember: false,
              required: true,
              defaultError: "International Driving Experience is required",
              maxItems: 10,
              isFieldVisible: true,
              width: " form--container-flex"
            },
            isSearchable: true,
            fetch: true,
            fetchOptions: {
              url: base_url + "user/international_driving_experience",
              param: null,
              idKey: "id",
              valueKey: "name",
              async: false,
              method: "GET",
            },
            validations: [
              {
                type: "required",
                errorMessage: "International Driving Experience is required",
              },
            ],
            constraints: {
              equations: [
                {
                  equation:
                    "uaeDrivingExperience==0||uaeDrivingExperience==6",
                  keys: [
                    {
                      type: "number",
                      key: "uaeDrivingExperience",
                    }
                  ],
                  id: "eq1",
                },
              ],
              masterEquation: "eq1",
            },
          },
          {
            fieldId: "lastClaim",
            fieldType: "dropdown",
            dependentFields: ["proofType"],
            // label: "How many months without any Accident?",
            info: "How Many Years Without Claims?",
            // question: "How many months without any Accident?",
            attributes: {
              required: true,
              placeholder: "Select..",
              notFormMember: false,
              defaultError: "Years Without Claim is required",
              isFieldVisible: true,
              width: " form--container-flex"
            },
            validations: [
              {
                type: "required",
                errorMessage: "Years Without Claim is required",
              },
            ],
            isSearchable: true,
            fetch: true,
            fetchOptions: {
              url: base_url + "user/last_claim_made/uaeDrivingExperience?journeyType=10",
              params: [
                {
                  id: "uaeDrivingExperience",
                  value: null,
                },
              ],
              idKey: "id",
              valueKey: "name",
              async: false,
              method: "GET",
            },
            constraints: null,
            dependencies: [
              {
                id: "uaeDrivingExperience",
                value: null,
              }
            ],
          },
          {
            fieldId: "proofType",
            fieldType: "dropdown",
            // label: "Select Declaration Document Type?",
            info: "Select Declaration Document Type?",
            // question: "Do you have a No Claims Certificate from the insurer ?",
            attributes: {
              placeholder: "Select..",
              notFormMember: false,
              required: true,
              defaultError: "Proof type is required",
              maxItems: 10,
              isFieldVisible: true,
              width: " form--container-flex"
            },
            isSearchable: true,
            options: [
              {
                "name": "No-Claim letter",
                "id": 1,
              },
              {
                "name": "Self declaration form",
                "id": 2,
              },
            ],
            validations: [
              {
                type: "required",
                errorMessage: "Proof type is required",
              },
            ],
            constraints: {
              equations: [
                {
                  equation:
                    "lastClaim!=null&&lastClaim!=0&&!(noOfProofs==0&&isClaimMade==1)",
                  keys: [
                    {
                      type: "number",
                      key: "lastClaim",
                    },
                    {
                      type: "number",
                      key: "noOfProofs",
                    },
                    {
                      type: "number",
                      key: "isClaimMade",
                    }
                  ],
                  id: "eq1",
                },
              ],
              masterEquation: "eq1",
            },
            dependencies: [
              {
                id: "uaeDrivingExperience",
                value: null,
              },
              {
                id: "lastClaim",
                value: null,
              },
              {
                id: "isClaimMade",
                value: null,
              },
              {
                id: "noOfProofs",
                value: null,
              },
            ],
          },
        ],
      },
    ],
    next: {
      label: "Next",
    },
  },
};
export let EmploymentDetails = {
  7: {
    forms: [
      {
        fields: [
          {
            fieldId: "employmentType",
            fieldType: "radio",
            question: "Select Employment Type",
            fetch: true,
            error: null,
            fetchOptions: {
              url: base_url + "user/excluded_employment_types",
              method: "GET",
              params: null,
            },
            attributes: {
              required: true,
              disabled: false,
              type: "text",
              width: "59%",
              isFieldVisible: true,
            },
            constraints: null,
            validations: [
              {
                type: "required",
                errorMessage: "This field is required.",
              },
            ],
          },
          {
            fieldId: "landLineDD",
            fieldType: "radio",
            error: null,
            question: "Does your company have a landline?",
            attributes: {
              required: true,
              disabled: false,
              pattern: "altNumber",
              width: "83%",
              isFieldVisible: true,
              isInternal: true,
            },
            fieldDataTypeId: 2,
            validations: [
              {
                type: "required",
                errorMessage: "This field is required",
              },
            ],
            fetch: false,
            fetchOptions: null,
            options: [
              {
                id: 1,
                name: "YES",
              },
              {
                id: 0,
                name: "NO",
              },
            ],
            constraints: null,
          },
          {
            fieldId: "websiteDD",
            fieldType: "radio",
            error: null,
            question: "Does your company have a website?",
            attributes: {
              required: true,
              disabled: false,
              pattern: "altNumber",
              width: "83%",
              isFieldVisible: true,
              isInternal: true,
            },
            fieldDataTypeId: 2,
            validations: [
              {
                type: "required",
                errorMessage: "This field is required",
              },
            ],
            fetch: false,
            fetchOptions: null,
            options: [
              {
                id: 1,
                name: "YES",
              },
              {
                id: 0,
                name: "NO",
              },
            ],
            constraints: null,
          },
          {
            fieldId: "creditCardDesignationDD",
            fieldType: "search",
            question: "What is your designation?",
            oneTimeApiCall: true,
            error: null,
            attributes: {
              isFieldVisible: true,
              isInternal: true,
              placeholder: "Enter your Designation",
              required: true,
            },
            info: "Select your Designation",
            fieldDataTypeId: 2,
            fetch: true,
            fetchOptions: {
              url: base_url + "creditCards/professionType/34",
              method: "GET",
              params: null,
            },
            constraints: {
              equations: [
                {
                  equation: "isInternalIp==true",
                  keys: [
                    {
                      type: "boolean",
                      key: "isInternalIp",
                    },
                  ],
                  id: "eq1",
                },
              ],
              masterEquation: "eq1",
            },
            validations: [
              {
                type: "required",
                errorMessage: "This field is required",
              },
            ],
          },
        ],
      },
    ],
    next: {
      label: "Next",
    },
  },
  8: {
    forms: [
      {
        fields: [
          {
            fieldId: "employmentType",
            fieldType: "radio",
            question: "Select Employment Type",
            fetch: true,
            error: null,
            fetchOptions: {
              url: base_url + "user/excluded_employment_types",
              method: "GET",
              params: null,
            },
            attributes: {
              required: true,
              disabled: false,
              type: "text",
              width: "59%",
              isFieldVisible: true,
            },
            constraints: null,
            validations: [
              {
                type: "required",
                errorMessage: "This field is required.",
              },
            ],
          },
          {
            fieldId: "landLineDD",
            fieldType: "radio",
            error: null,
            question: "Does your company have a landline?",
            attributes: {
              required: true,
              disabled: false,
              pattern: "altNumber",
              width: "83%",
              isFieldVisible: true,
              isInternal: true,
            },
            fieldDataTypeId: 2,
            validations: [
              {
                type: "required",
                errorMessage: "This field is required",
              },
            ],
            fetch: false,
            fetchOptions: null,
            options: [
              {
                id: 1,
                name: "YES",
              },
              {
                id: 0,
                name: "NO",
              },
            ],
            constraints: null,
          },
          {
            fieldId: "websiteDD",
            fieldType: "radio",
            error: null,
            question: "Does your company have a website?",
            attributes: {
              required: true,
              disabled: false,
              pattern: "altNumber",
              width: "83%",
              isFieldVisible: true,
              isInternal: true,
            },
            fieldDataTypeId: 2,
            validations: [
              {
                type: "required",
                errorMessage: "This field is required",
              },
            ],
            fetch: false,
            fetchOptions: null,
            options: [
              {
                id: 1,
                name: "YES",
              },
              {
                id: 0,
                name: "NO",
              },
            ],
            constraints: null,
          },
          {
            fieldId: "creditCardDesignationDD",
            fieldType: "search",
            question: "What is your designation?",
            oneTimeApiCall: true,
            error: null,
            attributes: {
              isFieldVisible: true,
              isInternal: true,
              placeholder: "Enter your Designation",
              required: true,
            },
            info: "Select your Designation",
            fieldDataTypeId: 2,
            fetch: true,
            fetchOptions: {
              url: base_url + "creditCards/professionType/34",
              method: "GET",
              params: null,
            },
            constraints: {
              equations: [
                {
                  equation: "isInternalIp==true",
                  keys: [
                    {
                      type: "boolean",
                      key: "isInternalIp",
                    },
                  ],
                  id: "eq1",
                },
              ],
              masterEquation: "eq1",
            },
            validations: [
              {
                type: "required",
                errorMessage: "This field is required",
              },
            ],
          },
        ],
      },
    ],
    next: {
      label: "Next",
    },
  },
};

export let CarDetails = {
  1: {
    forms: [
      {
        fields: [
          {
            fieldId: "chassisNumber",
            fieldType: "input",
            label: "Chassis Number",
            info: "Chassis Number",
            attributes: {
              placeholder: "Chassis Number",
              notFormMember: false,
              required: true,
              defaultError: "Chassis Number Invalid",
              width: "100%",
              maxlength: 17,
              isFieldVisible: true,
            },
            isSearchable: true,
            fetch: false,
            constraints: null,
            fetchAfterUpdate: {
              url: base_url + "user/get_vehicle_details/e_data/chassis",
              method: 'POST',
              type: 'docReader',
              params: ["chassisNumber"]
            },
            validations: [
              {
                type: "required",
                errorMessage: "Chassis Number is required",
              },
              {
                type: "regex",
                pattern:
                  "^(?=.*[A-HJ-NPR-Za-hj-npr-z])(?=.*[0-9])[A-HJ-NPR-Za-hj-npr-z0-9]{12}[0-9]{5}$",
                errorMessage: "Please enter valid Chassis Number",
              },
            ],
          },
          {
            fieldId: "buyingFor",
            fieldType: "dropdown",
            label: "Buying Car Insurance for",
            info: "Buying Car Insurance for",
            // question: "Model Year",
            attributes: {
              required: true,
              disabled: false,
              readonly: true,
              placeholder: "Select",
              notFormMember: false,
              defaultError: "Type is required",
              isFieldVisible: true,
              width: " form--container-flex"
            },
            validations: [
              {
                type: "required",
                errorMessage: "Type is required",
              },
              {
                type: "modelYear",
                subType: 2,
                pattern: "modelYear!=${CURRENT_YEAR}&&modelYear!=(${CURRENT_YEAR}+1)&&modelYear!=(${CURRENT_YEAR}-1)",
                errorMessage: "Sorry, below model year doesn't match the criteria for 'buying a new car'.",
              },
            ],
            dependentFields: ["registrationYear", "industryTypeDD"],
            dependencies: [
              {
                id: "modelYear",
                value: null,
              },
            ],
            constraints: null,
            isSearchable: true,
            "options": [
              {
                "name": "A car I already own",
                "id": 3,
                "payloadFields": {
                  "isBrandNew": 0,
                  "isSecondHand": 0,
                  "is_company_owned_vehicle": 0
                }
              },
              {
                "name": "A used car I'll buy",
                "id": 1,
                "payloadFields": {
                  "isBrandNew": 0,
                  "isSecondHand": 1,
                  "is_company_owned_vehicle": 0
                }
              },
              {
                "name": "A new car I'll buy",
                "id": 2,
                "payloadFields": {
                  "isBrandNew": 1,
                  "isSecondHand": 0,
                  "is_company_owned_vehicle": 0
                }
              },
              {
                "name": "A company car I own",
                "id": 4,
                "payloadFields": {
                  "isBrandNew": 0,
                  "isSecondHand": 0,
                  "is_company_owned_vehicle": 1
                }
              }
            ],
          },
          {
            fieldId: "industryTypeDD",
            fieldType: "dropdown",
            label: "Industry Type",
            info: "Industry Type",
            attributes: {
              required: true,
              disabled: false,
              readonly: true,
              placeholder: "Select Industry Type",
              notFormMember: false,
              defaultError: "Industry Type is required",
              isFieldVisible: true,
              width: " form--container-flex"
            },
            validations: [
              {
                type: "required",
                errorMessage: "Industry Type is required",
              },
            ],
            constraints: {
              equations: [
                {
                  equation: "buyingFor==4",
                  keys: [
                    {
                      type: "number",
                      key: "buyingFor",
                    },
                  ],
                  id: "eq1",
                },
              ],
              masterEquation: "eq1",
            },
            dependencies: [
              {
                id: "buyingFor",
                value: null,
              }
            ],
            isSearchable: true,
            fetch: true,
            fetchOptions: {
              url: base_url + "user/business_types",
              params: null,
              idKey: "id",
              valueKey: "name",
              async: false,
              method: 'GET'
            },
          },
          {
            fieldId: "modelYear",
            fieldType: "dropdown",
            label: "Model Year",
            info: "Model Year",
            // question: "Model Year",
            attributes: {
              required: true,
              disabled: false,
              readonly: true,
              placeholder: "Select Model Year",
              notFormMember: false,
              defaultError: "Model Year is required",
              isFieldVisible: true,
              width: " form--container-flex"
            },
            validations: [
              {
                type: "required",
                errorMessage: "Model Year is required",
              },
            ],
            dependentFields: ["makeId", "modelId", "variantId", "isBrandNew", "registrationYear", "buyingFor"],
            constraints: null,
            isSearchable: true,
            fetch: true,
            fetchOptions: {
              url: base_url + "user/model_years",
              params: null,
              idKey: "id",
              valueKey: "name",
              async: false,
              method: 'GET'
            },
          },
          {
            fieldId: "makeId",
            fieldType: "dropdown",
            label: "Car Make",
            info: "Car Make",
            // question: "Car Make",
            attributes: {
              required: true,
              placeholder: "Select Make",
              disabled: false,
              readonly: true,
              notFormMember: false,
              defaultError: "Make is required",
              isFieldVisible: true,
              width: " form--container-flex"
            },
            dependentFields: ["modelId", "variantId"],
            dependencies: [
              {
                id: "modelYear",
                value: null,
              },
            ],
            validations: [
              {
                type: "required",
                errorMessage: "Make is required",
              },
            ],
            // dependsOn: ["modelYear"],
            constraints: null,
            isSearchable: true,
            fetch: true,
            fetchOptions: {
              url: base_url + "user/carmakes/modelYear",
              params: [{
                id: "modelYear",
                value: null
              }],
              idKey: "id",
              valueKey: "name",
              async: false,
              method: 'GET'
            },
          },
          {
            fieldId: "modelId",
            fieldType: "dropdown",
            label: "Car Model",
            info: "Car Model",
            // question: "Car Model",
            attributes: {
              required: true,
              placeholder: "Select Model",
              disabled: false,
              readonly: true,
              notFormMember: false,
              defaultError: "Model is required",
              isFieldVisible: true,
              width: " form--container-flex"
            },
            validations: [
              {
                type: "required",
                errorMessage: "Model is required",
              },
            ],
            constraints: null,
            isSearchable: true,
            fetch: true,
            // dependsOn: ["modelYear", "makeId"],
            dependentFields: ["variantId"],
            dependencies: [
              {
                id: "modelYear",
                value: null,
              },
              {
                id: "makeId",
                value: null,
              },
            ],
            fetchOptions: {
              url: base_url + "user/carmodels/modelYear/makeId",
              params: [{
                id: "modelYear",
                value: null,
              },
                {
                  id: "makeId",
                  value: null,
                }
              ],
              idKey: "id",
              valueKey: "name",
              async: false,
              method: 'GET'
            },
          },
          {
            fieldId: "variantId",
            fieldType: "dropdown",
            label: "Car Variant",
            info: "Car Variant",
            // question: "Car Variant",
            attributes: {
              required: true,
              placeholder: "Select Variant",
              notFormMember: false,
              defaultError: "Variant is required",
              isFieldVisible: true,
              width: " form--container-flex",
            },
            validations: [
              {
                type: "required",
                errorMessage: "Variant is required",
              },
            ],
            // dependsOn: ["modelYear", "makeId", "modelId"],
            dependencies: [
              {
                id: "modelYear",
                value: null,
              },
              {
                id: "makeId",
                value: null,
              },
              {
                id: "modelId",
                value: null,
              },
            ],
            constraints: null,
            isSearchable: true,
            fetch: true,
            fetchOptions: {
              url: base_url + "user/carvariants/modelYear/makeId/modelId",
              params: [{
                id: "modelYear",
                value: null,
              },
                {
                  id: "makeId",
                  value: null,
                },
                {
                  id: "modelId",
                  value: null,
                }],
              idKey: "id",
              valueKey: "name",
              async: false,
              method: 'GET'
            },
          },

          {
            fieldId: "isModified",
            fieldType: "dropdown",
            label: "What is Your Vehicle's Specification?",
            info: "What is Your Vehicle's Specification?",
            // question: "What is Your Vehicle's Specification?",
            // info: "Cars built for the GCC are made specially to withstand the hot and dusty environment. Only select 'No' if the car was imported privately or has been modified after sale. This can affect the number of quotes you get!",
            attributes: {
              required: true,
              placeholder: "Select Gcc Spec/Non-Gcc Spec/Modified",
              notFormMember: false,
              defaultError: "Required",
              isFieldVisible: true,
              width: " form--container-flex",
            },
            validations: [
              {
                type: "required",
                errorMessage: "Vehicle's Specification required",
              },
            ],
            isSearchable: true,
            fetch: true,
            fetchOptions: {
              url: base_url + "user/gcc_specs_options",
              params: null,
              idKey: "id",
              valueKey: "name",
              async: false,
              method: 'GET'
            },
            constraints: null,
          },
          {
            "fieldId": "registrationYear",
            "trackingId": "registrationYear",
            "fieldType": "dropdown",
            "label": "Car Registration Year",
            "info": "Car Registration Year",
            // "question": "First Registration Year",
            "attributes": {
              "required": true,
              "placeholder": "Select...",
              "notFormMember": false,
              "defaultError": "Car Registration Year is required",
              isFieldVisible: true,
              width: " form--container-flex",
            },
            "validations": [
              {
                "type": "required",
                "errorMessage": "Car Registration Year is required"
              }
            ],
            "constraints": {
              "equations": [
                {
                  "equation": "isBrandNew==0||isBrandNew==null",
                  "keys": [
                    {
                      "type": "number",
                      "key": "isBrandNew"
                    }
                  ],
                  "id": "eq1"
                }
              ],
              "masterEquation": "eq1"
            },
            "isSearchable": true,
            "fetch": true,
            fetchOptions: {
              url: base_url + "user/registration_years/modelYear",
              params: [{
                id: "modelYear",
                value: null
              }],
              idKey: "id",
              valueKey: "name",
              async: false,
              method: 'GET'
            },
            dependencies: [
              {
                id: "modelYear",
                value: null,
              },
              {
                id: "isBrandNew",
                value: null,
              },
              {
                id: "buyingFor",
                value: null,
              },
            ],
          },
          {
            fieldId: "carTypeId",
            fieldType: "dropdown",
            label: "Car Body Type",
            info: "Car Body Type",
            // question: "Car Body Type",
            attributes: {
              placeholder: "Select Car Type",
              notFormMember: false,
              required: true,
              defaultError: "Car Type is required",
              maxItems: 10,
              isComparison: true,
              disabled: false,
              isFieldVisible: true,
              width: " form--container-flex",
            },
            isSearchable: true,
            fetch: true,
            fetchOptions: {
              url: base_url + "user/car_types",
              params: null,
              idKey: "id",
              valueKey: "name",
              async: false,
              method: 'GET'
            },
            validations: [
              {
                type: "required",
                errorMessage: "Car Type is required",
              },
            ],
            constraints: null,
          },
          {
            fieldId: "registrationCity",
            fieldType: "dropdown",
            label: "Where do you want to register your car?",
            info: "Where do you want to register your car?",
            // question: "Policy Details",
            lineBreak: true,
            attributes: {
              placeholder: "Select Registration City",
              notFormMember: false,
              required: true,
              defaultError: "Registration city is required",
              maxItems: 8,
              isFieldVisible: true,
              width: " form--container-flex",
            },
            isSearchable: true,
            fetch: true,
            fetchOptions: {
              url: base_url + "user/cities",
              params: null,
              idKey: "id",
              valueKey: "name",
              async: false,
              method: 'GET'
            },
            validations: [
              {
                type: "required",
                errorMessage: "Registration city is required",
              },
            ],
            constraints: null,
          },

          {
            fieldId: "isPreviousPolicyExpired",
            fieldType: "dropdown",
            label: "Has your Previous Policy Expired?",
            info: "Has your Previous Policy Expired?",
            attributes: {
              required: true,
              placeholder: "Select Yes/No",
              notFormMember: false,
              defaultError: "Required",
              width: " form--container-flex",
            },
            validations: [
              {
                type: "required",
                errorMessage: "Previous Policy Expired is required",
              },
            ],
            isSearchable: true,
            fetch: true,
            fetchOptions: {
              url: base_url + "user/radio_options",
              params: null,
              idKey: "id",
              valueKey: "name",
              async: false,
              method: 'GET'
            },
            constraints: {
              equations: [
                {
                  equation: "isBrandNew!=1",
                  keys: [
                    {
                      type: "number",
                      key: "isBrandNew",
                    },
                  ],
                  id: "eq1",
                },
              ],
              masterEquation: "eq1",
            },
            dependencies: [
              {
                id: "isBrandNew",
                value: null,
              }
            ]
          },
          {
            fieldId: "previousInsurer",
            fieldType: "dropdown",
            label: "Previous Insurer",
            info: "Previous Insurer",
            // question: "Previous Insurer",
            attributes: {
              required: true,
              placeholder: "Select Previous Insurer",
              notFormMember: false,
              defaultError: "Previous Insurer is required",
              isFieldVisible: true,
              width: " form--container-flex",
            },
            validations: [
              {
                type: "required",
                errorMessage: "Previous Insurer is required",
              },
            ],
            constraints: {
              equations: [
                {
                  equation: "(isBrandNew!=1&&isSecondHand!=1)",
                  keys: [
                    {
                      type: "number",
                      key: "isBrandNew",
                    },
                    {
                      type: "number",
                      key: "isSecondHand",
                    },
                  ],
                  id: "eq1",
                },
              ],
              masterEquation: "eq1",
            },
            isSearchable: true,
            fetch: true,
            fetchOptions: {
              url: base_url + "car/insurers",
              params: [],
              idKey: "id",
              valueKey: "name",
              async: false,
              method: 'GET'
            },
            dependencies: [
              {
                id: "isBrandNew",
                value: null,
              },
              {
                id: "isSecondHand",
                value: null,
              }
            ]
          },
          {
            fieldId: "previousPolicyType",
            fieldType: "dropdown",
            label: "Previous policy type",
            info: "Previous policy type",
            // question: "Previous policy type",
            attributes: {
              placeholder: "Select previous policy type",
              notFormMember: false,
              required: true,
              defaultError: "Previous policy type is required",
              maxItems: 10,
              isFieldVisible: true,
              width: " form--container-flex",
            },
            isSearchable: true,
            fetch: true,
            fetchOptions: {
              url: base_url + "car/repair_types/0",
              params: [],
              idKey: "id",
              valueKey: "name",
              async: false,
              method: 'GET'
            },
            validations: [
              {
                type: "required",
                errorMessage: "Previous policy type is required",
              },
            ],
            constraints: {
              equations: [
                {
                  equation: "isBrandNew!=1",
                  keys: [
                    {
                      type: "number",
                      key: "isBrandNew",
                    },
                  ],
                  id: "eq1",
                },
              ],
              masterEquation: "eq1",
            },
            dependencies: [
              {
                id: "isBrandNew",
                value: null,
              }
            ]
          },
          {
            fieldId: "previousPolicyExpiryDate",
            fieldType: "date",
            label: "Previous Policy Expiry Date (DD/MM/YYYY)",
            info: "Previous Policy Expiry Date",
            displayFormat: "",
            attributes: {
              type: "text",
              required: true,
              disabled: false,
              placeholder: "DD/MM/YYYY",
              isFieldVisible: true,
              width: " form--container-flex",
              calendarName: "car--calander-in"
            },
            validations: [
              {
                type: "required",
                errorMessage: "Previous Policy Expiry Date is required",
              },
              {
                type: "regex",
                pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                errorMessage: "Previous Policy Expiry Date is invalid",
              },
              {
                type: "date",
                pattern: "DD/MM/YYYY",
                errorMessage: "Previous Policy Expiry Date is invalid",
              },
            ],
            constraints: null,
          },
          {
            fieldId: "newPolicyStartDate",
            fieldType: "date",
            label: "When do you want to register your car? (DD/MM/YYYY)",
            info: "When do you want to register your car? (DD/MM/YYYY)",
            displayFormat: "",
            attributes: {
              type: "text",
              required: true,
              disabled: false,
              placeholder: "DD/MM/YYYY",
              isFieldVisible: true,
              width: " form--container-flex",
              calendarName: "car--calander-in"
            },
            dependencies: [
              {
                id: "drivingLicenseExpiryDate",
                value: null,
              }
            ],
            validations: [
              {
                type: "required",
                errorMessage: "This is required",
              },
              {
                type: "regex",
                pattern: "^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}",
                errorMessage: "Please enter a valid format",
              },
              {
                type: "date",
                pattern: "DD/MM/YYYY",
                errorMessage: "Please enter a valid format",
              },
              {
                type: "range",
                subType: "date",
                min: "CURRENT_DATE",
                max: `${moment().add(90, "days").format("DD/MM/YYYY")}`,
                errorMessage: "Enter date less than 90 days from today",
              },
              {
                type: "range",
                subType: "date",
                setMaxWith: 'drivingLicenseExpiryDate',
                min: "CURRENT_DATE",
                max: null,
                errorMessage: "Enter date within drivingLicenseExpiryDate from today",
              },
            ],
            constraints: null,
          },

        ],
      },
    ],
    next: {
      label: "Update",
    },
  },
};
