/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable import/prefer-default-export */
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
