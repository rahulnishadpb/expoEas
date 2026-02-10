import moment from 'moment';
import Configs from '../../../../../api/Configs';

const base_url = `${Configs.BASE_URL}/`;

// CAR_INSURANCE //

export let PersonalDetails = {
  forms: [
    {
      // fieldsType: "compound",
      fields: [
        {
          fieldId: 'name',
          fieldType: 'input',
          label: 'Your Name',
          info: 'your name',
          displayFormat: '',
          value: '',
          error: null,
          fetch: false,
          fetchOptions: null,
          attributes: {
            type: 'text',
            required: true,
            disabled: false,
            placeholder: 'Your Name',
            keyboardType: 'default',
            width: '100%',
            isFieldVisible: true,
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'Name is required',
            },
            {
              type: 'regex',
              pattern: '^[a-zA-Z]+(\\s{0,1}[a-zA-Z ])*$',
              errorMessage: 'Name is invalid',
            },
          ],
          constraints: null,
          dependentFields: null,
        },
        {
          fieldId: 'email',
          fieldType: 'input',
          label: 'Email',
          info: 'Email',
          displayFormat: '',
          value: '',
          error: null,
          fetch: false,
          fetchOptions: null,
          attributes: {
            type: 'email',
            required: true,
            disabled: false,
            placeholder: 'Email',
            keyboardType: 'email-address',
            width: '100%',
            isFieldVisible: true,
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'Email is required',
            },
            {
              type: 'regex',
              pattern:
                '^(([^<>()[\\]\\.,;:\\s@"]+(\\.[^<>()[\\]\\.,;:\\s@"]+)*)|(".+"))@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\])|(([a-zA-Z\\-0-9]+\\.)+[a-zA-Z]{2,}))$',
              errorMessage: 'Email is invalid',
            },
          ],
          constraints: null,
          dependentFields: null,
        },
        {
          fieldId: 'mobileNumber',
          fieldType: 'input',
          label: 'Mobile Number',
          info: 'mobile number',
          value: '',
          error: null,
          attributes: {
            type: 'text',
            isCountryFixed: true,
            countryCode: '+971',
            required: true,
            disabled: true,
            placeholder: 'Mobile Number',
            maxlength: 9,
            keyboardType: 'phone-pad',
            width: '100%',
            isFieldVisible: true,
          },
          fetch: false,
          fetchOptions: null,
          validations: [],
          constraints: null,
          dependentFields: [],
        },
        {
          fieldId: 'altMobileNumber',
          fieldType: 'altMobile',
          value: '',
          error: null,
          attributes: {
            type: 'text',
            required: true,
            disabled: false,
            placeholder: '',
            width: '83%',
            isFieldVisible: true,
          },
          constraints: null,
          displayFormat: '',
          fetch: true,
          fetchOptions: {
            url: base_url + 'user/countries/calling_codes',
            method: 'GET',
          },
          info: '',
          label: 'Get updates on WhatsApp',
          validations: [
            {
              type: 'required',
              errorMessage: 'WhatsApp mobile number is required',
            },
          ],
          dependentFields: null,
          customData: [
            {
              countryCode: '971',
            },
          ],
        },
        {
          fieldId: 'isWhatsappEnabled',
          fieldType: 'switchButton',
          displayFormat: '',
          attributes: {
            required: true,
            notFormMember: false,
            width: '16%',
            isFieldVisible: true,
          },
          value: '',
          error: null,
          constraints: null,
          fetch: false,
          fetchOptions: null,
          validations: [
            {
              type: 'required',
              errorMessage: 'WhatsApp mobile number is required',
            },
          ],
          dependentFields: null,
        },
        {
          fieldId: 'homeCountry',
          fieldType: 'dropdown',
          label: 'Nationality',
          info: 'Nationality',
          // question: "Nationality",
          value: '',
          error: null,
          attributes: {
            placeholder: 'Select Nationality',
            notFormMember: false,
            required: true,
            defaultError: 'Nationality is required',
            width: '100%',
            isFieldVisible: true,
          },
          fetch: true,
          fetchOptions: {
            url: base_url + 'user/nationalities',
            method: 'GET',
            params: null,
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'Nationality is required',
            },
          ],
          constraints: null,
          dependentFields: null,
        },
        {
          fieldId: 'dateOfBirth',
          fieldType: 'date',
          label: 'Date of Birth (DD/MM/YYYY)',
          info: 'Date of Birth (DD/MM/YYYY)',
          displayFormat: '',
          fetch: false,
          attributes: {
            type: 'text',
            required: true,
            disabled: false,
            placeholder: 'DD/MM/YYYY',
            keyboardType: 'number-pad',
            isFieldVisible: true,
            width: '100%',
            calendarName: 'car--calander-in',
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'Date of birth is required',
            },
            {
              type: 'regex',
              pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
              errorMessage: 'Date of birth is invalid',
            },
            {
              type: 'date',
              pattern: 'DD/MM/YYYY',
              errorMessage: 'Date of birth is invalid',
            },
            {
              type: 'range',
              subType: 'age',
              min: 18,
              max: 90,
              errorMessage: 'Age should be between 18 to 90',
            },
          ],
          constraints: null,
          // dependentFields: null,
          dependentFields: ['uaeDrivingExperience', 'lastClaim', 'proofType'],
        },
        {
          fieldId: 'uaeDrivingExperience',
          fieldType: 'dropdown',
          label: 'UAE Driving Exp.',
          info: 'UAE Driving Experience',
          // question: "UAE Driving Exp.",
          attributes: {
            placeholder: 'Select UAE Driving Experience',
            notFormMember: false,
            required: true,
            defaultError: 'UAE Driving Experience is required',
            maxItems: 10,
            isFieldVisible: true,
            width: '100%',
          },
          isSearchable: true,
          fetch: true,
          fetchOptions: {
            url: base_url + 'user/uae_driving_experience/dateOfBirth',
            params: [
              {
                id: 'dateOfBirth',
                value: null,
              },
            ],
            idKey: 'id',
            valueKey: 'name',
            async: false,
            method: 'GET',
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'UAE Driving Experience is required',
            },
          ],
          constraints: null,
          dependencies: [
            {
              id: 'dateOfBirth',
              value: null,
            },
          ],
          // "dependsOn": ["dateOfBirth"],
          dependentFields: [
            'lastClaim',
            'proofType',
            'internationalDrivingExperience',
          ],
        },
        {
          fieldId: 'internationalDrivingExperience',
          fieldType: 'dropdown',
          label: 'International Driving Exp.',
          info: 'International Driving Exp.',
          // question: "International Driving Exp.",
          attributes: {
            placeholder: 'Select..',
            notFormMember: false,
            required: true,
            disabled: false,
            defaultError: 'International Driving Experience is required',
            maxItems: 10,
            isFieldVisible: true,
            width: '100%',
          },
          isSearchable: true,
          fetch: true,
          fetchOptions: {
            url: base_url + 'user/international_driving_experience',
            param: null,
            idKey: 'id',
            valueKey: 'name',
            async: false,
            method: 'GET',
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'International Driving Experience is required',
            },
          ],
          constraints: null,
        },
        {
          fieldId: 'isCompanyOwnedVehicle',
          fieldType: 'dropdown',
          label: 'Are you using a company vehicle for personal use?',
          info: 'Select yes/no',
          attributes: {
            required: false,
            placeholder: 'Select yes/no',
            notFormMember: false,
            defaultError: 'Required',
          },
          validations: null,
          isSearchable: true,
          fetch: true,
          fetchOptions: {
            url: base_url + 'user/radio_options',
            param: null,
            idKey: 'id',
            valueKey: 'name',
            async: false,
            method: 'GET',
          },
          constraints: null,
        },
        {
          fieldId: 'drivingLiscenceIssueDate',
          fieldType: 'date',
          label: 'UAE Driving License Issue Date (DD/MM/YYYY)',
          // info: "UAE Driving License Issue Date",
          displayFormat: '',
          attributes: {
            type: 'text',
            required: false,
            disabled: false,
            placeholder: 'DD/MM/YYYY',
          },
          validations: [
            {
              type: 'regex',
              pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
              errorMessage: 'UAE Driving License Issue Date is invalid',
            },
            {
              type: 'date',
              pattern: 'DD/MM/YYYY',
              errorMessage: 'UAE Driving License Issue Date is invalid',
            },
          ],
          constraints: null,
        },
      ],
    },
  ],
  next: {
    label: 'Update',
  },
};

export let VehicleDetails = {
  forms: [
    {
      fields: [
        {
          fieldId: 'modelYear',
          fieldType: 'dropdown',
          label: 'Model Year',
          info: 'Model Year',
          // question: "Model Year",
          attributes: {
            required: true,
            disabled: true,
            readonly: true,
            placeholder: 'Select Model Year',
            notFormMember: false,
            defaultError: 'Model Year is required',
            isFieldVisible: true,
            width: '100%',
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'Model Year is required',
            },
          ],
          dependentFields: [
            'makeId',
            'modelId',
            'variantId',
            'isBrandNew',
            'registrationYear',
            'buyingFor',
          ],
          constraints: null,
          isSearchable: true,
          fetch: true,
          fetchOptions: {
            url: base_url + 'user/model_years',
            params: null,
            idKey: 'id',
            valueKey: 'name',
            async: false,
            method: 'GET',
          },
        },
        {
          fieldId: 'makeId',
          fieldType: 'dropdown',
          label: 'Car Make',
          info: 'Car Make',
          // question: "Car Make",
          attributes: {
            required: true,
            placeholder: 'Select Make',
            disabled: true,
            readonly: true,
            notFormMember: false,
            defaultError: 'Make is required',
            isFieldVisible: true,
            width: '100%',
          },
          dependentFields: ['modelId', 'variantId'],
          dependencies: [
            {
              id: 'modelYear',
              value: null,
            },
          ],
          validations: [
            {
              type: 'required',
              errorMessage: 'Make is required',
            },
          ],
          // dependsOn: ["modelYear"],
          constraints: null,
          isSearchable: true,
          fetch: true,
          fetchOptions: {
            url: base_url + 'user/carmakes/modelYear',
            params: [
              {
                id: 'modelYear',
                value: null,
              },
            ],
            idKey: 'id',
            valueKey: 'name',
            async: false,
            method: 'GET',
          },
        },
        {
          fieldId: 'modelId',
          fieldType: 'dropdown',
          label: 'Car Model',
          info: 'Car Model',
          // question: "Car Model",
          attributes: {
            required: true,
            placeholder: 'Select Model',
            disabled: true,
            readonly: true,
            notFormMember: false,
            defaultError: 'Model is required',
            isFieldVisible: true,
            width: '100%',
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'Model is required',
            },
          ],
          constraints: null,
          isSearchable: true,
          fetch: true,
          // dependsOn: ["modelYear", "makeId"],
          dependentFields: ['variantId'],
          dependencies: [
            {
              id: 'modelYear',
              value: null,
            },
            {
              id: 'makeId',
              value: null,
            },
          ],
          fetchOptions: {
            url: base_url + 'user/carmodels/modelYear/makeId',
            params: [
              {
                id: 'modelYear',
                value: null,
              },
              {
                id: 'makeId',
                value: null,
              },
            ],
            idKey: 'id',
            valueKey: 'name',
            async: false,
            method: 'GET',
          },
        },
        {
          fieldId: 'variantId',
          fieldType: 'dropdown',
          label: 'Car Variant',
          info: 'Car Variant',
          // question: "Car Variant",
          attributes: {
            required: true,
            placeholder: 'Select Variant',
            notFormMember: false,
            disabled: false,
            defaultError: 'Variant is required',
            isFieldVisible: true,
            width: '100%',
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'Variant is required',
            },
          ],
          // dependsOn: ["modelYear", "makeId", "modelId"],
          dependencies: [
            {
              id: 'modelYear',
              value: null,
            },
            {
              id: 'makeId',
              value: null,
            },
            {
              id: 'modelId',
              value: null,
            },
          ],
          constraints: null,
          isSearchable: true,
          fetch: true,
          fetchOptions: {
            url: base_url + 'user/carvariants/modelYear/makeId/modelId',
            params: [
              {
                id: 'modelYear',
                value: null,
              },
              {
                id: 'makeId',
                value: null,
              },
              {
                id: 'modelId',
                value: null,
              },
            ],
            idKey: 'id',
            valueKey: 'name',
            async: false,
            method: 'GET',
          },
        },
        {
          fieldId: 'registrationDate',
          fieldType: 'date',
          label: 'Registration Date',
          info: 'Registration Date',
          displayFormat: '',
          fetch: false,
          attributes: {
            type: 'text',
            required: true,
            disabled: false,
            placeholder: 'DD/MM/YYYY',
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'Registration Date is required',
            },
            {
              type: 'date',
              pattern: 'DD/MM/YYYY',
              errorMessage: 'Registration Date is invalid',
            },
          ],
          defaultError: 'Registration Date is required',
          constraints: null,
        },
        {
          fieldId: 'isClaimMade',
          fieldType: 'dropdown',
          dependentFields: ['proofType'],
          // dependsOn: ["uaeDrivingExperience"],
          dependencies: [
            {
              id: 'uaeDrivingExperience',
              value: null,
            },
          ],
          label: 'How many months without any Accident?',
          info: 'Select months without any Accident',
          attributes: {
            required: true,
            placeholder: 'Select months without any Accident',
            notFormMember: false,
            defaultError: 'Claim Made is required',
            width: '100%',
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'Claim Made is required',
            },
          ],
          isSearchable: true,
          fetch: true,
          fetchOptions: {
            url: base_url + 'user/last_claim_made/uaeDrivingExperience',
            params: [
              {
                id: 'uaeDrivingExperience',
                value: null,
              },
            ],
            idKey: 'id',
            valueKey: 'name',
            async: false,
            method: 'GET',
          },
          constraints: {
            equations: [
              {
                equation: '(isBrandNew!=1  || haveOtherVehicle==1)',
                keys: [
                  {
                    type: 'number',
                    key: 'isBrandNew',
                  },
                  {
                    type: 'number',
                    key: 'haveOtherVehicle',
                  },
                ],
                id: 'eq1',
              },
            ],
            masterEquation: 'eq1',
          },
        },
        {
          fieldId: 'proofType',
          fieldType: 'dropdown',
          label: 'Do you have a No Claims Certificate from the insurer?',
          info: 'Select No Claims Certificate from the insurer',
          attributes: {
            placeholder: 'Select No Claims Certificate from the insurer',
            notFormMember: false,
            required: true,
            defaultError: 'Proof type is required',
            maxItems: 10,
            width: '100%',
          },
          dependsOn: ['isClaimMade', 'uaeDrivingExperience'],
          isSearchable: true,
          fetch: true,
          fetchOptions: {
            url:
              base_url +
              'user/no_claim_certificate/isClaimMade/uaeDrivingExperience',
            params: [
              {
                id: 'isClaimMade',
                value: null,
              },
              {
                id: 'uaeDrivingExperience',
                value: null,
              },
            ],
            idKey: 'id',
            valueKey: 'name',
            async: false,
            method: 'GET',
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'Proof type is required',
            },
          ],
          constraints: {
            equations: [
              {
                equation:
                  '(isBrandNew!=1 || haveOtherVehicle==1) && isClaimMade!=1 && (uaeDrivingExperience /12 == 1 || uaeDrivingExperience / 12 > 1)',
                keys: [
                  {
                    type: 'number',
                    key: 'isBrandNew',
                  },
                  {
                    type: 'number',
                    key: 'haveOtherVehicle',
                  },
                  {
                    type: 'number',
                    key: 'isClaimMade',
                  },
                  {
                    type: 'number',
                    key: 'uaeDrivingExperience',
                  },
                ],
                id: 'eq1',
              },
            ],
            masterEquation: 'eq1',
          },
        },
        {
          fieldId: 'chassisNumber',
          fieldType: 'input',
          label: 'Chassis Number',
          info: 'Chassis Number',
          attributes: {
            placeholder: 'Chassis Number',
            notFormMember: false,
            required: false,
            defaultError: 'Chassis Number Invalid',
            width: '100%',
            maxlength: 17,
            isFieldVisible: true,
          },
          isSearchable: true,
          fetch: false,
          constraints: null,
          validations: [
            {
              type: 'required',
              errorMessage: 'Chassis Number is required',
            },
            {
              type: 'regex',
              pattern:
                '^(?=.*[A-HJ-NPR-Za-hj-npr-z])(?=.*[0-9])[A-HJ-NPR-Za-hj-npr-z0-9]{12}[0-9]{5}$',
              errorMessage: 'Please enter valid Chassis Number',
            },
          ],
        },
        {
          fieldId: 'carTypeId',
          fieldType: 'dropdown',
          label: 'Car Type',
          info: 'Select car Type',
          attributes: {
            placeholder: 'Select car Type',
            notFormMember: false,
            required: true,
            defaultError: 'car Type Is Required',
            maxItems: 10,
            width: '100%',
          },
          isSearchable: true,
          fetch: true,
          fetchOptions: {
            url: base_url + 'user/car_types',
            param: null,
            idKey: 'id',
            valueKey: 'name',
            async: false,
            method: 'GET',
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'error',
            },
          ],
          constraints: null,
        },
        {
          fieldId: 'seatingCapacity',
          fieldType: 'dropdown',
          label: 'Seating capacity',
          info: 'Seating capacity',
          displayFormat: '',
          attributes: {
            type: 'number',
            placeholder: 'Seating capacity',
            notFormMember: false,
            required: true,
            defaultError: 'Seating capacity is required',
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'Seating capacity is required',
            },
          ],
          constraints: null,
          fetch: true,
          fetchOptions: {
            url: base_url + 'user/seatingCapacity',
            param: ['enquiryId'],
            idKey: 'id',
            valueKey: 'name',
            async: false,
            method: 'GET',
          },
        },
        {
          fieldId: 'cylinderNumber',
          fieldType: 'dropdown',
          label: 'Cylinder Number',
          info: 'Cylinder Number',
          displayFormat: '',
          attributes: {
            type: 'number',
            placeholder: 'Cylinder Number',
            notFormMember: false,
            required: true,
            defaultError: 'Cylinder Number is required',
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'Cylinder Number is required',
            },
          ],
          constraints: {
            equations: [
              {
                equation: 'engineSize!=1',
                keys: [
                  {
                    type: 'number',
                    key: 'engineSize',
                  },
                ],
                id: 'eq1',
              },
            ],
            masterEquation: 'eq1',
          },
          fetch: true,
          fetchOptions: {
            url: base_url + 'user/cylinderNumber',
            param: ['enquiryId'],
            idKey: 'id',
            valueKey: 'name',
            async: false,
            method: 'GET',
          },
        },
        {
          fieldId: 'previousInsurer',
          fieldType: 'dropdown',
          label: 'Previous Insurer',
          info: 'Select Previous Insurer',
          attributes: {
            required: true,
            placeholder: 'Select Previous Insurer',
            notFormMember: false,
            defaultError: 'Previous Insurer is required',
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'error',
            },
          ],
          constraints: {
            equations: [
              {
                equation: '(isBrandNew!=1 && isSecondHand!=1)',
                keys: [
                  {
                    type: 'number',
                    key: 'isBrandNew',
                  },
                  {
                    type: 'number',
                    key: 'isSecondHand',
                  },
                ],
                id: 'eq1',
              },
            ],
            masterEquation: 'eq1',
          },
          isSearchable: true,
          fetch: true,
          fetchOptions: {
            url: base_url + 'car/insurers',
            param: [],
            idKey: 'id',
            valueKey: 'name',
            async: false,
            method: 'GET',
          },
        },
        {
          fieldId: 'registrationCity',
          fieldType: 'dropdown',
          label: 'Where do you want to register your car?',
          info: 'Select Registration City',
          attributes: {
            placeholder: 'DD/MM/YYYY',
            notFormMember: false,
            required: true,
            defaultError: 'Registration city is required',
            maxItems: 8,
            width: '100%',
          },
          isSearchable: true,
          fetch: true,
          fetchOptions: {
            url: base_url + 'user/cities',
            param: null,
            idKey: 'id',
            valueKey: 'name',
            async: false,
            method: 'GET',
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'error',
            },
          ],
          constraints: null,
        },
        {
          fieldId: 'isModified',
          fieldType: 'dropdown',
          label: "What is Your Vehicle's Specification?",
          info: "Cars built for the GCC are made specially to withstand the hot and dusty environment. Only select 'No' if the car was imported privately or has been modified after sale. This can affect the number of quotes you get!",
          attributes: {
            required: true,
            placeholder: 'Select Gcc Spec/Non-Gcc Spec/Modified',
            notFormMember: false,
            defaultError: 'Required',
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'error',
            },
          ],
          isSearchable: true,
          fetch: true,
          fetchOptions: {
            url: base_url + 'user/gcc_specs_options',
            param: null,
            idKey: 'id',
            valueKey: 'name',
            async: false,
            method: 'GET',
          },
          constraints: null,
        },
        {
          fieldId: 'isPreviousPolicyExpired',
          fieldType: 'dropdown',
          label: 'Has your Previous Policy Expired?',
          info: 'Select yes/no',
          attributes: {
            required: true,
            placeholder: 'Select yes/no',
            notFormMember: false,
            defaultError: 'Required',
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'error',
            },
          ],
          isSearchable: true,
          fetch: true,
          fetchOptions: {
            url: base_url + 'user/radio_options',
            param: null,
            idKey: 'id',
            valueKey: 'name',
            async: false,
            method: 'GET',
          },
          constraints: {
            equations: [
              {
                equation: 'isBrandNew!=1',
                keys: [
                  {
                    type: 'number',
                    key: 'isBrandNew',
                  },
                ],
                id: 'eq1',
              },
            ],
            masterEquation: 'eq1',
          },
        },
        {
          fieldId: 'previousPolicyType',
          fieldType: 'dropdown',
          label: 'Previous policy type',
          info: 'Select previous policy type',
          attributes: {
            placeholder: 'Select previous policy type',
            notFormMember: false,
            required: true,
            defaultError: 'Previous policy type Is Required',
            maxItems: 10,
            width: '100%',
          },
          isSearchable: true,
          fetch: true,
          fetchOptions: {
            url: base_url + 'car/repair_types/0',
            param: [],
            idKey: 'id',
            valueKey: 'name',
            async: false,
            method: 'GET',
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'error',
            },
          ],
          constraints: {
            equations: [
              {
                equation: 'isBrandNew!=1',
                keys: [
                  {
                    type: 'number',
                    key: 'isBrandNew',
                  },
                ],
                id: 'eq1',
              },
            ],
            masterEquation: 'eq1',
          },
        },
        {
          fieldId: 'previousPolicyExpiryDate',
          fieldType: 'date',
          label: 'Previous Policy Expiry Date (DD/MM/YYYY)',
          info: 'Previous Policy Expiry Date',
          displayFormat: '',
          attributes: {
            type: 'text',
            required: false,
            disabled: false,
            placeholder: 'DD/MM/YYYY',
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'Previous Policy Expiry Date is required',
            },
            {
              type: 'regex',
              pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
              errorMessage: 'Previous Policy Expiry Date is invalid',
            },
            {
              type: 'date',
              pattern: 'DD/MM/YYYY',
              errorMessage: 'Previous Policy Expiry Date is invalid',
            },
          ],
          constraints: null,
        },
        {
          fieldId: 'newPolicyStartDate',
          fieldType: 'date',
          label: 'When do you want to register your car? (DD/MM/YYYY)',
          info: 'When do you want to register your car?',
          displayFormat: '',
          attributes: {
            type: 'text',
            required: true,
            disabled: false,
            placeholder: 'DD/MM/YYYY',
          },
          validations: [
            {
              type: 'required',
              errorMessage: 'Enter date less than 90 days from today',
            },
            {
              type: 'regex',
              pattern: '^[0-9]{2}/{1}[0-9]{2}/[0-9]{4}',
              errorMessage: 'Enter date less than 90 days from today',
            },
            {
              type: 'date',
              pattern: 'DD/MM/YYYY',
              errorMessage: 'Enter date less than 90 days from today',
            },
            {
              type: 'range',
              subType: 'date',
              min: 'CURRENT_DATE',
              max: `${moment().add(90, 'days').format('DD/MM/YYYY')}`,
              errorMessage: 'Enter date less than 90 days from today',
            },
          ],
          constraints: null,
        },
      ],
    },
  ],
  next: {
    label: 'Update',
  },
  // edit: {
  //   label: 'Edit Details',
  // },
};
