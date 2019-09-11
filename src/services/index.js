import { request } from 'utils/request';

const API = {
  AUTHENTICATE_TOKEN: '/api/authenticate/token',
  REDEEM_STAFF: '/api/redeem',
  BUY_FAMILY_PASS: '/api/redeem/family',
  GET_ATTRACTION_LIST: '/api/attractions',
  GET_ATTRACTION_TIME: '/api/attractions',
  VIEW_TRANSACTION_DETAIL: '/api/transactions',
  BOOKING_TICKET: '/api/booking',
  BOOKING_HISTORY: '/api/booking/history',
  GET_LIST_TASKS_CLAIM:
    '/starhub-nea-vcs2/api-documentation/EHI-GraviTrapAudit/gtAudit/auditTasks/commonPool/search',
  ANALYST_TASK_SEARCH:
    '/starhub-nea-vcs2/api-documentation/EHI-GraviTrapAudit/gtAudit/auditTasks/analystTasks/search',
};

export const authenticateTokenService = token =>
  request({
    url: API.AUTHENTICATE_TOKEN,
    method: 'POST',
    data: { token },
  });

export const redeemStaff = email =>
  request({
    url: API.REDEEM_STAFF,
    method: 'POST',
    data: { email },
  });

export const buyFamilyPass = data =>
  request({
    url: API.BUY_FAMILY_PASS,
    method: 'POST',
    data: { passes: data },
  });

export const getAttractionList = () =>
  request({
    url: API.GET_ATTRACTION_LIST,
  });

export const getAttractionTime = id =>
  request({
    url: `${API.GET_ATTRACTION_TIME}/${id}/time`,
  });

export const bookTicket = data =>
  request({
    url: API.BOOKING_TICKET,
    method: 'POST',
    data,
  });

export const getBookingHistory = (page, size) =>
  request({
    url: `${API.BOOKING_HISTORY}?page=${page || 0}&size=${size || 0}`,
  });

export const getAttractionDetail = id =>
  request({
    url: `${API.VIEW_TRANSACTION_DETAIL}/${id}`,
  });

export const getListTasksClaim = (
  data = {
    pageSize: 0,
    pageIndex: 0,
    sortOrder: 'string',
    sortColumn: 'string',
  },
) =>
  request({
    url: API.GET_LIST_TASKS_CLAIM,
    method: 'POST',
    data,
  });

export const searchAnalystTasks = (
  data = {
    pageSize: 0,
    pageIndex: 0,
    sortOrder: 'string',
    sortColumn: 'string',
  },
) =>
  request({
    url: API.ANALYST_TASK_SEARCH,
    method: 'POST',
    data,
  });
