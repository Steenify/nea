import { request } from 'utils/request';
import { API_URLS, hostConfigs } from 'constants/index';

const { FOGGING_AUDIT } = API_URLS;

export const getFoggingList = () =>
  request({
    host: hostConfigs.swagger.HostAPI,
    ...FOGGING_AUDIT.ADHOC_LISTING,
  });

export const adHocFoggingAuditService = () =>
  request({
    host: hostConfigs.swagger.HostAPI,
    ...FOGGING_AUDIT.ADHOC_LISTING,
  });

export const adHocDetailService = (data = { companyUen: 'string' }) =>
  request({
    host: hostConfigs.swagger.HostAPI,
    params: data,
    ...FOGGING_AUDIT.ADHOC_DETAIL,
  });

export const adHocUpcomingDetailService = (data = { scheduleId: 'string' }) =>
  request({
    host: hostConfigs.swagger.HostAPI,
    params: data,
    ...FOGGING_AUDIT.ADHOC_UPCOMING_DETAIL,
  });

export const adHocPastDetailService = (data = { scheduleId: 'string' }) =>
  request({
    host: hostConfigs.swagger.HostAPI,
    params: data,
    ...FOGGING_AUDIT.ADHOC_PAST_DETAIL,
  });
