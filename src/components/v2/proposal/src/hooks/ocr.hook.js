import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from '../component/formContainer/Form/FormContext';
import { getSubmittedText } from '../helper/form.helper';
import {
  formattedOCRData,
  getFieldIdsWithSameSectionId,
  getPathFromFieldId, transformedData
} from '../helper/upload.helper';
import { OTHER_OPTION } from '../lib/constant';
import { splitName } from '../lib/utils';
import { fetchOptionsApi } from '../services/common.service';
import { setOcrLog } from '../store/reducers/form.reducer.';

/**
 * @description - Custom hook to handle the ocr data and prefill the fields with the processed data
 * @returns {Object} - The object containing the function to handle the ocr data
 */
function useOcr() {
  const sections = useSelector(state => state.form.screenFormData.sections) ?? [];
  const { enquiryData = [], plans = {} } = useSelector(state => state.enquiry);
  const dispatch = useDispatch();

  const proposalData = { ...enquiryData[0], ...plans, };

  const { handleChange, formState, ui } = useForm();

  function getFetchUrl(fetchOptions) {
    let url = fetchOptions?.url || null;

    if (url) {

      if (!!fetchOptions.param.length && proposalData) {

        for (const key of fetchOptions.param) {

          if (typeof proposalData[key] !== 'object') {
            url = url.replace(`:${key}`, proposalData[key])

          } else {
            url = url.replace(`:${key}`, proposalData[key].id)

          }
        }
      }
    }
    return url;
  }

  /**
   * @description - Function to prefill the field with the processed data if the fieldId shares the same sectionId
   * if processed data is async, fetch the data from the url and set the value
   * @param {Object} processedData - The processed data
   * @param sectionId
   */
  const prefillTheField = useCallback(
    async ( data, sectionId ) => {
      try {
        let processedData = data?.customerData || data?.[0]?.customerData;
  
        // this is the case when the document has both front and back data, with the same documentID
        if (data.length > 1) {
          processedData = transformedData(data)[0]?.customerData;
        }
  
        const fieldIDs = getFieldIdsWithSameSectionId(sections, sectionId);
        let fieldObj = {};
        let form = []
        // loop through the ocr data
        for (const key in processedData) {
  
          // continue if the fieldId is not in this fields section or if key == fullName
          // as we have to break the fulName into firstName, middleName and lastName
          if (!fieldIDs?.includes(key) && ( key !== "fullName" && key !== "fileInfo" )) continue;
          // get the field path
          const path = getPathFromFieldId(key, formState);
          let uiFormVal = ui?.[path];
  
          if (!processedData[key].value) continue
          if (key === 'fullName') {
            let name = splitName(processedData[key].value);
            if (fieldIDs?.includes('firstName') && name.firstName) {
              fieldObj = {
                value: name.firstName,
                fieldId: 'firstName',
                path: formState['firstName'].path
              }
              form.push(fieldObj)
            }
            if (fieldIDs?.includes('middleName') && name.middleName) {
              fieldObj = {
                value: name.middleName,
                fieldId: 'middleName',
                path: formState['middleName'].path
              }
              form.push(fieldObj)
            }
            if (fieldIDs?.includes('lastName') && name.lastName) {
              fieldObj = {
                value: name.lastName,
                fieldId: 'lastName',
                path: formState['lastName'].path
              }
              form.push(fieldObj)
  
            }
          } else if (key === 'fileInfo') {
            fieldObj = {
              fieldId: processedData[key].label,
              value: processedData[key].value,
              path: formState[processedData[key].label].path
            }
            form.push(fieldObj)
          } else {
            if (!ui?.[path] ) continue;
            if (!!processedData[key].async) {
              // if the field is async, fetch the data from the url and set the value
              const fetchOption = uiFormVal?.fetchOptions;
  
              if (fetchOption) {
                let url = getFetchUrl(fetchOption)
  
                const data = await fetchOptionsApi(url);
                if (data) {
                  const filteredData = data.find(item => item.name.trim() === processedData[key].value.trim());
                  // processedData[key].value = !!filteredData ? filteredData : OTHER_OPTION;
                  fieldObj = {
                    value: !!filteredData ? filteredData : OTHER_OPTION(key),
                    fieldId: key,
                    path: path,
                    ocrValue: processedData[key]?.value || processedData[key]
                  };
                  form.push(fieldObj);
                }
              }
            } else {
              fieldObj = {
                value: ( key === 'emiratesId' || key === 'sponsorEmiratesId' )
                  ? processedData[key].value.replace(/[^0-9]/g, '')
                  : processedData[key].value,
                fieldId: key,
                path: path
              }
              form.push(fieldObj);
            }
        }
        }
  
        form?.forEach(( field ) => {
          handleChange(
            field.value,
            field.fieldId,
            field.path,
            { isOcrFields: true }
          );
        })
  
        let _docData = {
          documentTypeId: data.documentTypeId || data[0]?.documentTypeId,
          documentSubTypeId: data.documentSubTypeId || data[0]?.documentSubTypeId,
          documentId: data?.documentId || data[0]?.documentId,
          mongoRefId: data?.mongoRefId || data[0]?.mongoRefId,
          pbMatrixLeadId: data?.pbMatrixLeadId || data[0]?.pbMatrixLeadId,
          timeStamp: Date.now()
        }
        dispatch(setOcrLog(createOcrLog(form, _docData)));
        
      } catch (error) {
        console.error("prefillTheField: ", error)
      }
    },

    [formState, handleChange, sections, ui]
  );

  function createOcrLog(form, docData) {
    let docAILogs = [];
    form.forEach((field) => {
      docAILogs.push({
        ocrTextByTool: field?.ocrValue
          ? getSubmittedText(field?.ocrValue)
          : getSubmittedText(field.value),
        ...docData,
        fieldName: field.fieldId
      })
    })
    return docAILogs
  }

  const handleOcrData = useCallback(
    async (ocrData, sectionId) => {
      // const customerMappedData = getCustomerMappedData(mappingData, ui, formState);
      const customerMappedData = formattedOCRData(ocrData, ui);
      await prefillTheField(customerMappedData, sectionId);
    },
    [formState, prefillTheField, ui]
  );

  const formatOcrData = useCallback(
    ocrData => formattedOCRData(ocrData, ui, { addFileName: true }),
    [ui]
  );

  return { handleOcrData, formatOcrData, prefillTheField }

}

export default useOcr
