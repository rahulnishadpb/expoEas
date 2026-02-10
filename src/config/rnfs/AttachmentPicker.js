import {Platform, ActionSheetIOS} from 'react-native';
import {pick, isCancel} from '@react-native-documents/picker';
import ImageCropPicker from 'react-native-image-crop-picker';
import {capitalize} from 'lodash';
import {
  requestCameraPermission,
  requestReadExternalStorage,
} from './PermissionAndroid';

export class AttachmentPicker {
  constructor(documentType, selectFile, attributes) {
    this._captions = {
      image: 'Take a photo',
      gallery: 'Gallery',
      document: 'Document',
      cancel: 'Cancel',
      title: 'Pick type of media',
    };
    this.documentType = documentType;
    this.selectFile = selectFile;
    this.attributes = attributes;
  }

  pick = () => {
    if (Platform.OS === 'ios') {
      return this._pickIOS();
    }
  };

  pickDocument = () => {
    return new Promise((resolve, reject) => {
      return this._pickDocument(resolve, reject);
    });
  };

  _pickIOS = () => {
    return new Promise((resolve, reject) => {
      const {image, gallery, document, cancel, title} = this._captions;
      const options = [image, gallery, document, cancel];
      const handlers = [
        this.pickCamera,
        this.pickGallery,
        this._pickDocument,
        this._pickClosed,
      ];
      const cancelButtonIndex = options.indexOf(cancel);

      ActionSheetIOS.showActionSheetWithOptions(
        {options, cancelButtonIndex, title},
        buttonIndex => {
          handlers[buttonIndex](resolve, reject);
        },
      );
    });
  };

  onImageSelect = async imageData => {
    const images = [];
    if (imageData && Array.isArray(imageData)) {
      let isAllowedExtensionError = false;
      let isFileSizeError = false;
      const allowedExtensions = /(\.jpg|\.jpeg|\.png|\.pdf|\.heic)$/i;

      for (let i in imageData) {
        const image = imageData[i];
        const {size, filename, path, mime, sourceURL} = image;
        //find size 5mb
        let fileSize = size / 1024 / 1024;
        const isAllowedExtensions = allowedExtensions.exec(path || filename);
        const is5MbFileSize =
          fileSize <=
          (this.attributes && this.attributes.fileSize
            ? this.attributes.fileSize
            : 5);
        if (!isAllowedExtensions) {
          isAllowedExtensionError = true;
        }
        if (!is5MbFileSize) {
          isFileSizeError = true;
        }
        if (isAllowedExtensions && is5MbFileSize) {
          let originalName = filename;
          if (!originalName) {
            if (path) {
              const pathArray = path.split('/');
              originalName =
                pathArray && pathArray.length
                  ? pathArray[pathArray.length - 1]
                  : '';
            }
          }
          if (!originalName) {
            originalName = `${capitalize(
              this.documentType,
            )}_${new Date().getTime()}.jpg`;
          }
          let uri = path;
          if (Platform.OS === 'ios' && sourceURL) {
            uri = sourceURL.replace('file://', '');
          }
          const file = {
            filename: originalName,
            name: originalName,
            filetype: mime,
            uri: uri,
            id: parseInt(i, 10),
            size: size,
            path: path,
          };
          images.push(file);
        }
      }
      this.selectFile(images, isAllowedExtensionError, isFileSizeError);
    } else {
      let images = [];
      let isAllowedExtensionError = false;
      let isFileSizeError = false;
      const allowedExtensions = /(\.jpg|\.jpeg|\.png|\.pdf|\.heic)$/i;

      const {size, filename, path, mime, sourceURL} = imageData;
      //find size 5mb
      let fileSize = size / 1024 / 1024;
      const isAllowedExtensions = allowedExtensions.exec(path || filename);
      const is5MbFileSize =
        fileSize <=
        (this.attributes && this.attributes.fileSize
          ? this.attributes.fileSize
          : 5);
      if (!isAllowedExtensions) {
        isAllowedExtensionError = true;
      }
      if (!is5MbFileSize) {
        isFileSizeError = true;
      }
      if (isAllowedExtensions && is5MbFileSize) {
        let originalName = filename;
        if (!originalName) {
          if (path) {
            const pathArray = path.split('/');
            originalName =
              pathArray && pathArray.length
                ? pathArray[pathArray.length - 1]
                : '';
          }
        }
        if (!originalName) {
          originalName = `${capitalize(
            this.documentType,
          )}_${new Date().getTime()}.jpg`;
        }
        let uri = path;
        if (Platform.OS === 'ios' && sourceURL) {
          uri = sourceURL.replace('file://', '');
        }
        images.push({
          filename: originalName,
          name: originalName,
          filetype: mime,
          uri: uri,
          id: parseInt(0, 10),
          size: size,
          path: path,
        });
      }
      this.selectFile(images, isAllowedExtensionError, isFileSizeError);
    }
  };

  pickGallery = () => {
    requestReadExternalStorage(status => {
      if (status) {
        ImageCropPicker.openPicker({
          multiple: true,
          maxFiles: 10,
          mediaType: 'photo',
        }).then(images => {
          this.onImageSelect(images);
        });
      }
    });
  };

  pickCamera = () => {
    requestCameraPermission(status => {
      if (status) {
        ImageCropPicker.openCamera({
          width: 300,
          height: 400,
        }).then(image => {
          this.onImageSelect(image);
        });
      }
    });
  };

  _pickDocument = async (resolve, reject) => {
    requestReadExternalStorage(async status => {
      try {
        const results = await pick({
          allowMultiSelection: true,
          type: ['image/*', 'application/pdf'],
        });
        const docResults = [];
        let isAllowedExtensionError = false;
        let isFileSizeError = false;
        const allowedExtensions = /(\.jpg|\.jpeg|\.png|\.pdf|\.heic)$/i;

        for (let i in results) {
          const res = results[i];
          const {name, size, type, uri} = res;
          //find size 5mb
          let fileSize = size / 1024 / 1024;
          const isAllowedExtensions = allowedExtensions.exec(name);
          const is5MbFileSize =
            fileSize <=
            (this.attributes && this.attributes.fileSize
              ? this.attributes.fileSize
              : 5);
          if (!isAllowedExtensions) {
            isAllowedExtensionError = true;
          }
          if (!is5MbFileSize) {
            isFileSizeError = true;
          }
          if (isAllowedExtensions && is5MbFileSize) {
            const fileName = name;
            const realURI = Platform.select({
              android: uri,
              ios: decodeURI(uri),
            });
            docResults.push({
              filename: fileName,
              name: fileName,
              filetype: type,
              uri: realURI,
              id: parseInt(0, 10),
              size: size,
              path: uri,
            });
          }
        }
        this.selectFile(docResults, isAllowedExtensionError, isFileSizeError);
        resolve(docResults);
      } catch (err) {
        if (isCancel(err)) {
          reject(new Error('Action cancelled!'));
        } else {
          reject(err);
        }
      }
    });
  };

  _pickClosed = reject => {
    reject(new Error('Action cancelled!'));
  };
}
