/**
 * Claims Details Form Constants
 */

export const FORM_CONSTANTS = {
  DEFAULT_ISSUE_ID: 118691,
  DEFAULT_DOCUMENT_ID: '53',
  MAX_FILE_SIZE_MB: 5,
  IMAGE_PICKER_WIDTH: 300,
  IMAGE_PICKER_HEIGHT: 400,
  LOADER_SIZE: 60,
  LOADER_MIN_HEIGHT: 200,
};

export const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/gif',
  'image/bmp',
  'image/webp',
  'image/heic'
];

export const IMAGE_PICKER_OPTIONS = {
  width: FORM_CONSTANTS.IMAGE_PICKER_WIDTH,
  height: FORM_CONSTANTS.IMAGE_PICKER_HEIGHT,
  cropping: true,
  includeBase64: true,
  multiple: true,
  mediaType: 'photo',
};

export const FILE_DEFAULTS = {
  DEFAULT_NAME: 'file',
  DEFAULT_EXTENSION: '.jpg',
  DEFAULT_TYPE: 'image/jpeg',
  DEFAULT_IMAGE_NAME: 'image.jpg',
};

export const SECTION_KEYS = {
  SECTION_3: 'section3',
};

export const FIELD_KEYS = {
  CLAIM_REFERENCE_NO: 'claimReferenceNo',
  VEHICLE_REPAIR_FLAG: 'vehicleRepairFlag',
};

export const FLAG_VALUES = {
  YES: 1,
  NO: 0,
  DEFAULT: 1,
};

export const ERROR_CODES = {
  USER_CANCELLED: 'User cancelled image selection',
  USER_CANCELLED_CODE: '-128',
};

export const BYTES_TO_MB_DIVISOR = 1024 * 1024;

