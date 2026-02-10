import event from 'events';
import * as _ from 'lodash';
import UrlBuilder from './UrlBuilder';
import Service from './Services';
import {BaseUrl, getHeaders} from './Configs';
import store from '../../store';

const e = new event.EventEmitter();
e.setMaxListeners(0);
const SLICE_NUMBER = 12;
const UploadService = {
  UploadFile: UploadFile,
  event: e,
};

function UploadFile(index, f, file, config, payload) {
  let options = {
    file: file,
    uploaded: 0,
    isUploading: false,
    isFailed: false,
    isPaused: false,
    start: 0,
    end: 0,
    fileName: file.name,
    document: config.document || 'document',
    organization: config.organization || 'policybazaarUAE',
    uploadUrl: getUploadUrl(file.uploadUrl),
    driver: config.driver || 'aws',
    isNetworkPaused: false,
    isUploadComplete: false,
    index: index,
    sequence: 0,
  };

  this.file = file;
  this.uploaded = options.uploaded;
  this.isUploading = options.isUploading;
  this.isPaused = options.isPaused;
  this.isFailed = options.isFailed;
  this.start = options.start;
  this.end = options.end;
  this.fileName = options.fileName;
  this.document = options.document;
  this.documentId = options.documentId;
  this.journey = options.journey;
  this.leadId = options.leadId;
  this.sliceSize = options.sliceSize;
  this.uploadUrl = options.uploadUrl;
  this.organization = options.organization;
  this.driver = options.driver;
  this.isNetworkPaused = options.isNetworkPaused;
  this.isUploadComplete = options.isUploadComplete;
  this.actualFileName = file.name;
  this.payload = payload;
  this.options = options;
  this.networkRetry = 0;
  this.index = options.index;
  this.sequence = options.sequence;

  this.pause = function() {
    this.isPaused = true;
  };
  this.networkPause = function() {
    if (!this.isUploadComplete) {
      e.emit('onNetworkPause', {document: this.document, index: this.index});
      this.isNetworkPaused = true;
    }
  };

  this.cancel = function() {
    this.file = null;
    f[this.document] = null;
    if (!this.isUploadComplete && this.isNetworkPaused) {
      e.emit('onCancel', {
        file: f,
        document: this.document,
        index: this.index,
      });
    }
  };

  this.retry = function(sequence, callback) {
    if (!this.isUploadComplete) {
      e.emit('onResume', {
        file: f,
        index: this.index,
      });
    }
    this.isPaused = false;
    this.isNetworkPaused = false;
    this.isFailed = false;
    this.isUploading = true;
    this.processFile(this, sequence, this.index, function(err, res, file1) {
      if (!_.isNil(err)) {
        if (!_.isNil(this) && err) {
          e.emit('onUploadFailed', {
            file: file1,
            error: err && err.error ? err.error : 'Please retry',
            document: this.document,
            index: index,
          });
        }
      }
      if (typeof callback === 'function') {
        callback(err, res, f);
      }
    });
  };

  this.remove = function() {
    f[this.document] = null;
  };

  this.begin = function(sequence, callback) {
    // reset value for file ......
    this.uploaded = 0;
    this.isFailed = false;
    this.start = 0;
    this.fileName = null;
    this.isUploading = true;
    this.isPaused = false;
    this.sequence = sequence;

    // ready to upload file.......
    this.processFile(this, sequence, this.index, function(err, res, file1) {
      if (!_.isNil(err) && err) {
        e.emit('onUploadFailed', {
          file: file1,
          error: err && err.error ? err.error : 'Please retry',
          index: index,
        });
      }
      callback(err, res, f);
    });
  };
}

/**
 * Get signed url
 * @param {*} data
 */
export function getSignedUrl(data) {
  const {countryProductId, enquiryId, refererUrl, files, docType} = data;
  const URL = getPostSignedUrl();
  const deviceData = store.getState().DeviceReducer;
  const headers = {
    ...getHeaders(),
    deviceUuid: deviceData.deviceUuid,
    refererurl: refererUrl,
  };
  const modifiedFiles = [];
  for (let key in files) {
    if (files.hasOwnProperty(key)) {
      modifiedFiles.push({
        fileName: files[key].filename || files[key].name,
        docType: parseInt(docType || 1, 10),
      });
    }
  }

  const body = {
    enquiryId: enquiryId,
    countryProductId: countryProductId,
    files: modifiedFiles,
  };
  return Service.getInstance.post(URL, body, {
    isHandlerEnabled: true,
    headers,
  });
}

function getPostSignedUrl() {
  let urlBuilder = new UrlBuilder(`${BaseUrl()}/user/upload_url`);
  return urlBuilder.build();
}

/**
 * Upload url.
 */
function getUploadUrl(url) {
  let urlBuilder = new UrlBuilder(url);
  return urlBuilder.build();
}

UploadFile.prototype.processFile = function(f, sequence, index, callback) {
  if (f.file === null || f.file === undefined || f.isUploadComplete) {
    return;
  }
  let file = f.file;
  let size = file.size;
  let extention =
    file.name.substring(file.name.lastIndexOf('.') + 1, file.name.length) ||
    file.name;
  let start = f.start;
  let fileUniqueId = f.fileName;
  let organization = f.organization;
  let uploadUrl = f.uploadUrl;
  let driver = f.driver;
  this.sequence = sequence;
  let timer = null;
  timer = setTimeout(function() {
    loop();
  }, 1);

  function loop() {
    if (f.file === null || f.file === undefined) {
      return;
    }

    // check if request should be processed or not........
    if (!f.isUploading || f.isPaused || f.isFailed || f.isNetworkPaused) {
      return;
    }

    // let s = slice(file, start, end);
    let requestData = {
      file: file,
      start: start,
      size: size,
      fileExtention: extention,
      fileName: fileUniqueId,
      uploadUrl: uploadUrl,
      organization: organization,
      driver: driver,
      sequence: sequence,
      actualFileName: f.actualFileName,
      index: index,
    };
    _.assign(requestData, f.payload);

    send(requestData, function(err, response, uploadProgress) {
      if (err !== null) {
        if (err.status === 0 && f.networkRetry < 3) {
          f.networkRetry++;
          if (timer) {
            clearTimeout(timer);
          }
          timer = setTimeout(function() {
            loop();
          }, 2000);
        } else {
          if (timer) {
            clearTimeout(timer);
          }
          e.emit('onUploadError', {
            file: f,
            sequence: sequence,
            index: requestData.index,
            error: 'Please retry',
          });
          callback(err, null, f);
        }
      } else if (uploadProgress) {
        if (uploadProgress.end >= uploadProgress.start) {
          f.size = uploadProgress.end;
          f.uploaded = uploadProgress.start;
          f.sequence = sequence;
          e.emit('onChunkProcessed', {
            file: f,
            sequence: sequence,
            index: index,
          });
          // if (timer) {
          //   clearTimeout(timer);
          // }
        }
      } else if (response) {
        f.isUploadComplete = true;
        f.sequence = sequence;
        e.emit('onUploadComplete', {
          file: f,
          sequence: sequence,
          index: index,
        });
        if (typeof callback === 'function') {
          callback(null, response, f);
        }
      } else {
      }
    });
  }

  function send(requestData, apiCallback) {
    var xhr = new XMLHttpRequest();
    xhr.upload.onprogress = function(progressEvent) {
      if (progressEvent.lengthComputable) {
        const uploadProgress = {
          start: progressEvent.loaded,
          end: progressEvent.total,
        };
        apiCallback(null, null, uploadProgress);
      }
    };

    xhr.onload = function() {
      if (xhr.status !== 200) {
        apiCallback(xhr.response);
      } else {
        apiCallback(null, xhr.responseURL, null);
      }
    };

    xhr.onerror = function() {
      apiCallback({error: xhr.statusText, status: xhr.status});
    };
    xhr.open('PUT', requestData.uploadUrl, true);
    xhr.setRequestHeader(
      'Content-Type',
      requestData.file.filetype || requestData.file.type,
    );
    let fileInfo = {};
    if (requestData.file.file) {
      xhr.send(requestData.file.file);
    } else if (requestData.file) {
      fileInfo = {
        type: requestData.file.filetype || requestData.file.type,
        name: requestData.file.filename || requestData.file.name,
      };
      if (requestData.file.uri) {
        fileInfo.uri = requestData.file.uri;
      }
      xhr.send(fileInfo);
    }
  }
};

export default UploadService;
