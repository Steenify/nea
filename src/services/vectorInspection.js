import { request } from 'utils/request';

const VECTOR_INSPECTION_API = {
  GET_DEPOSIT_LISTING: '/starhub-nea-vcs2/api-documentation/InspectionManagement/inspmgmt/sample/deposit/listing',
  GET_SEND_LISTING: '/starhub-nea-vcs2/api-documentation/InspectionManagement/inspmgmt/sample/send/listing',
  VALIDATE_BARCODE_DEPOSIT:
    '/starhub-nea-vcs2/api-documentation/InspectionManagement/inspmgmt/sample/deposit/validatebarcode',
  VALIDATE_BARCODE_SEND:
    '/starhub-nea-vcs2/api-documentation/InspectionManagement/inspmgmt/sample/send/validatebarcode',
  SUBMIT_DEPOSIT: '/starhub-nea-vcs2/api-documentation/InspectionManagement/inspmgmt/sample/deposit/submit',
  SUBMIT_SEND: '/starhub-nea-vcs2/api-documentation/InspectionManagement/inspmgmt/sample/send/submit',
  GET_PENDING_SOF_LISTING: '/starhub-nea-vcs2/api-documentation/InspectionManagement/inspmgmt/sof/listing',
  GET_SOF_DETAIL: '/starhub-nea-vcs2/api-documentation/InspectionManagement/inspmgmt/sof/detail',
};

export const getDepositListingService = () =>
  request({
    host: 'https://virtserver.swaggerhub.com',
    url: VECTOR_INSPECTION_API.GET_DEPOSIT_LISTING,
    method: 'GET',
  });

export const getSendListingService = () =>
  request({
    host: 'https://virtserver.swaggerhub.com',
    url: VECTOR_INSPECTION_API.GET_SEND_LISTING,
    method: 'GET',
  });

export const validateBarcodeDepositService = (data = { barcodeId: 'string' }) =>
  request({
    host: 'https://virtserver.swaggerhub.com',
    url: VECTOR_INSPECTION_API.VALIDATE_BARCODE_DEPOSIT,
    method: 'GET',
    params: data,
  });

export const validateBarcodeSendService = (data = { barcodeId: 'string' }) =>
  request({
    host: 'https://virtserver.swaggerhub.com',
    url: VECTOR_INSPECTION_API.VALIDATE_BARCODE_SEND,
    method: 'GET',
    params: data,
  });

export const submitDepositService = (
  data = {
    samples: [
      {
        barcodeId: 'string',
        rejectReasonCode: 'string',
        rejectReasonOther: 'string',
        rejectFileIds: ['string'],
      },
    ],
  },
) =>
  request({
    host: 'https://virtserver.swaggerhub.com',
    url: VECTOR_INSPECTION_API.SUBMIT_DEPOSIT,
    method: 'POST',
    data,
  });

export const submitSendService = (
  data = {
    samples: [
      {
        barcodeId: 'string',
        rejectReasonCode: 'string',
        rejectReasonOther: 'string',
        rejectFileIds: ['string'],
      },
    ],
  },
) =>
  request({
    host: 'https://virtserver.swaggerhub.com',
    url: VECTOR_INSPECTION_API.SUBMIT_SEND,
    method: 'POST',
    data,
  });

export const getPendingSOFListingService = () =>
  request({
    host: 'https://virtserver.swaggerhub.com',
    url: VECTOR_INSPECTION_API.GET_PENDING_SOF_LISTING,
    method: 'GET',
  });

export const getSOFDetailService = data =>
  request({
    host: 'https://virtserver.swaggerhub.com',
    url: VECTOR_INSPECTION_API.GET_SOF_DETAIL,
    method: 'POST',
    data,
  });

export const getRodentInspectionList = data =>
  request({
    host: 'https://virtserver.swaggerhub.com',
    url: VECTOR_INSPECTION_API.GET_PENDING_SOF_LISTING,
    method: 'GET',
  });

export const getFoggingList = data =>
  request({
    host: 'https://virtserver.swaggerhub.com',
    url: VECTOR_INSPECTION_API.GET_PENDING_SOF_LISTING,
    method: 'GET',
  });

export const getAuditTaskList = data =>
  request({
    host: 'https://virtserver.swaggerhub.com',
    url: VECTOR_INSPECTION_API.GET_PENDING_SOF_LISTING,
    method: 'GET',
  });

export const getLateSubmissionList = data =>
  request({
    host: 'https://virtserver.swaggerhub.com',
    url: VECTOR_INSPECTION_API.GET_PENDING_SOF_LISTING,
    method: 'GET',
  });

export const getBlockSummaryList = data =>
  request({
    host: 'https://virtserver.swaggerhub.com',
    url: VECTOR_INSPECTION_API.GET_PENDING_SOF_LISTING,
    method: 'GET',
  });
