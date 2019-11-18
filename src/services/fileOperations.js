/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable import/prefer-default-export */
import { request } from 'utils/request';
import { API_URLS, hostConfigs } from 'constants/index';

const { FILE_OPERATION_API } = API_URLS;

export const uploadFile = (
  data = {
    file: {},
    fileStatus: 'string',
    submissionType: 'string',
    submissionId: 'string',
  },
) =>
  request({
    ...FILE_OPERATION_API.UPLOAD,
    data,
  });

export const downloadFile = (
  data = {
    fileId: '',
  },
) =>
  request({
    ...FILE_OPERATION_API.DOWNLOAD,
    data,
  });

export const deleteFile = (
  data = {
    fileId: '',
  },
) =>
  request({
    host: hostConfigs.swagger,
    data,
    ...FILE_OPERATION_API.DELETE,
  });

export const getSysConfigurations = (
  data = {
    submissionType: '',
    submissionId: '',
  },
) =>
  request({
    ...FILE_OPERATION_API.GET_CONFIGS,
    data,
  });
