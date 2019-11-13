import { request } from 'utils/request';
import { API_URLS, hostConfigs } from 'constants/index';

const { FOGGING_AUDIT } = API_URLS;

export const getFoggingList = () =>
  request({
    host: hostConfigs.swagger.HostAPI,
    ...FOGGING_AUDIT.ADHOC_LISTING,
  });
