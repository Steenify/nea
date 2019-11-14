import { request } from 'utils/request';
import { API_URLS, hostConfigs } from 'constants/index';

const { VECTOR_INSPECTION } = API_URLS;

export const getQueryForm3StatusService = (data = {}) =>
  request({
    host: hostConfigs.swagger.HostAPI,
    data,
    ...VECTOR_INSPECTION.QUERY_FORM3_STATUS,
  });

export const getLatestInspectionListingService = (data = {}) =>
  request({
    host: hostConfigs.swagger.HostAPI,
    data,
    ...VECTOR_INSPECTION.GET_LATEST_INSPECTION_LISTING,
  });

export const getGroundSurveillanceDetailService = (data = { rccId: '16003' }) =>
  request({
    data,
    ...VECTOR_INSPECTION.GROUND_SURVEILLANCE_FOR_RED_CLUSTER_DETAIL,
  });

export const getGroundSurveillanceListingService = (data = {}) =>
  request({
    data,
    ...VECTOR_INSPECTION.GROUND_SURVEILLANCE_FOR_RED_CLUSTER,
  });

export const getQueryInspectionFormDetail = (
  data = {
    object: {
      value: {
        inspectionId: 'VC-20215-11700',
      },
    },
  },
) =>
  request({
    data,
    ...VECTOR_INSPECTION.GET_QUERY_INSPECTION_FORM_DETAIL,
  });

export const getQueryInspectionFormStatuses = (data = { roCdList: ['string'] }) =>
  request({
    data,
    ...VECTOR_INSPECTION.GET_QUERY_INSPECTION_FORM_STATUSES,
  });

export const getDepositListingService = () =>
  request({
    host: hostConfigs.swagger.HostAPI,
    ...VECTOR_INSPECTION.GET_DEPOSIT_LISTING,
  });

export const getSendListingService = () =>
  request({
    host: hostConfigs.swagger.HostAPI,
    ...VECTOR_INSPECTION.GET_SEND_LISTING,
  });

export const validateBarcodeDepositService = (data = { barcodeId: 'string' }) =>
  request({
    data,
    host: hostConfigs.swagger.HostAPI,
    ...VECTOR_INSPECTION.VALIDATE_BARCODE_DEPOSIT,
  });

export const validateBarcodeSendService = (data = { barcodeId: 'string' }) =>
  request({
    data,
    host: hostConfigs.swagger.HostAPI,
    ...VECTOR_INSPECTION.VALIDATE_BARCODE_SEND,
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
    data,
    host: hostConfigs.swagger.HostAPI,
    ...VECTOR_INSPECTION.SUBMIT_DEPOSIT,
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
    data,
    host: hostConfigs.swagger.HostAPI,
    ...VECTOR_INSPECTION.SUBMIT_SEND,
  });

export const getPendingSOFListingService = () =>
  request({
    host: hostConfigs.swagger.HostAPI,
    ...VECTOR_INSPECTION.SOF_LISTING,
  });

export const getSOFDetailService = data =>
  request({
    data,
    host: hostConfigs.swagger.HostAPI,
    ...VECTOR_INSPECTION.SOF_DETAIL,
  });

export const sofSaveService = data =>
  request({
    data,
    host: hostConfigs.swagger.HostAPI,
    ...VECTOR_INSPECTION.SOF_SAVE,
  });

export const sofSubmitService = data =>
  request({
    data,
    host: hostConfigs.swagger.HostAPI,
    ...VECTOR_INSPECTION.SOF_SUBMIT,
  });

export const sofDownloadService = data =>
  request({
    data,
    host: hostConfigs.swagger.HostAPI,
    ...VECTOR_INSPECTION.SOF_DOWNLOAD,
  });

export const getRodentInspectionList = () =>
  request({
    host: hostConfigs.swagger.HostAPI,
    ...VECTOR_INSPECTION.GET_RODENT_INSPECTION_LISTING,
  });

export const getBlockSummaryList = data =>
  request({
    data,
    ...VECTOR_INSPECTION.BLOCK_SUMMARY_LISTING,
  });

export const getBlockChartData = (data = {}) =>
  request({
    host: hostConfigs.swagger.HostAPI,
    data,
    ...VECTOR_INSPECTION.BLOCK_SUMMARY_BLOCK_BLOCK_CHART,
  });

export const getTrackListingService = (data = { startDate: 'string', endDate: 'string' }) =>
  request({
    data,
    ...VECTOR_INSPECTION.SAMPLE_TRACK_LISTING,
  });

export const saveUrgentSampleService = data =>
  request({
    data,
    ...VECTOR_INSPECTION.SAMPLE_TRACK_SAVE_URGENT,
  });

export const getBreedingSummaryService = (data = {}) =>
  request({
    host: hostConfigs.swagger.HostAPI,
    data,
    ...VECTOR_INSPECTION.BLOCK_SUMMARY_BLOCK_BREEDING,
  });

export const getBlockDetailService = (data = {}) =>
  request({
    host: hostConfigs.swagger.HostAPI,
    data,
    ...VECTOR_INSPECTION.BLOCK_SUMMARY_BLOCK_DETAIL,
  });

export const getBlockLandedDetailService = (data = {}) =>
  request({
    host: hostConfigs.swagger.HostAPI,
    data,
    ...VECTOR_INSPECTION.BLOCK_SUMMARY_LANDED_DETAIL,
  });
