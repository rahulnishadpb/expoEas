import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Modal, ScrollView, Image, Linking } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { default as BorJson } from "./Bor.json";
import CustomTextInput from "../../../../common/v2/fields/customTextInput/CustomTextInput";
import Icons from "../../../../utilities/IconsV2";

import SignOnScreen from "./SignOnScreen";
import OtpVerification from "./OtpVerification";
import SuccessPage from "./SuccessPage";
import SignDigitally from "./SignDigitally";
import CropImageMweb from "./CropImageMweb";
import ShowSignatureOptions from "./ShowSignatureOptions";
import BorContext from "./BorContext";
export { useBor } from "./BorContext";
import { setEnquiries } from "../../actions/QuoteActions.js";
import ValidationUtils from "../../../../utilities/ValidationUtils.js";
import Loader from "../../../../common/v2/loader/Loader.js";
import { removeUploadedDocument, updateEnquiry, removeSignatureBackground, upload, getsignedurl } from "../../../v2/quotesV2/api/quoteApiCall.js";
import styles from "./BorDetailStyle.js";


let OPTIONS = [
    {
        label: "Sign on screen",
        icon: Icons.IC_PEN,
        key: "signatureCanvas",
        page: "MOVE_TO_SIGN_CANVAS",
    },
    {
        label: "Camera",
        icon: Icons.IC_CAMERA || Icons.IC_PHONE_CALL, // Fallback if camera icon doesn't exist
        key: "camera",
        page: "MOVE TO CAMERA",
    },
    {
        label: "Upload",
        icon: Icons.IC_DOWNLOAD || Icons.IC_INFORMATION, // Fallback if upload icon doesn't exist
        key: "upload",
        page: "MOVE TO UPLOAD",
    },
];

const BOR_DESCRIPTION = 'This is to confirm that I have appointed Policybazaar Middle East to arrange the renewal quotation from {InsurerName} and proceed with insurance Policy. Please proceed to make the necessary arrangements similar to last year and get the best rate.';

/**
 * CloseBorModal function handle closing of modal.
 * @param {Function} handleBorPopup from props
 */
const CloseBorModal = ({ handleBorPopup }) => {
    return (
        <View style={styles.closeModalContainer}>
            <TouchableOpacity
                style={styles.backdrop}
                activeOpacity={1}
                onPress={handleBorPopup}
            />
            <TouchableOpacity
                style={styles.closeButton}
                onPress={handleBorPopup}
                activeOpacity={0.7}
            >
                <Image
                    source={Icons.IC_CROSS || Icons.IC_CLOSED_QUERY}
                    style={styles.closeIcon}
                    resizeMode="contain"
                />
            </TouchableOpacity>
        </View>
    );
};

const BorDetail = (props) => {
    const dispatch = useDispatch();
    const enquiryId = useSelector((state) => state.quotesReducer.enquiries?.[0]?.enquiryId);
    const countryProductId = useSelector((state) => state.quotesReducer.countryProductId);
    const allEnquiries = useSelector((state) => state.quotesReducer.enquiries);
    const refUrl = useSelector((state) => state.quotesReducer.refUrl);

    const {
        handleBorPopup,
        title,
        PreviousInsurerName,
        proceedToCheckout,
        quote,
        enquiries,
    } = props;

    const updateEnquiries = (updateData) => dispatch(setEnquiries(updateData));

    const [fieldData, setFieldData] = useState(BorJson.fields);
    const [disbaledSignDigitally, setdisbaledSignDigitally] = useState(true);
    const [signDigitalOptions, setSignDigitalOption] = useState({
        firstPage: true,
        signatureOptions: false,
        signatureCanvas: false,
        cropPage: false,
        upload: false,
        verify: false,
        success: false,
    });
    const [signFlow, setSignFlow] = useState({
        isSignCanvas: false,
        previouslyUploaded: false,
        camera: false,
        upload: false,
    });
    const [BorFile, setBorFile] = useState("");
    const [docId, setDocId] = useState({ uploadDocUrl: "", removeDocUrl: "" });
    const [isLoading, setisLoading] = useState(false);
    const [prevSignature, setPrevSignature] = useState("");
    const [croppedImgInfo, setCroppedImgInfo] = useState({});
    const [uploadError, setUploadError] = useState("");
    const [borDocUrl, setBorDocUrl] = useState("");
    const [isModalVisible, setIsModalVisible] = useState(true);

    /**
     *  setting default value to disabled field
     */
    useEffect(() => {
        const updatedFields = fieldData.map((field) => {
            if (field.fieldId === "PreviousInsurerName") {
                return {
                    ...field,
                    value: PreviousInsurerName,
                };
            }
            return field;
        });
        setFieldData(updatedFields);
    }, []);

    /**
     * validateField function validate all the fields
     * @param {object} field
     * @param {string} value
     * @return {*} - returns res
     */
    const validateField = (field, value) => {
        let res = { valid: true, errorMessage: "", type: "" };

        if (field.validations && field.validations.length > 0) {
            for (const element of field.validations) {
                let validation = element;
                res.type = validation.type;
                switch (validation.type) {
                    case "required":
                        if (
                            field.attributes.required &&
                            (value === "" ||
                                value === undefined ||
                                value === null ||
                                (Array.isArray(value) && value.length == 0))
                        ) {
                            res.valid = false;
                            res.errorMessage = validation.errorMessage;
                            return res;
                        }
                        break;
                    case "regex":
                        if (ValidationUtils.checkValueExists(value)) {
                            value = typeof value === "boolean" ? value.toString() : value;
                            let regex = new RegExp(validation.pattern);
                            if (!regex.test(value)) {
                                res.valid = false;
                                res.errorMessage = validation.errorMessage;
                                return res;
                            }
                        }
                        break;
                    default:
                        break;
                }
            }
            return res;
        } else {
            return res;
        }
    };

    /**
     * handleChange function  call validation function on  selected fields and set value and error
     * @param {string} id -  fieldId
     * @param {string} value
     */
    const handleChange = (id, value) => {
        const updatedFields = fieldData.map((field) => {
            if (field.fieldId === id) {
                let validate = validateField(field, value);
                return {
                    ...field,
                    value,
                    error: !validate.valid,
                    errorMessage: validate.errorMessage,
                };
            }
            return field;
        });
        if (updatedFields) setFieldData(updatedFields);
    };

    /**
     * handleSignDigitally function  call validation function and if no error found we will setting disabled attribute.
     */
    const handleSignDigitally = () => {
        const updatedFields = fieldData.map((field) => {
            const validate = validateField(field, field.value);
            return {
                ...field,
                error: !validate.valid,
                errorMessage: validate.errorMessage,
            };
        });
        const errorFound = updatedFields.some((data) => data.error);
        setFieldData(updatedFields);
        if (!errorFound) {
            setdisbaledSignDigitally(false);
            console.log("digital", enquiries?.digitalSignatureUrls?.[0]?.url);
            if (enquiries?.digitalSignatureUrls?.[0]?.url) {
                getPreviouslyUploadedFile(enquiries?.digitalSignatureUrls?.[0]?.url);
            }
            handleScreens("MOVE_TO_SIGN_OPTIONS");
        } else {
            setdisbaledSignDigitally(true);
        }
    };

    /**
     * uploadDocument function   calling uploadDocument API and save the doc in enquiry.
     * Note: React Native handles file compression differently - removed browser-image-compression
     */
    const uploadDocument = async (file, compressFile = false, type = "") => {
        setisLoading(true);
        let fileObj = file;

        // In React Native, files come as objects with uri, type, name properties
        // Compression is typically handled server-side or using react-native-image-resizer if needed
        // For now, we'll use the file as-is
        if (file && file.size) {
            let fileSizeInKB = file.size / 1024;
            if (fileSizeInKB > 100 && compressFile) {
                // Note: Client-side compression would require react-native-image-resizer
                // For now, we'll proceed with the original file
                console.log("File size:", fileSizeInKB, "KB - consider server-side compression");
            }
        }

        let docType = 53;
        let reqData = {
            file: fileObj,
            documentId: docType,
            enquiryId: enquiryId,
        };
        console.log("reqDatafile", reqData);
        if (reqData.file) {
            try {
                let getImg = await upload(reqData, countryProductId, refUrl);
                console.log("getImg", getImg);

                if (getImg.docId) {
                    setisLoading(false);
                    setBorFile(fileObj);
                    let docId = getImg.docId;
                    setDocId((prev) => ({ ...prev, uploadDocUrl: docId }));
                    const digitalSignatureUrls = [
                        {
                            fileName: fileObj.name || fileObj.filename || "signature.jpg",
                            url: docId,
                            updatedBy: `By ${enquiries?.name}`,
                        },
                    ];
                    let param = {
                        digitalSignatureUrls,
                        enquiryId: enquiryId,
                    };
                    await callEnquiryApi(param);

                    // update enquiries in store, add digitalSignatureUrls key
                    const updated = allEnquiries.map((enquiry) => {
                        return enquiry.enquiryId === enquiryId
                            ? { ...enquiry, digitalSignatureUrls }
                            : enquiry;
                    });
                    updateEnquiries(updated);
                    handleScreens("MOVE_TO_OTP");
                } else {
                    setisLoading(false);
                    setUploadError(
                        "We're sorry you're having trouble uploading an Signature!"
                    );
                    setTimeout(() => {
                        setUploadError("");
                    }, 5000);
                }
            } catch (error) {
                setisLoading(false);
                setUploadError(
                    "We're sorry you're having trouble uploading an Signature!"
                );
                setTimeout(() => {
                    setUploadError("");
                }, 5000);
                console.error("Upload error:", error);
            }
        }
    };

    /**
     * calling enquiry Api (PUT call) on success response of verify
     */
    const callEnquiryApi = async (param) => {
        try {
            await updateEnquiry(param, refUrl, countryProductId);
        } catch (error) {
            console.log("enquiry Put err----->", error);
        }
    };

    const getPreviouslyUploadedFile = async (prevurl) => {
        try {
            let param = {
                enquiryId: enquiryId,
                url: prevurl,
            };
            getsignedurl(param, refUrl).then((res) => {
                if (res?.ttlDocUrl) setPrevSignature(res?.ttlDocUrl);
            });
        } catch (error) {
            console.log("get SignedUrl err---->", error);
        }
    };

    /**
     * hanldePageMovement move page to thier mentioned type
     * @param {string} type
     */
    const handleScreens = (type) => {
        const screens = {
            firstPage: false,
            signatureOptions: false,
            signatureCanvas: false,
            cropPage: false,
            upload: false,
            verify: false,
            success: false,
        };
        switch (type) {
            case "MOVE_TO_SIGN_OPTIONS":
                screens.signatureOptions = true;
                break;
            case "MOVE_TO_SIGN_CANVAS":
                screens.signatureCanvas = true;
                break;
            case "MOVE_TO_OTP":
                screens.verify = true;
                break;
            case "MOVE_TO_SUCCESS":
                screens.success = true;
                screens.firstPage = true;
                break;
            case "MOVE_TO_SIGN/CROP_PAGE":
                if (signFlow.isSignCanvas) {
                    screens.signatureCanvas = true;
                } else if (signFlow.camera || signFlow.upload) {
                    screens.cropPage = true;
                }
                break;

            case "MOVE_TO_FIRST_PAGE":
                screens.firstPage = true;
                break;
            case "MOVE_TO_CROP_PAGE":
                screens.cropPage = true;
                break;
            default:
                break;
        }
        setSignDigitalOption(screens);
    };

    /**
     * handleSignatureFlow set the signature flow whhether it is from canvas ,camera ,
     * uplaod or we are going with prev image (enq api)
     * @param {string} type
     */
    const handleSignatureFlow = (type) => {
        const options = {
            isSignCanvas: false,
            previouslyUploaded: false,
            camera: false,
            upload: false,
        };
        switch (type) {
            case "PREVIOUSLY_UPLOADED":
                options.previouslyUploaded = true;
                break;
            case "MOVE_TO_SIGN_CANVAS":
                options.isSignCanvas = true;
                break;
            case "MOVE TO CAMERA":
                options.camera = true;
                break;
            default:
                break;
        }
        setSignFlow(options);
    };

    /**
     * handleRemoveSignature  calls the removeDocument Api
     */
    const handleRemoveSignature = async () => {
        setisLoading(true);
        let param = {
            enquiryId: enquiryId,
            docUrls: [
                docId.uploadDocUrl || enquiries?.digitalSignatureUrls?.[0]?.url,
                borDocUrl?.[0]?.url,
            ],
        };
        const res = await removeUploadedDocument(param, refUrl);
        setisLoading(false);
        if (res.success) {
            handleScreens("MOVE_TO_FIRST_PAGE");
            setBorFile("");
            setDocId("");
            setBorDocUrl("");
            // update enquiry in store, remove digitalSignatureUrls key and isBorRequired key
            const updated = allEnquiries.map(({ digitalSignatureUrls, ...enquiry }) => {
                return enquiry.enquiryId === enquiryId
                    ? { ...enquiry, isBorRequired: true }
                    : enquiry;
            });

            updateEnquiries(updated);
        }
        
    };

    /**
     *  handleDownloadBor function calls enquiry and signed url Api and  show the uploaded
     * Doc in next page.
     */
    const handleDownloadBor = async () => {
        try {
            setisLoading(true);
            const downloadParam = {
                enquiryId: enquiryId,
                url: borDocUrl?.[0]?.url,
            };
            let pdfDownloadedRes = await getsignedurl(downloadParam, refUrl);
            if (pdfDownloadedRes?.ttlDocUrl) {
                setisLoading(false);
                const url = pdfDownloadedRes?.ttlDocUrl;
                if (url) {
                    Linking.openURL(url).catch((err) =>
                        console.error("Error opening URL:", err)
                    );
                }
            }
        } catch (error) {
            console.log("error while downloading BOR", error);
            setisLoading(false);
        }
    };

    /**
     * procced button either move to checkout page or to Quote page depends on cond.
     */
    const proceedButton = () => {
        // if button  is price on  request we will move to quote page other wise we will move to checkout page
        if (quote?.referral?.isReferral) {
            handleBorPopup();
        } else {
            proceedToCheckout(quote);
        }
    };

    /**
     * BorVerifiedSuccesfully after successfull verification of Bor we will update enquiry.
     */
    const BorVerifiedSuccesfully = (updatedEnquiry) => {
        updateEnquiries(updatedEnquiry);
    };

    // calling removing signature background
    const handleRemoveBackgroundSignature = async () => {
        try {
            let param = {
                enquiryId: enquiryId,
                imageUrl: docId.uploadDocUrl,
            };
            await removeSignatureBackground(param, refUrl);
        } catch (error) {
            console.log("signaturebackground error---->", error);
        }
    };

    const contextData = {
        uploadDocument,
        handleScreens,
        handleRemoveSignature,
        handleDownloadBor,
        proceedButton,
        handleSignDigitally,
        getPreviouslyUploadedFile,
        handleSignatureFlow,
        handleRemoveBackgroundSignature,
        BorVerifiedSuccesfully,
        quote,
        signDigitalOptions,
        BorFile,
        fieldData,
        handleBorPopup,
        disbaledSignDigitally,
        prevSignature,
        signFlow,
        uploadError,
        croppedImgInfo,
        borDocUrl,
    };

    const { firstPage, signatureOptions, verify, success, cropPage } =
        signDigitalOptions;

    const descriptionText = BOR_DESCRIPTION.replace(
        "{InsurerName}",
        PreviousInsurerName
    );

    return (
        <Modal
            visible={isModalVisible}
            transparent={true}
            animationType="fade"
            onRequestClose={handleBorPopup}
        >
            <BorContext.Provider value={contextData}>
                {isLoading && <Loader />}
                {firstPage ? (
                    <View style={styles.modalContainer}>
                        <View style={styles.modalInner}>
                            <CloseBorModal handleBorPopup={handleBorPopup} />
                            <View style={styles.modalBody}>
                                <View style={styles.header}>
                                    <Text style={styles.headerTitle}>{title}</Text>
                                </View>
                                <ScrollView
                                    style={styles.scrollView}
                                    contentContainerStyle={styles.scrollContent}
                                    showsVerticalScrollIndicator={false}
                                >
                                    <View style={styles.formContainer}>
                                        {fieldData.map((data, index) => {
                                            return (
                                                <CustomTextInput
                                                    key={data.fieldId}
                                                    title={data.label || data.displayName}
                                                    placeholder={data.placeholder || ""}
                                                    value={data.value || ""}
                                                    disabled={success ? true : false}
                                                    onChange={(value) =>
                                                        handleChange(data.fieldId, value)
                                                    }
                                                    errorMessageProp={data.errorMessage}
                                                    isErrorProp={data.error}
                                                />
                                            );
                                        })}
                                    </View>
                                    <View style={styles.disclaimerContainer}>
                                        <Text style={styles.disclaimerText}>
                                            <Text style={styles.disclaimerStrong}>Disclaimer:</Text>
                                            {" "}
                                            {descriptionText}
                                        </Text>
                                    </View>
                                    {success ? <SuccessPage /> : <SignDigitally />}
                                </ScrollView>
                            </View>
                        </View>
                    </View>
                ) : (
                    <View style={styles.pagesContainer}>
                        {signDigitalOptions.signatureOptions && (
                            <ShowSignatureOptions
                                signOptions={OPTIONS}
                                setFileData={(data) => {
                                    setBorFile(data);
                                }}
                            />
                        )}
                        {signDigitalOptions.signatureCanvas && <SignOnScreen />}
                        {signDigitalOptions.verify && (
                            <OtpVerification
                                setBorVerifiedDoc={(data) => {
                                    setBorDocUrl(data);
                                }}
                            />
                        )}
                        {cropPage && (
                            <CropImageMweb
                                enquiryID={enquiryId}
                                onSuccess={(data) => {
                                    setCroppedImgInfo(data);
                                }}
                                enquiries={enquiries}
                            />
                        )}
                    </View>
                )}
            </BorContext.Provider>
        </Modal>
    );
};

export default BorDetail;
