import moment from 'moment';
import React, { memo, useEffect, useId, useMemo, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { getValue, IsFieldOCR } from '../../../../../../helper/upload.helper';
import useOcr from '../../../../../../hooks/ocr.hook';
import {
  CAR_INS_TYPE,
  COUNTRY_PRODUCT_IDS,
  DOCTYPE,
  MAX_OCR_ATTEMPT,
  OCR_ENABLED,
  OCR_ERROR,
} from '../../../../../../lib/constant';
import { getFullName, isValueExists, openUrl } from '../../../../../../lib/utils';
import { deleteDoc } from '../../../../../../services/common.service';
import { callCustomerOcrData, saveDataToEnquiry, upload } from '../../../../../../services/upload.service';
import { dispatchingOcrLoading } from '../../../../../../store/reducers/enquiry.reducer';
import ErrorMsg from '../../../../../errorMsg/ErrorMsg';
import ViewAdd from '../../../../../modals/viewAddModal/ViewAdd';
import OcrIcon from '../../../../../ocr/ocrIcon/OcrIcon';
import OptionalTag from '../../../../../optionalTag/OptionalTag';
import CircularProgress from '../../../../../progress/CircularProgress';
import Tooltip from '../../../../../tooltip/Tooltip';
import DownloadField from './downloadField/DownloadField';
import CameraIcon from './camera/CameraIcon';
import { collectDocumentIds } from '../../../../../../helper/form.helper';
import IconUpload from '../../../../../../assets/imagesComponent/iconUpload';
import { View, TouchableOpacity, Text, StyleSheet, Platform } from 'react-native';
import { pick, isCancel, types } from '@react-native-documents/picker';
import { Image as CompressImage } from 'react-native-compressor';
import AntDesign from 'react-native-vector-icons/AntDesign'
import createStyles from './style';

const uploading = {};

const DEFAULT_FILE_SIZE_LIMIT = 5 //5mb

function UploadField({ field, value, handleChange, error, sectionId, oldValue, enquiryId }) {


  const styles = useMemo(() => createStyles(), []);

  const { enquiryID = null, indianIp = null, enquiryData = [], countryProductID } = useSelector(state => state.enquiry);

  const { isInternalIp, isIndianIp } = indianIp;

  const { handleOcrData } = useOcr();

  const { label, attributes, fieldId, info, validations } = field;

  const ID = useId();

  const [showViewAdd, setShowViewAdd] = useState(false);
  const [ocrLoading, setOcrLoading] = useState(false);
  const [totalPercentage, setTotalPercentage] = useState(0);
  const [draggableImg, setDraggableImg] = useState({});
  const [warning, setWarning] = useState(false);
  const [docs, setDocs] = useState([]);
  const [docFullyUploaded, setdocFullyUploaded] = useState(true);

  let isOcrField = IsFieldOCR(countryProductID, fieldId);
  const dispatch = useDispatch()


  const valueRef = useRef([]);
  valueRef.current = docs;

  const shouldRunOCR = countryProductID === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1 ? (isInternalIp || !isIndianIp) : isInternalIp;
  // const shouldRunOCR  = false;

  useEffect(
    () => {
      const docToBeUploaded = docs.filter(doc => !uploading[doc.uuid] && !doc.isUploaded);

      if (docToBeUploaded.length) {
        uploadFiles(docToBeUploaded)
          .catch(console.error);
      }

      const newDocs = docs.filter(doc => doc.isNew && doc.isUploaded);


      if (newDocs.length) {
        const docWithConfidenceLevel = docs?.filter(doc => doc.confidenceLevel >= 0.7 && (doc.typeId == attributes?.doctype || doc.subTypeId == attributes?.doctype))

        if (OCR_ENABLED?.includes(countryProductID)
          && isOcrField?.includes(fieldId)
          && shouldRunOCR
        ) {
          if (docWithConfidenceLevel.length) {
            initiateOCRPrefill(newDocs);
            dispatch(dispatchingOcrLoading(true));
          } else {
            removeIncorrectOcrFile(newDocs.map(doc => doc.data.url))
          }
        } else {
          // update the field value in enquiry
          // saveDocument(newDocs.map(doc => doc.data));
        }
      }


    },
    [docs]
  );

  useEffect(
    () => {
      if (!value) return;

      setDocs(
        value.map(
          file => {
            return {
              uuid: Math.random().toString(),
              name: file.fileName,
              data: file,
              isUploaded: true,
            };
          }
        )
      );

    },
    [oldValue, value]
  );

  function setWarningMessage(message) {
    setWarning(message);
    setTimeout(() => setWarning(''), 10000);
  }

  function onChange(result) {
    const selectedFiles = result;


    const { docLimit, fileSize } = attributes;

    if (selectedFiles.length + docs.length > docLimit) {
      setWarningMessage(`You are only allowed to upload a maximum of ${docLimit} documents.`);
      return;
    }

    const files = [...docs];

    for (const selectedFile of selectedFiles) {
      // const fileSizeInMB = selectedFile?.size / 1024 / 1024;

      // // check if the file size is more than the allowed size
      // if (fileSizeInMB > fileSize) {
      //   // set the warning message
      //   setWarningMessage(`File size should be less than ${fileSize} MB.`);
      //   return;
      // }

      let allowedExtensions = attributes?.accept?.split(',');
      const isFileTypeValid = allowedExtensions.some(extension => selectedFile?.type?.includes(extension?.trim()));

      if (!isFileTypeValid) {
        setWarningMessage(`File type should be of ${attributes.accept}.`);
        continue;
      }

      // add the file to the list
      files.push({
        uuid: Math.random().toString(),
        data: selectedFile,
        name: selectedFile.name,
        isUploaded: false,
      });
    }

    // set the selected files
    files.length && setDocs(files);
    // clear the warning message
    warning && setWarningMessage('');
    // clear the input value so that the file can be uploaded again
    // event.target.value = '';
  }

  /**
   * @description - Function to save the document to the enquiry
   * @param {Array} uploadedFiles - The array of uploaded files
   */
  function saveDocument(uploadedFiles) {
    setDocs(
      prevState => {
        // create a list to store the updated docs
        const _docs = [...prevState];

        // loop through the uploaded files
        for (const doc of _docs) {
          if (doc.isNew) {
            if (uploadedFiles.some(file => file.url === doc.data.url)) {
              doc.isNew = false;
            }
          }
        }

        return _docs;
      }
    );

    // create the payload
    const payload = {
      enquiryId: enquiryID,
      [fieldId]: docs.map(doc => doc.data),
    };

    // save the data to the enquiry
    saveDataToEnquiry(payload)
      .then(r =>
        dispatch(dispatchingOcrLoading(false))
      )
      .catch((e) => {
        console.error(e)
        dispatch(dispatchingOcrLoading(false))
      });
  }

  /**
   * @description - Function to compress the file
   * @param {Object} file - The file object
   */
  async function getCompressedFile(file) {
    const imgExtensions = /(\.jpg|\.jpeg|\.png)$/i;

    if (file && imgExtensions.exec(file?.name)) {
      try {
        // const options = {
        //   maxSizeMB: 0.1,
        //   useWebWorker: true,
        // };

        const options = {
          maxSizeMB: attributes?.fileSize ? attributes?.fileSize : DEFAULT_FILE_SIZE_LIMIT,
          // maxWidthOrHeight: 1920,
          useWebWorker: true,
        };

        const compressedFile = await CompressImage.compress(file, options);

        return new File(
          [compressedFile],
          file.name,
          {
            type: file.type,
          }
        );
      } catch (error) {
        console.error("Image Compression Error: ", error);
        return file;
      }
    } else {
      return file;
    }
  }

  async function uploadFiles(files) {
    try {
      setTotalPercentage(0);
      setdocFullyUploaded(false);
      // create a list to store the promises
      const promises = [];

      // loop through the files
      for (const file of files) {
        uploading[file.uuid] = true;
        let fileSize = file?.data?.size / 1024 / 1024;
        let is5MbFileSize =
          fileSize <=
          (attributes?.fileSize ? attributes?.fileSize : DEFAULT_FILE_SIZE_LIMIT);
        // create a new form data object
        const formData = new FormData();
        // append the file to the form data
        let compressedFile = !is5MbFileSize // check if the file size is more than DEFAULT_FILE_SIZE_LIMIT
          ? await getCompressedFile(file.data) // if yes, compress the file
          : file.data // if no, use the file as it is

        let compressedFileSize = compressedFile?.size / 1024 / 1024;
        console.log('compressedFile111', compressedFile, compressedFileSize);

        is5MbFileSize =
          compressedFileSize <=
          (attributes?.fileSize
            ? attributes?.fileSize
            : DEFAULT_FILE_SIZE_LIMIT);

        if (compressedFile && is5MbFileSize) {
          formData.append(
            "file", compressedFile
          );
          // append the enquiryId to the form data
          formData.append("enquiryId", enquiryID);
          // append the documentId to the form data
          formData.append("documentId", attributes.doctype);
          formData.append("identifyDocument", [2, 3, 4, 163, 943, 27].includes(attributes.doctype));


          // push the upload promise to the list
          promises.push(
            upload(formData, () => {
              const timer = setInterval(() => {
                setTotalPercentage((prev) => {
                  return (prev + 5) % 100;
                })
              }, 50);
              return timer;
            },
              () => {
                setdocFullyUploaded(true);
              }
            )
          );
        } else if (!is5MbFileSize) {
          setWarningMessage(`File size should be less than ${attributes?.fileSize ? attributes?.fileSize
            : DEFAULT_FILE_SIZE_LIMIT} MB.`);
          setDocs([]);
          return;
        }


      }

      // wait for all the promises to resolve
      const responses = await Promise.allSettled(promises);

      const rejectedResponses = responses.filter(response => response.status === 'rejected');

      if (rejectedResponses.length) {
        if (docs.length === rejectedResponses.length) {
          setWarningMessage('Error while uploading the document please try again!');
        } else {
          setWarningMessage('Some of the documents are not uploaded successfully please try again!')
        }
      }


      setDocs(
        prevState => {
          // create a list to store the uploaded files
          let _docs = [...prevState];

          // loop through the responses
          for (let i = 0; i < responses.length; i++) {
            // get the response and the file
            const response = responses[i].value;
            const file = files[i].data;

            const isInvalidResponse = responses[i]?.status === 'rejected' ||  !response ||
            !isValueExists(response?.docId);

            if (isInvalidResponse) {
              _docs = _docs.filter(doc => doc?.uuid !== files[i]?.uuid);
              continue;
            }

            // find the document in the list
            const doc = _docs.find(doc => doc?.uuid === files[i]?.uuid);
            if (doc) {
              uploading[doc?.uuid] = false;

              if (response?.processedData) {
                doc.confidenceLevel = getHighestConfidenceLevel(response.processedData);
                doc.typeId = response?.processedData?.[0]?.type;
                doc.subTypeId = response?.processedData?.[0]?.subType;
              }

              // set the uploaded flag to true
              doc.isUploaded = true;
              doc.isNew = true;
              // update the doc data
              doc.data = {
                createdAt: new Date(file.lastModified),
                url: response?.docId,
                fileName: file.name,
              };
            }

          }


          // set the value of the field
          handleChange(_docs.map(doc => doc.data), fieldId);

          return _docs;
        }
      );
    } catch (e) {
      setTotalPercentage(0);
      console.error("getting error while uploading file", e);
    }
  }

  /**
   *@description: function to get the highest confidence level from the processed data
   * @param {Array} processedData
   * @returns {number}
   */
  function getHighestConfidenceLevel(processedData) {
    let confidenceLevel = 0;

    if (!Array.isArray(processedData)) return confidenceLevel;

    for (const data of processedData) {
      if (data.confidenceLevel > confidenceLevel) {
        confidenceLevel = data.confidenceLevel;
      }
    }
    return confidenceLevel
  }

  function initiateOCRPrefill(files, attempts = MAX_OCR_ATTEMPT) {
    setTimeout(
      async () => await fetchOCRData(files, attempts),
      5000,
    );
  }

  /**
   * @description - Function to make the API call to fetch the OCR data
   * If the document is received in the last 30 days.The document type matches
   * the field's doctype, and the documentId matches the uploaded files docId
   * The field is prefilled with the processed data otherwise the file is removed
   * @param {Array} files - The array of files
   * @param {Number} attemptsLeft - The number of attempts left - 3
   */
  async function fetchOCRData(files, attemptsLeft) {
    try {
      // list of docIds
      const docIds = files
        .filter(file => file.isNew)
        .map(file => file.data.url);

      // check if the docId exists in the current field value
      const docIdExists = valueRef.current.some(item => docIds.includes(item.data.url));

      // if the docId does not exist, return early
      if (!docIdExists) {
        setOcrLoading(false);
        return;
      }

      // set the OCR loading state
      !ocrLoading && setOcrLoading(true);

      // call the API to fetch the OCR data
      const data = await callCustomerOcrData({ enquiryId: enquiryID, isInternalIp: isInternalIp });


      // filter the OCR data
      const thirtyDaysAgo = moment().subtract(30, 'days');

      // filter the OCR data
      const newOCRData = data.filter(
        datum => {
          // check if the documentId matched the uploaded files
          return docIds.includes(datum.documentId)
            // check if the document was received in the last 30 days
            && moment(datum.recievedOn).isAfter(thirtyDaysAgo)
            // check if the document type matches the field's doctype
            && (datum.processedData?.[0].typeId === attributes.doctype || datum.processedData?.[0]?.subTypeId === attributes.doctype)
        }
      );


      // check if the new OCR data is available
      if (newOCRData.length) {

        // const isDocExpired = newOCRData[0].processedData?.[0]?.isDocumentExpired;

        const filesToBeSaved = [];
        const filesToBeRemoved = [];
        let errorMsg = null;


        // loop through the docIds
        for (const docId of docIds) {
          // find the OCR data for the docId
          const ocrData = newOCRData.filter(datum => datum.documentId === docId);
          //if two processed data came and one of them is expired, then we will not consider it as expired.
          const isExpiredStatus = ocrData[0]?.processedData.every(item => item.isDocumentExpired);

          // const isExpiredStatus =ocrData[0]?.processedData?.[0]?.isDocumentExpired;

          // check if the OCR data is not available
          if (!ocrData.length || isExpiredStatus) {
            /**
             * if the document is expired, remove the document if the doctype is not MULKIYA_URL
             */
            if (isExpiredStatus) {

              if (DOCTYPE.MULKIYA_URL !== attributes.doctype) {
                filesToBeRemoved.push(files.find(file => file.data.url === docId));
                let documentName = ""
                if (attributes.doctype === DOCTYPE.DRIVING_LICENCE_URL) {
                  documentName = 'DL'
                } else if (attributes.doctype === DOCTYPE.EMIRATES_ID_URL) {
                  documentName = 'Emirates'
                } else if (attributes.subType === DOCTYPE.VEHICLE_CLEARANCE_CERTIFICATE_URL1 || attributes.subType === DOCTYPE.VEHICLE_CLEARANCE_CERTIFICATE_URL2) {
                  documentName = 'VehicleClearance'
                // } else if (attributes.subType === DOCTYPE.VEHICLE_PASSING_CERTIFICATE_URL) {
                //   documentName = 'VehiclePassing'
                }
              
                errorMsg = `Uploaded ${documentName}  has expired please upload new one`;

              } else {
                // push the file to be saved (MULKIYA_URL)
                if (countryProductID === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1)
                  filesToBeSaved.push(files.find(file => file.data.url === docId));
              }
            } else {
              // remove the file if the OCR data is not available
              filesToBeRemoved.push(files.find(file => file.data.url === docId));
            }
            // continue to the next docId
            continue;
          }
          // validate uploaded document
          if (countryProductID === COUNTRY_PRODUCT_IDS.PRODUCT_ID_1) {
            const res = validateDocument(data, ocrData, enquiryData);
            if (res && res.isValid === false) {
              filesToBeRemoved.push(files.find(file => file.data.url === docId));
              // continue to the next docId
              continue;
            }
          }

          // push the file to be saved
          filesToBeSaved.push(files.find(file => file.data.url === docId));
          // get the mapping data
          await handleOcrData(ocrData, sectionId);
        }

        // save the files
        if (filesToBeSaved.length) await saveDocument(filesToBeSaved.map(file => file.data));
        // remove the incorrect OCR files
        if (filesToBeRemoved.length) removeIncorrectOcrFile(filesToBeRemoved.map(file => file.data.url), errorMsg);
      }
      // check if the attempts are left
      else if (attemptsLeft > 0) {
        // retry the API call recursively with one less attempt left
        initiateOCRPrefill(files, attemptsLeft - 1);
        return;
      }
      // remove all the files
      else {
        // if not getting any data from the OCR API, we will simply save the document
        await saveDocument(files.map(file => file.data))
      }
      // reset the OCR loading state
      setOcrLoading(false);
      dispatch(dispatchingOcrLoading(false));

    } catch (error) {
      console.error('Error:', error);
      // reset the OCR loading state
      setOcrLoading(false);
      dispatch(dispatchingOcrLoading(false));
    }
  }

  const validateDocument = (data, ocrData, enquiryData) => {
    try {
      if (!data || !ocrData || !enquiryData) return null;
      const getDocIdFromTheEnquiry = collectDocumentIds(enquiryData[0]);
      if (!getDocIdFromTheEnquiry || getDocIdFromTheEnquiry.length === 0) return null;
      let newDocData = null;
      ocrData.forEach(doc => {
        if (doc && Array.isArray(doc.processedData) && doc.processedData.length > 0) {
          doc.processedData.forEach(processedData => {
            newDocData = newDocData ? { ...newDocData, ...processedData.mappingData } : {
              documentId: doc.documentId,
              typeId: processedData.typeId,
              ...processedData.mappingData
            };
          })
        }
      })
      const activeDocs = {};
      data.forEach(doc => {
        if (doc && getDocIdFromTheEnquiry.includes(doc.documentId) && Array.isArray(doc.processedData) && doc.processedData.length > 0) {
          doc.processedData.forEach(processedData => {
            activeDocs[processedData.typeId] = activeDocs[processedData.typeId] ? { ...activeDocs[processedData.typeId], ...processedData.mappingData } : { documentId: doc.documentId, ...processedData.mappingData };
          })
        }
      })
      return checkDocuments(enquiryData[0], activeDocs, newDocData);
    } catch (error) {
      console.error("[OCR validateDocument] ", error.message);
      return { isValid: true };
    }
  }

  const checkDocuments = (enquiryData, activeDocs, newDocData) => {
    if (![DOCTYPE.MULKIYA_URL, DOCTYPE.EMIRATES_ID_URL, DOCTYPE.DRIVING_LICENCE_URL].includes(newDocData.typeId)) return { isValid: true };
    const mulkiya = activeDocs[DOCTYPE.MULKIYA_URL];
    const dl = activeDocs[DOCTYPE.DRIVING_LICENCE_URL];
    const emirate = activeDocs[DOCTYPE.EMIRATES_ID_URL];
    // sanity
    if (!mulkiya && !dl && !emirate) return { isValid: true };

    // name check
    if (newDocData.name || newDocData.firstName || newDocData.fullName) {
      const newDocName = getFullName(newDocData)
      const mulkiyaName = getFullName(mulkiya);
      const dlName = getFullName(dl);
      const emirateName = getFullName(emirate);

      if (enquiryData?.registrationTypeDD?.id === CAR_INS_TYPE.RENEW_INS) {
        if (
          (mulkiyaName && mulkiyaName !== newDocName) ||
          (dlName && dlName !== newDocName) ||
          (emirateName && emirateName !== newDocName)
        ) return {
          isValid: false,
          message: "Name not matched"
        }
      } else if (enquiryData?.registrationTypeDD?.id === CAR_INS_TYPE.CHANGE_OWNERSHIP && [DOCTYPE.EMIRATES_ID_URL, DOCTYPE.DRIVING_LICENCE_URL].includes(newDocData.typeId)) {
        if (
          (dlName && dlName !== newDocName) &&
          (emirateName && emirateName !== newDocName)
        ) return {
          isValid: false,
          message: "Name not matched"
        }
      }
    }
    return {
      isValid: true
    }
  }

  /**
   * @description - Function to remove the document from the list
   * @param uuid
   */
  async function handleRemove(uuid) {
    // remove the doc from the list
    const filteredDocs = docs.filter(doc => doc.uuid !== uuid)
    const changedFile = filteredDocs.map(doc => doc.data);
    //  deleteApi called
    try {
      const payload = {
        enquiryId,
        docUrls: docs?.filter(doc => doc.uuid === uuid).map(item => item?.data?.url).filter(item => item !== undefined)
      }
      if (payload?.docUrls?.length) {
        if (countryProductID !== COUNTRY_PRODUCT_IDS.PRODUCT_ID_2) {
          await deleteDoc(payload);
        }
        //update the state
        setDocs(filteredDocs);
        handleChange(changedFile, fieldId,);
        // if the 'docs' list is empty and view-add popup is open, close the popup
        if (filteredDocs.length === 0 && showViewAdd) setShowViewAdd(false);
      }

    } catch (e) {
      //close viewAdd popup
      setShowViewAdd(false);
      setWarningMessage('Error while deleting the document please try again!');
    }
  }

  /**
   * @description - Function to remove the incorrect OCR file
   * @param {Array<string>} docIds
   * @param {string}errorMsg
   */
  function removeIncorrectOcrFile(docIds, errorMsg = null) {
    setDocs(
      prevState => {
        // remove the incorrect OCR files
        const filteredDocs = prevState.filter(doc => !docIds.includes(doc.data.url));
        const changedFile = filteredDocs.map(doc => doc.data);
        // set the warning messag
        setWarningMessage(errorMsg ? errorMsg : OCR_ERROR);
        // update the field value
        handleChange(changedFile, fieldId);
        // return the updated docs
        return filteredDocs;
      }
    );
    dispatch(dispatchingOcrLoading(false))

  }

  function closeDraggableImage() {
    setDraggableImg({})
  }

  function downloadUrl(url) {
    if (url) {
      openUrl(url, true);
    }
  }

  function truncateString(str, maxLength) {
    if (!str) return "";
    return str.length > maxLength ? str.slice(0, maxLength) + "..." : str;
  }

  const handleCameraCapture = (file) => {
    // console.log("Handling Camera Capture: ", file);
    file.name = file.name || `${fieldId}-cam`;
    file.lastModified = Date.now();
    // Save captured picture
    onChange(file)
    // var fileURL = URL.createObjectURL(file);
    // window.open(fileURL, '_blank');
  }

  let _label = attributes?.downloadUrl ? `Upload signed${label}` : label;
  let isRequired = validations?.filter((v) => v.type === 'required')?.length;

  const handleFileSelect = async () => {

    console.log(attributes.accept);
    try {
      const results = await pick({
        allowMultiSelection: true,
        type: [types.allFiles], // Accept all file types
      });
      onChange(results); // Call the onChange function with selected files
    } catch (err) {
      if (isCancel(err)) {
        console.log('File selection was cancelled');
      } else {
        console.error('Error selecting file:', err);
      }
    }
  };


  return (
    <>
      <View style={[styles.uploadSection, fieldId === 'letterOfIntentNocUrls' && styles.letterOfIntentNocUrls]}>
        {/* {attributes.downloadUrl && <DownloadField field={field} downloadUrl={downloadUrl} />}  TODO */}
        <View style={{flexDirection: 'row', gap: 10, alignItems: 'center'}}>
          <View style={[styles.uploadFields, error ? styles.errorBoundary : null, (OCR_ENABLED?.includes(countryProductID) && isOcrField?.includes(fieldId)) ? {width: '80%'} : {width: '100%'}]}>
            <View style={styles.uploadDoc} id={fieldId}>
              <View style={styles.uploadOuter}>
                <View style={styles.container}>
                  <TouchableOpacity
                    style={[styles.buttonOuter, docs.length ? styles.validInput : null]}
                    onPress={handleFileSelect}
                    disabled={attributes.disabled}
                  />
                </View>

                <View style={styles.upldFloting}>
                  <View style={[styles.inpLabel, docs.length && styles.floatLbl]}>
                    <Text style={styles.inpTextVal} title={_label}>{truncateString(_label, !isRequired ? Platform.OS == 'android' ?  18 : 24 : Platform.OS == 'android' ? 30 : 35)}</Text>
                    {info && <Tooltip info={info} />}
                    {!isRequired && <OptionalTag />}
                  </View>
                  <View style={styles.upldFileProgress}>
                    <Text style={styles.uploadTxtValue} title={getValue(docs)}>{truncateString(getValue(docs), 14)}</Text>
                    <View style={styles.upldCircleProgress}>
                      {!!docs.length && docFullyUploaded && (
                        <View style={styles.uploadedIcon}>
                          <AntDesign name="checkcircle" color="green" size={20} />
                        </View>
                      )}
                      {!docFullyUploaded && totalPercentage < 100 && totalPercentage > 0 && (
                        <View style={styles.uploadingCircle}>
                          <CircularProgress strokeWidth={3} sqSize={22} greenLoader={true} progress={totalPercentage} />
                        </View>
                      )}
                    </View>
                  </View>
                </View>
              </View>

              {showViewAdd && !!docs.length && (
                <ViewAdd
                  docs={docs}
                  removeFile={handleRemove}
                  onChange={onChange}
                  closePopup={() => setShowViewAdd(false)}
                  draggableImg={(data) => setDraggableImg(data)}
                  enquiryId={enquiryID}
                  IS_OCR_FIELD={isOcrField}
                  label={label}
                  totalPercentage={totalPercentage}
                />
              )}
            </View>

            <View style={styles.uplopadAdd}>
              {docs.length > 0 ? (
                <TouchableOpacity onPress={() => setShowViewAdd(true)}>
                  <Text style={styles.viewAdd}>View/Add</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity style={styles.iconBoxUload} onPress={handleFileSelect}>
                  <IconUpload />
                </TouchableOpacity>
              )}
            </View>

            {ocrLoading && (
              <View style={styles.upldProgressOuter}>
                <View style={styles.upldProgressInner}></View>
              </View>
            )}
          </View>
          {OCR_ENABLED?.includes(countryProductID) && isOcrField?.includes(fieldId) && (
            <View style={{width: '18%', flexDirection: 'row', justifyContent: 'space-between'}}>
              <OcrIcon docType={attributes.doctype} label={label} fieldId={fieldId} sectionId={sectionId} />
              <CameraIcon onCapture={handleCameraCapture} />
            </View>
          )}
        </View>

        {error && !warning && <ErrorMsg msg={error} />}

      </View>

      {warning && (
        <View style={styles.warningMsg}>
          <Text style={styles.warnTxt}>{warning}</Text>
        </View>
      )}
    </>

  )
}

export default memo(UploadField);

const styles = StyleSheet.create({

});
