// Transaction status code mappings (handle both string and number keys)
export const TRANSACTION_STATUS = {
  2: 'FAILURE',
  '2': 'FAILURE',
  4: 'FAILED',
  '4': 'FAILED',
  3: 'SUCCESS',
  '3': 'SUCCESS',
  '-3': 'AUTHORIZED',
  [-3]: 'AUTHORIZED',
};

// Transaction status text mappings
export const TRANSACTION_STATUS_TEXT = {
  TXN_FAILURE: 'Failure',
  TXN_INITIATED: 'Initiated',
  TXN_SUCCESS: 'Success',
  AMBIGUITY_STATE: 'Ambiguity',
  TXN_AUTHORIZED: 'Authorized',
  TXN_RELEASED: 'Released',
  TXN_REQUESTED: 'Requested',
  TXN_PENDING: 'Pending',
  Failed: 'Failed',
  TXN_CAPTURED: 'Captured',
};

