import Configs from "../../../../../api/Configs";

const base_url = `${Configs.BASE_URL}/`;

export let investmentPersonalDetails = {
    forms: [
      {
        fieldsType: "compound",
        fields: [
          {
            fieldId: "name",
            fieldType: "input",
            label: "Your Name",
            info: "your name",
            displayFormat: "",
            value: "",
            error: null,
            fetch: false,
            fetchOptions: null,
            attributes: {
              type: "text",
              required: true,
              disabled: false,
              placeholder: "Your Name",
              keyboardType: "default",
              width: "100%",
              isFieldVisible: true,
            },
            validations: [
              {
                type: "required",
                errorMessage: "Name is required"
              },
              {
                type: "regex",
                pattern: "^[a-zA-Z]+(\\s{0,1}[a-zA-Z ])*$",
                errorMessage: "Name is invalid"
              }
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
           fieldId: "dateOfBirth",
            fieldType: "dateOfBirth",
            label: "Date of Birth",
            info: "Date of Birth",
            displayFormat: "",
            attributes: {
              type: "text",
              required: true,
              disabled: false,
              placeholder: "DD/MM/YYYY",
              keyboardType: "number-pad",
              isFieldVisible: true,
              width: "100%",
              calendarName: "car--calander-in",
              calenderProps: {
                  "maxDetail": "month",
                  "defaultView": "decade"
              }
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
            fieldId: "income",
            fieldType: "input",
            // question: "Monthly Income (AED)",
            info: "Enter your Income",
            label: "Monthly Income (AED)",
            value: "",
            error: null,
            autoComplete: true,
            attributes: {
              pattern: "d{0,6}",
              type: "number",
              maxlength: 6,
                width: "100%",
              isFieldVisible: true,
              required: true,
            },
            fetch: false,
            fetchOptions: null,
            validations: [
              {
                type: "required",
                message: "This field is required",
              },
              {
                type: "regex",
                pattern: "^(?!0+$)\\d{3,7}$",
                errorMessage:
                  "Monthly income should be between 1000 to 100,000",
              },
              {
                  type: "range",
                  subType: "number",
                  min: 1000,
                  max: 100000,
                  errorMessage: "Monthly income should be between 1000 to 100,000"
              }
            ],
            dependentFields: [],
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
              width: "100%",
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
    ],
    next: {
      label: "Update",
    },
  }