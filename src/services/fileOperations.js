/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable import/prefer-default-export */
import { request } from 'utils/request';

const FILE_OPERATION_API = {
  UPLOAD: '/starhub-nea-vcs2/api-documentation/CommonAPI/fileoperation/upload',
};

export const uploadFile = (
  data = {
    file: {},
    fileStatus: 'string',
    submissionType: 'string',
    submissionId: 'string',
  },
) =>
  request({
    url: FILE_OPERATION_API.UPLOAD,
    method: 'POST',
    data,
  });
