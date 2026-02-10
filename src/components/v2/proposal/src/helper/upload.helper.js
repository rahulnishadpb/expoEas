import { COUNTRY_PRODUCT_IDS, HEALTH_OCR_FIELD, OCR_FIELD } from '../lib/constant';
import { getUserType, isLeadPosp, isValueExists } from '../lib/utils';

export function getDocumentSavingPayload(files, enquiry, isInternalIp, docType) {
  let selectedFile = files.map(({ fileName, docId, url = null }) => {
    return {
      fileName: fileName,
      isPoSP: isLeadPosp(enquiry.utmSource ?? false),
      updatedBy: getUserType(isInternalIp, enquiry.name),
      docType: docType,
      url: docId ? docId : url
    }
  });
  return !!selectedFile.length ? selectedFile : null;
}

export function getValue(files) {
  let _value = null;
  if (files?.length) {
    if (files.length === 1) {
      _value = files[0].name || files[0].fileName;
    } else if (files.length === 2) {
      _value = `${files[0].name || files[0].fileName} & 1 other`;
    } else {
      _value = `${files[0].name || files[0].fileName} & ${files.length -
        1} others`;
    }
  }
  return _value;
}

/**
 * @desc  creating fullName from firstName, middleName and lastName and pushing it to mappingData.
 * @param {object} mappingData
 * @param {object} uiData
 * @param formState
 * @return {[]}
 */
export function addFullNameToMappingData(uiData, mappingData, formState) {
  const firstNamePath = formState?.["firstName"]?.path;
  const midNamePath = formState?.["middleName"]?.path;
  const lastNamePath = formState?.["lastName"]?.path;

  if (uiData?.[firstNamePath]
    || uiData?.[midNamePath]
    || uiData?.[lastNamePath]
  ) {
    let fullName = '';

    if (mappingData["firstName"]) {
      fullName = mappingData["firstName"];
      delete mappingData['firstName'];
    }

    if (mappingData['middleName']) {
      fullName = `${fullName} ${mappingData['middleName']}`;
      delete mappingData['middleName'];
    }

    if (mappingData["lastName"]) {
      fullName = `${fullName} ${mappingData["lastName"]}`;
      delete mappingData['lastName'];
    }

    if (fullName) {
      mappingData['fullName'] = fullName;
      delete mappingData['name'];
    }
  } else if (mappingData['name']) {
    mappingData['fullName'] = mappingData['name'];
    delete mappingData['name'];
    delete mappingData['firstName'];
    delete mappingData['middleName'];
    delete mappingData['lastName'];
  }

  return mappingData;
}

/**
 * @desc This function is used to format the OCR data adding valueObj and label and value to the object
 * @param {object} mappedData
 * @param {object} uiData
 * @param formState
 * @return {[]}
 */
export function getCustomerMappedData(mappedData, uiData, formState) {
  const newOCRdata = {};

  if (!mappedData) return null;

  const mappingData = addFullNameToMappingData(uiData, mappedData, formState);

  for (const fieldId in mappingData) {

    const path = formState?.[fieldId]?.path;

    if (!isValueExists(mappingData[fieldId])) continue;

    const data = {
      label: uiData?.[path]?.label || fieldId,
    };

    if (typeof mappingData[fieldId] === 'string') {
      if (fieldId === 'emiratesId') {
        // removing the hyphen from the emiratesId
        data.value = mappingData[fieldId].replace(/-/g, "");
      } else {
        data.value = mappingData[fieldId];
      }
    } else if (typeof mappingData[fieldId] === 'object') {
      if (mappingData[fieldId]?.async && mappingData[fieldId]?.name) {
        data.async = true;
        data.value = mappingData[fieldId].name || null;
      } else if (mappingData[fieldId]?.name) {
        data.value = mappingData[fieldId] || null;
      }
    }


    newOCRdata[fieldId] = data;
  }

  return newOCRdata;
}

/**
 * @desc evaluate all the fieldIds for a given sectionId
 * @param {Array} sections
 * @param {String} sectionId
 * @return {[]}
 */
export function getFieldIdsWithSameSectionId(sections, sectionId) {
  let fieldIds = [];
  let section = sections.find(section => section.uuid === sectionId);
  if (!!section) {
    for (let form of section.forms) {
      for (let row of form.rows) {
        for (let field of row.fields) {
          fieldIds.push(field.fieldId);
        }
      }
    }
    return fieldIds;
  }
}

/**
 * @desc This function is used to format the OCR data
 * adding valueObj and label and value to the object plus addons data for the customer
 * used while displaying the ocr popup
 * @param {Array} ocrData
 * @param {object} uiData
 * @return {[]}
 */
export function formattedOCRData(ocrData, uiData) {
  let formattedData = [];

  ocrData.forEach(
    (data, id) => {
      data.processedData.forEach(
        (_processedData, id) => {
          let mappedData = getCustomerMappedData(_processedData.mappingData, uiData);

          if (mappedData) {
            formattedData.push({
              receivedOn: data.receivedOn,
              customerData: mappedData,
              subType: _processedData.subType,
              documentId: data.documentId,
              mongoRefId: data.mongoRefId,
              pbMatrixLeadId: data.pbMatrixLeadId,
              documentTypeId: _processedData.documentTypeId,
              documentSubTypeId: _processedData.subTypeId,
              fileName :data.fileName
            });
          }
        }
      );
    })
  return formattedData;
}

//transforming the data when we get two arrays of objects for one documentId.(for example: passport front and back)
export function transformedData(formattedData) {
  let transformedData = [];
  let tempData = {};
  for (let i = 1; i < formattedData.length; i++) {
    tempData = { ...formattedData[0].customerData, ...formattedData[i].customerData }
  }
  transformedData.push(
    {
      customerData: tempData,
      receivedOn: formattedData[0].receivedOn,
      subType: formattedData[0].subType,
      documentId: formattedData[0].documentId,
      pbMatrixLeadId: formattedData[0].pbMatrixLeadId,
      mongoRefId: formattedData[0].mongoRefId
    }
  );
  return transformedData;
}

export function getPathFromFieldId(fieldId, formState) {
  let path = null;
  for (let key in formState) {
    if (key === fieldId) {
      path = formState[key].path;
      break;
    }
  }
  return path;
}

export function IsFieldOCR(countryProductID, fieldId) {

  if (countryProductID === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1) {

    return OCR_FIELD;

  } if (countryProductID === COUNTRY_PRODUCT_IDS.PRODUCT_ID_3) {

    return HEALTH_OCR_FIELD;

  } else if ([4, 5, 53, 56, 58].includes(countryProductID)) {

    return ['emiratesIdUrls']
  }
}

