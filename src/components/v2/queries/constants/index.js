export const QUERY_CONSTANTS = {
  HEADER_MAX_HEIGHT: 120,
  HEADER_MIN_HEIGHT: 50,
  SCROLL_DISTANCE: 70, // Header_Max_Height - Header_Min_Height
  CACHE_MAX_AGE_MINUTES: 5,
  SCROLL_THRESHOLD: 50,
  EMPTY_IMAGE_URI: 'https://cdn.policybazaar.ae/pbuae/images/objects.png',
  EMPTY_IMAGE_DIMENSIONS: {
    height: 290,
    width: '70%',
  },
};

export const QUERY_STATUS = {
  RECEIVED: 'Query Received',
  IN_PROGRESS: 'Query In-Progress',
  RESOLVED: 'Query Resolved',
};

export const QUERY_ISSUE_TYPES = {
  CLAIMS_AND_REIMBURSEMENT: 'Claims and Reimbursement',
};

export const RENDER_ROW_KEYS = {
  PLAN: 'plan',
  TICKET_ID: 'ticketId',
  STARTED_ON: 'startedOn',
  TICKET_STATUS: 'ticketStatus',
};

export const RENDER_ROW_TITLES = {
  [RENDER_ROW_KEYS.PLAN]: 'Plan',
  [RENDER_ROW_KEYS.TICKET_ID]: 'TicketId',
  [RENDER_ROW_KEYS.STARTED_ON]: 'StartedOn',
  [RENDER_ROW_KEYS.TICKET_STATUS]: 'Status',
};
