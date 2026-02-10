import Configs, {BaseUrl, CdnUrl} from '../../../../../api/Configs';
const base_url = BaseUrl();
const cdn_url = CdnUrl();

export const landingJsonForm = {
  1: {
    json: [
      {
        fieldId: 'previousPolicyType',
        trackingId: 'previousPolicyType',
        fieldType: 'radio',
        fieldHeading:
          "<div class='carNewHeading'><span>Compare &amp;</span> <strong>Save Up to 30%</strong><span class='d-block'>on Car Insurance</span></div>",
        mobFieldHeading:
          "<div class='carNewHeading'><span>Compare &amp;</span> <strong>Save Up to 30%</strong><span class='d-block'>on Car Insurance</span></div>",
        label: 'Your previous policy repair type',
        info: 'Your previous policy repair type',
        attributes: {
          required: true,
          placeholder: '',
          notFormMember: false,
          defaultError: 'Car Brand is required',
          width: '50%',
        },
        validations: [
          {
            type: 'required',
            errorMessage: 'error',
          },
        ],
        dependsOn: ['enquiryId'],
        dependentFields: [],
        constraints: {
          equations: [
            {
              equation: 'isBrandNew!=1',
              keys: [
                {
                  type: 'string',
                  key: 'isBrandNew',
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
          isKeyValueAreInUse: true,
          url: base_url + '/car/repair_types/:enquiryId',
          param: null,
          idKey: 'id',
          valueKey: 'name',
          async: false,
        },
      },
      {
        fieldId: 'isPreviousPolicyExpired',
        trackingId: 'isPreviousPolicyExpired',
        fieldType: 'radio',
        fieldHeading:
          "<div class='carNewHeading'><span>Compare &amp;</span> <strong>Save Up to 30%</strong><span class='d-block'>on Car Insurance</span></div>",
        mobFieldHeading:
          "<div class='carNewHeading'><span>Compare &amp;</span> <strong>Save Up to 30%</strong><span class='d-block'>on Car Insurance</span></div>",
        label: 'Has your existing policy expired?',
        info: 'Has your existing policy expired?',
        attributes: {
          required: true,
          placeholder: '',
          notFormMember: false,
          defaultError: 'Car Brand is required',
          width: '50%',
        },
        validations: [
          {
            type: 'required',
            errorMessage: 'error',
          },
        ],
        dependsOn: [],
        dependentFields: [],
        constraints: {
          equations: [
            {
              equation: 'isBrandNew!=1',
              keys: [
                {
                  type: 'string',
                  key: 'isBrandNew',
                },
              ],
              id: 'eq1',
            },
          ],
          masterEquation: 'eq1',
        },
        isSearchable: true,
        fetch: false,
        fetchOptions: {
          url: base_url + '/user/carmakes',
          param: null,
          idKey: 'id',
          valueKey: 'name',
          isKeyValueAreInUse: true,
          async: false,
        },
        values: [
          {
            id: 1,
            name: 'YES',
          },
          {
            id: 0,
            name: 'NO',
          },
        ],
      },

    ],
  },
  3: {
    json: [
      {
        fieldId: 'isIllnessMedicalCondition',
        trackingId: 'isIllnessMedicalCondition',
        fieldType: 'dropdown',
        footer:
          '*medical condition are diseases such as hypertension, diabetes, cancer, Autoimmune disorder etc.',
        label:
          'Do you or any selected member take regular medication for any existing medical condition*?',
        info: 'Do you or any selected member take regular medication for any existing medical condition*?',
        constraints: null,
        attributes: {
          required: true,
          placeholder: '',
          notFormMember: false,
          defaultError: 'Car Brand is required',
          width: '50%',
        },
        values: [
          {
            id: 1,
            name: 'YES',
          },
          {
            id: 0,
            name: 'NO',
          },
        ],
        validations: [],
        dependsOn: [],
        dependentFields: [],
        isSearchable: true,
        fetch: false,
        fetchOptions: {
          url: base_url + '/user/health_disease_types',
          param: null,
          idKey: 'id',
          valueKey: 'name',
          isKeyValueAreInUse: true,
          async: false,
        },
      },
      {
        fieldId: 'diseases',
        trackingId: 'diseases',
        fieldType: 'checkbox',
        label: 'Select the disease type',
        info: 'Select the disease type',
        constraints: {
          equations: [
            {
              equation: 'isIllnessMedicalCondition==1',
              keys: [
                {
                  type: 'string',
                  key: 'isIllnessMedicalCondition',
                },
              ],
              id: 'eq1',
            },
          ],
          masterEquation: 'eq1',
        },
        attributes: {
          required: true,
          placeholder: '',
          notFormMember: false,
          defaultError: 'Disease Type is required',
          width: '50%',
        },
        validations: [],
        dependsOn: [],
        dependentFields: [],
        isSearchable: true,
        fetch: true,
        fetchOptions: {
          url: base_url + '/user/health_disease_types',
          param: null,
          idKey: 'id',
          valueKey: 'name',
          isKeyValueAreInUse: true,
          async: false,
        },
      },
      {
        fieldId: 'isAnyMemberPregnantDD',
        fieldType: 'radio',
        label:
          'Any female member selected in the plan is currently pregnant or is planning a family?',
        info: 'Any female member selected in the plan is currently pregnant or is planning a family?',
        fetch: false,
        fetchOptions: {
          isKeyValueAreInUse: true,
          // url: base_url + '/car/repair_types/:enquiryId',
          param: null,
          idKey: 'id',
          valueKey: 'name',
          async: false,
        },
        attributes: {
          required: true,
          placeholder: '',
          notFormMember: false,
          // defaultError: 'Car Brand is required',
          width: '50%',
        },
        values: [
          {
            id: 1,
            name: 'YES',
          },
          {
            id: 0,
            name: 'NO',
          },
        ],
        constraints: {
          equations: [
            {
              equation: 'gender == 2',
              keys: [
                {
                  type: 'string',
                  key: 'gender',
                },
              ],
              id: 'eq1',
            },
            {
              equation: 'spouseGender == 2',
              keys: [
                {
                  type: 'string',
                  key: 'spouseGender',
                },
              ],
              id: 'eq2',
            },
            {
              equation: 'motherGender == 2',
              keys: [
                {
                  type: 'string',
                  key: 'motherGender',
                },
              ],
              id: 'eq3',
            },
            {
              equation:
                'member1Gender == 2 || member2Gender == 2 || member3Gender == 2 || member4Gender == 2 || member5Gender == 2 || member6Gender == 2 || member7Gender == 2 || member8Gender == 2',
              keys: [
                {
                  type: 'string',
                  key: 'member1Gender',
                },
                {
                  type: 'string',
                  key: 'member2Gender',
                },
                {
                  type: 'string',
                  key: 'member3Gender',
                },
                {
                  type: 'string',
                  key: 'member4Gender',
                },
                {
                  type: 'string',
                  key: 'member5Gender',
                },
                {
                  type: 'string',
                  key: 'member6Gender',
                },
                {
                  type: 'string',
                  key: 'member7Gender',
                },
                {
                  type: 'string',
                  key: 'member8Gender',
                },
              ],
              id: 'eq4',
            },
            {
              equation:
                'daughter1Gender == 2 || daughter2Gender == 2 || daughter3Gender == 2 || daughter4Gender == 2 || daughter5Gender == 2 || daughter6Gender == 2 || daughter7Gender == 2 || daughter8Gender == 2 || daughter9Gender == 2 || daughter10Gender == 2 || daughter11Gender == 2',
              keys: [
                {
                  type: 'string',
                  key: 'daughter1Gender',
                },
                {
                  type: 'string',
                  key: 'daughter2Gender',
                },
                {
                  type: 'string',
                  key: 'daughter3Gender',
                },
                {
                  type: 'string',
                  key: 'daughter4Gender',
                },
                {
                  type: 'string',
                  key: 'daughter5Gender',
                },
                {
                  type: 'string',
                  key: 'daughter6Gender',
                },
                {
                  type: 'string',
                  key: 'daughter7Gender',
                },
                {
                  type: 'string',
                  key: 'daughter8Gender',
                },
                {
                  type: 'string',
                  key: 'daughter9Gender',
                },
                {
                  type: 'string',
                  key: 'daughter10Gender',
                },
                {
                  type: 'string',
                  key: 'daughter11Gender',
                },
              ],
              id: 'eq5',
            },
          ],
          masterEquation: 'eq1 || eq2 || eq3 || eq4 || eq5',
        },
      },
    ],
  },
  5: {
    json: [
      {
        fieldId: 'gender',
        trackingId: 'gender',
        fieldType: 'selection',
        label: 'Gender',
        info: 'Please select your Gender',
        fetch: false,
        fetchOptions: {
          isKeyValueAreInUse: true,
          url: `${base_url}/user/genders`,
          idKey: 'id',
          valueKey: 'name',
          async: false,
        },
        attributes: {
          required: true,
          notFormMember: false,
        },
        validations: [
          {
            type: 'required',
            errorMessage: 'Please select your gender.',
          },
        ],
        constraints: null,
        values: [
          {
            id: 1,
            name: 'Male',
          },
          {
            id: 2,
            name: 'Female',
          },
        ],
      },
      {
        fieldId: 'smoker',
        trackingId: 'smoker',
        fieldType: 'selection',
        label: 'Do You Smoke?',
        info: 'Do You Smoke?',
        attributes: {
          placeholder: 'Do You Smoke?',
          notFormMember: false,
          required: true,
          defaultError: 'required',
        },
        isSearchable: true,
        fetch: false,
        fetchOptions: {
          isKeyValueAreInUse: true,
          url: `${base_url}/user/smoker_meta`,
          param: null,
          idKey: 'id',
          valueKey: 'name',
          async: false,
        },
        validations: [
          {
            type: 'required',
            errorMessage: 'this field is required',
          },
        ],
        constraints: null,
        values: [
          {
            id: 1,
            name: 'NO',
            activeImg:
              `${cdn_url}/quote/new/src/assets/images/non-smoker.svg`,
          },
          {
            id: 2,
            name: 'YES',
            activeImg:
              `${cdn_url}/quote/new/src/assets/images/smoker.svg`,
          },
        ],
      },

      {
        fieldId: 'income',
        trackingId: 'income',
        fieldType: 'inputWithOptions',
        label: 'Monthly Income(AED)',
        info: 'Monthly Income(AED)',
        attributes: {
          keyboardType: 'numeric',
          type: 'number',
          required: true,
          disabled: false,
          placeholder: 'Monthly Income(AED)',
          width: '100%',
        },
        fetch: false,
        fetchOptions: {
          isKeyValueAreInUse: true,
          url: `${base_url}/user/salary?countryProductId=5`,
          param: null,
          idKey: 'id',
          valueKey: 'name',
          async: false,
        },
        nextButton: {
          title: 'Submit',
          action: null,
        },
        validations: [
          {
            type: 'required',
            errorMessage: 'Monthly income is required',
          },
          {
            type: 'regex',
            pattern: '^[0-9]+$',
            errorMessage: 'Monthly income is invalid',
          },
          {
            type: 'range',
            min: 1000,
            max: 100000,
            errorMessage: 'Monthly income should be between 1000 to 100,000',
          },
        ],
        constraints: null,
        values: [
          {id: 2000, name: '2000', label: 'Upto 3000'},
          {id: 4000, name: '4000', label: '3001 - 5000'},
          {id: 7000, name: '7000', label: '5001 - 8000'},
          {id: 9000, name: '9000', label: '8001 - 10000'},
          {id: 12500, name: '12500', label: '10001 - 15000'},
          {id: 17500, name: '17500', label: '15001 - 20000'},
          {id: 22500, name: '22500', label: '20001 - 25000'},
          {id: 27500, name: '27500', label: '25001 - 30000'},
          {id: 35000, name: '35000', label: '30001 - 40000'},
          {id: 42500, name: '42500', label: 'Above 40000'},
        ],
      },
    ],
  },
  4: {
    json: [
      {
        defaultValue: {id: 12, name: 'Monthly'},
        constraints: null,
        fetch: true,
        fieldType: 'tabs',
        fieldId: 'investmentFrequency',
        info: '',
        label: '',
        fetchOptions: {
          isKeyValueAreInUse: true,
          url: base_url + '/user/investment_frequency',
          param: null,
          idKey: 'id',
          valueKey: 'name',
          async: false,
        },

        validations: [
          {
            type: 'required',
            errorMessage: 'this field is required',
          },
        ],
      },
      {
        defaultValue: 1000,
        constraints: null,
        fetch: false,
        label: 'Investment Amount (AED)',
        info: 'Investment Amount ',
        fieldType: 'slider/input',
        fieldId: 'investmentAmount',
        sliderRange: {min: 100, max: 500000, step: 500},
        attributes: {
          type: 'number',
          keyboardType: 'numeric',
        },
        validations: [
          {
            type: 'required',
            errorMessage: 'Investment Amount is required',
          },
          {
            type: 'regex',
            pattern: '^[0-9]+$',
            errorMessage: 'Investment Amount is invalid',
          },
          {
            type: 'range',
            min: 100,
            max: 500000,
            errorMessage: 'Investment Amount should be between 100 to 5,00,000',
          },
        ],
      },
      {
        defaultValue: 10,
        constraints: null,
        fetch: true,
        fieldType: 'slider/input',
        fieldId: 'investmentTerm',
        sliderRange: {min: 6, max: 25, step: 1},
        label: 'Investment (Years)',
        info: 'Investment Term',
        fetchOptions: {
          url: base_url + '/investment/policy_terms',
          param: null,
          idKey: 'id',
          valueKey: 'name',
          async: false,
        },
        attributes: {
          type: 'number',
          keyboardType: 'numeric',
        },
        validations: [
          {
            type: 'required',
            errorMessage: 'Investment Term is required',
          },
          {
            type: 'regex',
            pattern: '^[0-9]+$',
            errorMessage: 'Investment Term is invalid',
          },
        ],
      },
      {
        defaultValue: 0,
        constraints: null,
        fieldId: 'income',
        fieldType: 'slider/input',
        sliderRange: {min: 1000, max: 100000, step: 500},
        label: 'Monthly Income (AED)',
        attributes: {
          type: 'number',
          keyboardType: 'numeric',
        },
        validations: [
          {
            type: 'required',
            errorMessage: 'Monthly income is required',
          },
          {
            type: 'range',
            min: 1000,
            max: 100000,
            errorMessage: 'Monthly income should be between 1000 to 100,000',
          },
        ],
      },
    ],
  },
};
