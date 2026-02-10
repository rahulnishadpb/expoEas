import Configs from "../../../../api/Configs";

// raiseQueryJson
export const raiseQueryJson = [
    {
      fieldType: 'dropdown',
      fieldDataType: 'number',
      placeholder: 'Concern',
      label: 'Concern',
      fieldId: 'parentIssueId',
      value: '',
      error: '',
      attributes: {},
      "dependencies": [
        {
          "id": "pbProductId",
          "value": "",
        }
      ],
      fetch: true,
    fetchOptions: {
        url: `${Configs.BASE_URL}/account/raiseAQuery/getIssueTypes/:pbProductId`,
        "params": ["pbProductId"],
        param: null,
        isKeyValueAreInUse: false,
        idKey: 'id',
        valueKey: 'name',
        async: false,
      },
      optionLabel: 'name',
      optionValue: 'id',
      validations: [
        {
          type: 'required',
          errorMessage: 'Concern is required'
        },
      ],
    },
    {
      fieldType: 'dropdown',
      fieldDataType: 'number',
      placeholder: 'Issue',
      label: 'Issue',
      fieldId: 'issue',
      value: '',
      error: '',
      attributes: {},
      fetch: false,
      "dependencies": [
        {
          "id": "pbProductId",
          "value": "",
        },
        {
          "id": "parentIssueId",
          "value": "",
        }
      ],
      fetch: true,
      fetchOptions: {
        url: `${Configs.BASE_URL}/account/raiseAQuery/getIssueTypes/:pbProductId/:parentIssueId`,
        "params": ["pbProductId", "parentIssueId"],
        param: null,
        idKey: 'id',
        valueKey: 'name',
        isKeyValueAreInUse: false,
        async: false,
      },
      optionLabel: 'name',
      optionValue: 'id',
      validations: [
        {
          type: 'required',
          errorMessage: 'Issue is Required',
        },
      ],
    },
    {
      fieldType: 'input',
      fieldDataType: 'string',
      fieldId: 'comment',
      label: 'Enter Comment',
      placeholder: 'Enter Comment',
      value: '',
      error: '',
      attributes: {
        width: '100%',
        maxlength: 70,
        required: false,
      },
      fetch: false,
      validations: [
       
      ],
    }
  ];