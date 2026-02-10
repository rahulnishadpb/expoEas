import React from 'react';
import {AttachmentPicker} from './AttachmentPicker';

/**
 * RNUploadDownload class
 */
// const uploadUrl1 = 'http://buz.co/rnfs/upload-tester.php'; //TODO change to s3

export default class RNUploadDownload {
  // /**
  //  * Start uploading
  //  * @param {*} id
  //  */
  // static resumeUploading(id) {
  //   RNFS.resumeUpload(id);
  // }
  // /**
  //  * Stop uploading
  //  * @param {*} id
  //  */
  // static stopUploading(id) {
  //   RNFS.stopUpload(id);
  // }
  // /**
  //  * Upload file
  //  * @param {*} fileName
  //  */
  // static uploadFiles(files, callback) {
  //   // const updatedFiles = files;
  //   for (let file of files) {
  //     RNUploadDownload.uploadFile(file, data => {
  //       if (callback) {
  //         callback(data);
  //       }
  //     });
  //   }
  // }
  // /**
  //  * Upload file
  //  * @param {*} fileName
  //  */
  // static uploadFile(file, callback) {
  //   //start
  //   const uploadProgress = response => {
  //     let percentage = Math.floor(
  //       (response.totalBytesSent / response.totalBytesExpectedToSend) * 100,
  //     );

  //     if (callback) {
  //       callback({
  //         id: file.id,
  //         perc: percentage,
  //         isUploadSuccessful: false,
  //         jobId: response.jobId,
  //       });
  //     }
  //   };

  //   const uploadBegin = res => {};
  //   const options = {
  //     toUrl: uploadUrl1,
  //     files: [
  //       {
  //         filename: file.filename,
  //         name: file.name,
  //         filetype: file.filetype,
  //         filepath: file.filepath,
  //       },
  //     ],
  //     method: 'POST',
  //     // headers: {
  //     //   'Content-Type': 'multipart/form-data',
  //     // },
  //     begin: uploadBegin,
  //     progress: uploadProgress,
  //     beginCallback: uploadBegin, // Don't ask me, only way I made it work as of 1.5.1
  //     progressCallback: uploadProgress,
  //   };

  //   const ret = RNFS.uploadFiles(options);
  //   return ret.promise
  //     .then(res => {
  //       let isUploadSuccessful = false;
  //       if (res.statusCode == 200) {
  //         isUploadSuccessful = true;
  //         const response = JSON.parse(res.body);
  //       } else {
  //         isUploadSuccessful = false;
  //       }
  //       if (callback) {
  //         callback({
  //           id: file.id,
  //           perc: 100,
  //           isUploadSuccessful,
  //           error: isUploadSuccessful ? '' : 'Something went wrong',
  //           jobId: res.jobId,
  //         });
  //       }
  //     })
  //     .catch(err => {
  //       if (callback) {
  //         callback({
  //           id: file.id,
  //           perc: 100,
  //           isUploadSuccessful: false,
  //           error: 'Something went wrong',
  //           jobId: ret.jobId,
  //         });
  //       }
  //       RNUploadDownload.showError(err);
  //     });
  // }
  // /**
  //  * Upload file
  //  * @param {*} fileName
  //  */
  // static uploadFile(files) {
  //   console.log('uploadFile files', files);
  //   // for (const res of files) {

  //   // }
  //   // const uploadSrc = `${RNFS.DocumentDirectoryPath}/${fileName}`;

  //   // const uploadSrc = `${RNFS.DocumentDirectoryPath}/upload.txt`;

  //   // RNFS.writeFile(file, 'Upload', 'utf8')
  //   //   .then(() => {
  //   ////start
  //   const uploadProgress = data => {
  //     console.log('uploadFile progress1 data', data);
  //     const percentage =
  //       (100 * data.totalBytesSent) / data.totalBytesExpectedToSend || 0;
  //     console.log('uploadProgress percentage', percentage);
  //     const text = JSON.stringify(data);
  //     console.log('uploadFile progress1', text);
  //   };

  //   const uploadBegin = res => {
  //     jobId = res.jobId;
  //   };
  //   const options = {
  //     toUrl: uploadUrl1,
  //     files: files,
  //     method: 'POST',
  //     // headers: {
  //     //   'Content-Type': 'multipart/form-data',
  //     // },
  //     begin: uploadBegin,
  //     progress: uploadProgress,
  //     beginCallback: uploadBegin, // Don't ask me, only way I made it work as of 1.5.1
  //     progressCallback: uploadProgress,
  //   };

  //   const ret = RNFS.uploadFiles(options);
  //   console.log('uploadFile progress1 ret', ret);

  //   jobId = ret.jobId;

  //   return ret.promise
  //     .then(res => {
  //       console.log('Upload successful1', res);
  //       if (res.statusCode == 200) {
  //         const response = JSON.parse(res.body);
  //         console.log('Upload successful2', response);

  //         console.log('FILES UPLOADED!'); // response.statusCode, response.headers, response.body
  //       } else {
  //         console.log('SERVER ERROR');
  //       }
  //     })
  //     .catch(err => RNUploadDownload.showError(err));
  //   //end
  //   // })
  //   // .catch(err => RNUploadDownload.showError(err));
  // }

  // /**
  //  * Upload file
  //  * @param {*} fileName
  //  */
  // static uploadFileAndroid(filePath) {
  //   console.log('filePath11111', filePath);
  //   fetch(
  //     'POST',
  //     uploadUrl1,
  //     {
  //       'Content-Type': 'multipart/form-data',
  //     },
  //     wrap(filePath),
  //   );
  // }

  // static showError(err) {
  //   console.log(`ERROR: Code: ${err.code}\n Message: ${err.message}`);
  // }

  // static async openCamera(selectFile) {
  //   let attachmentPicker = new AttachmentPicker('upload', selectFile);
  //   attachmentPicker
  //     .pickCamera()
  //     .then(response => {
  //       if (response && Array.isArray(response)) {
  //         RNUploadDownload.uploadFile(response);
  //       }
  //     })
  //     .catch(err => {
  //       console.log('err', err);
  //     });
  // }

  // static async openGallery(selectFile) {
  //   let attachmentPicker = new AttachmentPicker('upload', selectFile);
  //   attachmentPicker
  //     .pickGallery()
  //     .then(response => {
  //       if (response && Array.isArray(response)) {
  //         RNUploadDownload.uploadFile(response);
  //       }
  //     })
  //     .catch(err => {
  //       console.log('err', err);
  //     });
  // }

  static async openDocumentPicker(selectFile, attributes) {
    let attachmentPicker = new AttachmentPicker(
      'upload',
      selectFile,
      attributes,
    );
    attachmentPicker
      .pick()
      .then(response => {
        if (response && Array.isArray(response)) {
          RNUploadDownload.uploadFile(response);
        }
      })
      .catch(err => {
        console.log('err', err);
      });
  }
}
