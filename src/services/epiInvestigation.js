import { request } from 'utils/request';
import { API_URLS, hostConfigs } from 'constants/index';

const { EPI } = API_URLS;

export const caseListService = (data = {}) =>
  request({
    host: hostConfigs.swagger.HostAPI,
    data,
    ...EPI.CASE_LIST,
  });

export const caseClaimService = (data = { caseIdList: [] }) =>
  request({
    host: hostConfigs.swagger.HostAPI,
    data,
    ...EPI.CASE_CLAIM,
  });
