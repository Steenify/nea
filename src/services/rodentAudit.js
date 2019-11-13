import { request } from 'utils/request';
import { API_URLS, hostConfigs } from 'constants/index';

const { RODENT_AUDIT } = API_URLS;

export const getAuditTaskList = () =>
  request({
    host: hostConfigs.swagger.HostAPI,
    ...RODENT_AUDIT.AUDIT_TASK,
  });

export const getLateSubmissionList = () =>
  request({
    host: hostConfigs.swagger.HostAPI,
    ...RODENT_AUDIT.LATE_SUBMISSION,
  });
