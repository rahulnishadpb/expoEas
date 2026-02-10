import Configs from '../../../../api/Configs';

export const claimDetailsJson = {
  jsonData: {
    userForm: {
      key: '3',
      name: 'Claim Details',
      mobileTitle: 'Claim Details',
      sections: [
        {
          key: 'section1',
          sectionType: 'accordion',
          name: 'Kindly Upload the Following Required Documents:',
          label: 'Kindly Upload the Following Required Documents:',
          forms: [
            {
              rows: [
                {
                  fields: [
                    {
                      fieldId: 'registrationCard',
                      fieldType: 'upload',
                      label: 'Mulkiya/Registration Card',
                      info: null,
                      content: null,
                      attributes: {
                        required: false,
                        documentId: 562,
                        docLimit: 2,
                      },
                      validations: [
                        {
                          type: 'required',
                          errorMessage: 'Mulkiya/Registration Card is required',
                        },
                      ],
                      fieldDataType: 'array',
                      constraints: null,
                    },
                  ],
                },
                {
                  fields: [
                    {
                      fieldId: 'policeReportCopy',
                      fieldType: 'upload',
                      label: 'A Valid Police Report Copy',
                      info: null,
                      content: null,
                      attributes: {
                        required: false,
                        documentId: 562,
                        docLimit: 2,
                      },
                      validations: [
                        {
                          type: 'required',
                          errorMessage: 'Police Report Copy is required',
                        },
                      ],
                      fieldDataType: 'array',
                      constraints: null,
                    },
                  ],
                },

                {
                  fields: [
                    {
                      fieldId: 'drivingLicense',
                      fieldType: 'upload',
                      label: 'Driving License (Front & Back)',
                      info: null,
                      content: null,
                      attributes: {
                        required: false,
                        documentId: 562,
                        docLimit: 2,
                      },
                      validations: [
                        {
                          type: 'required',
                          errorMessage: 'Driving License is required',
                        },
                      ],
                      fieldDataType: 'array',
                      constraints: null,
                    },
                  ],
                },

                {
                  fields: [
                    {
                      fieldId: 'emiratedId',
                      fieldType: 'upload',
                      label: 'Emirates ID (Front & Back)',
                      info: null,
                      content: null,
                      attributes: {
                        required: false,
                        documentId: 562,
                        docLimit: 2,
                      },
                      validations: [
                        {
                          type: 'required',
                          errorMessage: 'Emirates ID is required',
                        },
                      ],
                      fieldDataType: 'array',
                      constraints: null,
                    },
                  ],
                },
              ],
              multiple: false,
              constraints: null,
            },
          ],
        },
        {
          key: 'section2',
          sectionType: 'accordion',
          name: 'Claim Details:',
          label: 'Claim Details:',
          forms: [
            {
              rows: [
                {
                  fields: [
                    {
                      fieldId: 'claimReferenceNo',
                      fieldType: 'input',
                      label: 'Claim Reference Number',
                      info: 'Claim Reference Number',
                      attributes: {
                        placeholder: 'Claim Reference Number',
                        notFormMember: false,
                        required: false,
                        defaultError: 'Claim Reference  Number Invalid',
                        width: '100%',
                        maxlength: 30,
                      },
                      isSearchable: true,
                      fetch: false,
                      constraints: null,
                      validations: null,
                    },
                  ],
                },

                {
                  fields: [
                    {
                      fieldId: 'claimFilingDate',
                      fieldType: 'date',
                      label: 'Date of Filing the Claim',
                      info: 'Date of Filing the Claim',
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
                          errorMessage: 'Claim Date is invalid',
                        },
                        {
                          type: 'date',
                          pattern: 'DD/MM/YYYY',
                          errorMessage: 'Claim Date is invalid',
                        },
                      ],
                      constraints: null,
                    },
                  ],
                },
                {
                  fields: [
                    {
                      fieldId: 'claimReferenceFlag',
                      fieldType: 'checkbox',
                      label: "I don't have it",
                      info: "I don't have it",
                      displayFormat: '',
                      attributes: {
                        type: 'text',
                        required: false,
                        disabled: false,
                        placeholder: 'DD/MM/YYYY',
                      },
                      validations: null,
                      constraints: null,
                    },
                  ],
                },
              ],
              multiple: false,
              constraints: null,
            },
          ],
        },
        {
          key: 'section3',
          sectionType: 'form',
          name: 'File for Excess Amount Waiver',
          label: 'File for Excess Amount Waiver',
          forms: [
            {
              name: '',
              label: '',

              rows: [
                {
                  fields: [
                    {
                      fieldId: 'vehicleRepairFlag',
                      trackingId: 'vehicleRepairFlag',
                      fieldType: 'radio',
                      fieldHeading:
                        "<div class='carNewHeading'><span>Compare &amp;</span> <strong>Save Up to 30%</strong><span class='d-block'>on Car Insurance</span></div>",
                      mobFieldHeading:
                        "<div class='carNewHeading'><span>Compare &amp;</span> <strong>Save Up to 30%</strong><span class='d-block'>on Car Insurance</span></div>",
                      label: 'Have you had your vehicle repaired?',
                      info: 'Have you had your vehicle repaired?',
                      attributes: {
                        required: true,
                        placeholder: '',
                        notFormMember: false,
                        defaultError: 'Is vehicle repaired is required',
                        width: '50%',
                      },
                      validations: [
                        {
                          type: 'required',
                          errorMessage: 'Is vehicle repaired?',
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
                        url: Configs.BASE_URL + '/user/carmakes',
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
                {
                  fields: [
                    {
                      fieldId: 'pickupDate',
                      fieldType: 'date',
                      label: 'Vehicle Pickup Date',
                      info: 'Vehicle Pickup Date',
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
                          errorMessage: 'Claim Date is invalid',
                        },
                        {
                          type: 'date',
                          pattern: 'DD/MM/YYYY',
                          errorMessage: 'Claim Date is invalid',
                        },
                      ],
                      constraints: {
                        equations: [
                          {
                            equation: "'vehicleRepairFlag' == 1",
                            keys: [
                              {
                                type: 'number',
                                key: 'vehicleRepairFlag',
                              },
                            ],
                            id: 'eq1',
                          },
                        ],
                        masterEquation: 'eq1',
                      },
                    },
                  ],
                },
                {
                  fields: [
                    {
                      fieldId: 'excessPaymentReceipt',
                      fieldType: 'upload',
                      label: 'Excess Payment Receipt',
                      info: null,
                      content: null,
                      attributes: {
                        required: false,
                        documentId: 562,
                        docLimit: 2,
                      },
                      validations: [
                        {
                          type: 'required',
                          errorMessage: 'Excess Payment Receipt is required',
                        },
                      ],
                      fieldDataType: 'array',
                      constraints: {
                        equations: [
                          {
                            equation: "'vehicleRepairFlag' == 1",
                            keys: [
                              {
                                type: 'number',
                                key: 'vehicleRepairFlag',
                              },
                            ],
                            id: 'eq1',
                          },
                        ],
                        masterEquation: 'eq1',
                      },
                    },
                  ],
                },
              ],
              multiple: false,
              constraints: {
                equations: [
                  {
                    equation: "'vehicleRepairFlag' == 1",
                    keys: [
                      {
                        type: 'number',
                        key: 'vehicleRepairFlag',
                      },
                    ],
                    id: 'eq1',
                  },
                ],
                masterEquation: 'eq1',
              },
            },
            {
              name: 'Please provide your UAE bank details to receive the refund amount:',
              label:
                'Please provide your UAE bank details to receive the refund amount:',
              rows: [
                {
                  fields: [
                    {
                      fieldId: 'bankAccNumber',
                      fieldType: 'input',
                      label: 'Bank Account Number',
                      info: 'Bank Account Number',
                      attributes: {
                        placeholder: 'Bank Account Number',
                        notFormMember: false,
                        required: false,
                        defaultError: 'Claim Reference  Number Invalid',
                        width: '100%',
                        maxlength: 17,
                      },
                      isSearchable: true,
                      fetch: false,
                      constraints: {
                        equations: [
                          {
                            equation: "'vehicleRepairFlag' == 1",
                            keys: [
                              {
                                type: 'number',
                                key: 'vehicleRepairFlag',
                              },
                            ],
                            id: 'eq1',
                          },
                        ],
                        masterEquation: 'eq1',
                      },
                      validations: [
                        {
                          type: 'required',
                          errorMessage: 'Bank Account Number is required',
                        },
                      ],
                    },
                  ],
                },
                {
                  fields: [
                    {
                      fieldId: 'ibanNumber',
                      fieldType: 'input',
                      label: 'IBAN Number',
                      info: 'IBAN Number',
                      attributes: {
                        placeholder: 'IBAN Number',
                        notFormMember: false,
                        required: false,
                        defaultError: 'Claim Reference  Number Invalid',
                        width: '100%',
                        maxlength: 17,
                      },
                      isSearchable: true,
                      fetch: false,
                      constraints: {
                        equations: [
                          {
                            equation: "'vehicleRepairFlag' == 1",
                            keys: [
                              {
                                type: 'number',
                                key: 'vehicleRepairFlag',
                              },
                            ],
                            id: 'eq1',
                          },
                        ],
                        masterEquation: 'eq1',
                      },
                      validations: [
                        {
                          type: 'required',
                          errorMessage: 'IBAN Number is required',
                        },
                      ],
                    },
                  ],
                },
                {
                  fields: [
                    {
                      fieldId: 'bankName',
                      fieldType: 'input',
                      label: 'Bank Name',
                      info: 'Bank Name',
                      attributes: {
                        placeholder: 'Bank Name',
                        notFormMember: false,
                        required: false,
                        defaultError: 'Claim Reference  Number Invalid',
                        width: '100%',
                        maxlength: 17,
                      },
                      isSearchable: true,
                      fetch: false,
                      constraints: {
                        equations: [
                          {
                            equation: "'vehicleRepairFlag' == 1",
                            keys: [
                              {
                                type: 'number',
                                key: 'vehicleRepairFlag',
                              },
                            ],
                            id: 'eq1',
                          },
                        ],
                        masterEquation: 'eq1',
                      },
                      validations: [
                        {
                          type: 'required',
                          errorMessage: 'Bank Name is required',
                        },
                      ],
                    },
                  ],
                },
                {
                  fields: [
                    {
                      fieldId: 'bankLocation',
                      fieldType: 'input',
                      label: 'Bank Location',
                      info: 'Bank Location',
                      attributes: {
                        placeholder: 'Bank Location',
                        notFormMember: false,
                        required: false,
                        defaultError: 'Claim Reference  Number Invalid',
                        width: '100%',
                        maxlength: 17,
                      },
                      isSearchable: true,
                      fetch: false,
                      constraints: {
                        equations: [
                          {
                            equation: "'vehicleRepairFlag' == 1",
                            keys: [
                              {
                                type: 'number',
                                key: 'vehicleRepairFlag',
                              },
                            ],
                            id: 'eq1',
                          },
                        ],
                        masterEquation: 'eq1',
                      },
                      validations: [
                        {
                          type: 'required',
                          errorMessage: 'Bank Location is required',
                        },
                      ],
                    },
                  ],
                },
                {
                  fields: [
                    {
                      fieldId: 'accountHolderName',
                      fieldType: 'input',
                      label: 'Account Holder Name',
                      info: 'Account Holder Name',
                      attributes: {
                        placeholder: 'Account Holder Name',
                        notFormMember: false,
                        required: false,
                        defaultError: 'Account Holder Name Invalid',
                        width: '100%',
                        maxlength: 30,
                      },
                      isSearchable: true,
                      fetch: false,
                      constraints: {
                        equations: [
                          {
                            equation: "'vehicleRepairFlag' == 1",
                            keys: [
                              {
                                type: 'number',
                                key: 'vehicleRepairFlag',
                              },
                            ],
                            id: 'eq1',
                          },
                        ],
                        masterEquation: 'eq1',
                      },
                      validations: [
                        {
                          type: 'required',
                          errorMessage: 'Account Holder Name is required',
                        },
                      ],
                    },
                  ],
                },
                {
                  fields: [
                    {
                      fieldId: 'swiftCode',
                      fieldType: 'input',
                      label: 'Swift Code',
                      info: 'Swift Code',
                      attributes: {
                        placeholder: 'Swift Code',
                        notFormMember: false,
                        required: false,
                        defaultError: 'Claim Reference  Number Invalid',
                        width: '100%',
                        maxlength: 17,
                      },
                      isSearchable: true,
                      fetch: false,
                      constraints: {
                        equations: [
                          {
                            equation: "'vehicleRepairFlag' == 1",
                            keys: [
                              {
                                type: 'number',
                                key: 'vehicleRepairFlag',
                              },
                            ],
                            id: 'eq1',
                          },
                        ],
                        masterEquation: 'eq1',
                      },
                      validations: null,
                    },
                  ],
                },
              ],
              multiple: false,
              constraints: null,
            },
            {
              name: 'Please upload Bank statement/Welcome letter/Cancelled cheque',
              label:
                'Please upload Bank statement/Welcome letter/Cancelled cheque',
              rows: [
                {
                  fields: [
                    {
                      fieldId: 'bankDoc',
                      fieldType: 'upload',
                      label: 'Bank Proof (Stmt/Letter/Cheque)',
                      info: null,
                      content: null,
                      attributes: {
                        required: false,
                        documentId: 562,
                        docLimit: 2,
                      },
                      validations: [
                        {
                          type: 'required',
                          errorMessage: 'Bank Proof is required',
                        },
                      ],
                      fieldDataType: 'array',
                      constraints: {
                        equations: [
                          {
                            equation: "'vehicleRepairFlag' == 1",
                            keys: [
                              {
                                type: 'number',
                                key: 'vehicleRepairFlag',
                              },
                            ],
                            id: 'eq1',
                          },
                        ],
                        masterEquation: 'eq1',
                      },
                    },
                  ],
                },
              ],
              multiple: false,
              constraints: null,
            },
          ],
        },
      ],
      nextButton: {
        label: 'Submit',
        action: {
          method: 'PUT',
          url: Configs.BASE_URL + '/' + 'user/enquiry',
        },
        params: [],
      },
    },
    data: null,
  },
};
