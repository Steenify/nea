/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable import/prefer-default-export */
import { request } from 'utils/request';

const SAMPLE_IDENTIFICATION_API = {
  GET_LIST_TASKS_CLAIM:
    '/starhub-nea-vcs2/api-documentation/EHI-SampleIdentification/sampleId/identify/commonpool',
  VALIDATE_SCANNED_BARCODE:
    '/starhub-nea-vcs2/api-documentation/EHI-SampleIdentification/sampleId/recSamp/validateBarcode/',
  GET_LIST_TASKS_MY_WORKSPACE:
    '/starhub-nea-vcs2/api-documentation/EHI-SampleIdentification/sampleId/identify/workspace',
  GET_QUERIES_STATUS:
    '/starhub-nea-vcs2/api-documentation/EHI-SampleIdentification/sampleId/query/search',
  GET_QUERY_INSPECTION_FORM_STATUSES:
    '/starhub-nea-vcs2/api-documentation/EHI-SampleIdentification/sampleId/form3/search',
  GET_SAMPLE_INFO:
    '/starhub-nea-vcs2/api-documentation/EHI-SampleIdentification/sampleId/identfy/sampleInfo',
  GET_FORM_WITH_FORM_ID:
    '/starhub-nea-vcs2/api-documentation/EHI-SampleIdentification/sampleId/form3/',
  SUBMIT_RECEIVED_SAMPLE:
    '/starhub-nea-vcs2/api-documentation/EHI-SampleIdentification/sampleId/recSamp/submitReceivedSamples',
  CERTIFY_FINDINGS:
    '/starhub-nea-vcs2/api-documentation/EHI-SampleIdentification/sampleId/ident/certifyForm3',
};

export const getListTasksClaim = (
  data = {
    roCdList: ['string'],
  },
) =>
  request({
    url: SAMPLE_IDENTIFICATION_API.GET_LIST_TASKS_CLAIM,
    method: 'POST',
    data,
  });

export const validateScannedBarcode = (
  data = {
    barcodeId: 'string',
  },
) =>
  request({
    url: SAMPLE_IDENTIFICATION_API.VALIDATE_SCANNED_BARCODE + data.barcodeId,
    method: 'GET',
    data,
  });

export const getListTaskMyWorkspace = () =>
  request({
    url: SAMPLE_IDENTIFICATION_API.GET_LIST_TASKS_MY_WORKSPACE,
    method: 'POST',
  });

export const getQueriesStatus = (
  data = {
    roCdList: ['string'],
  },
) =>
  request({
    url: SAMPLE_IDENTIFICATION_API.GET_QUERIES_STATUS,
    method: 'POST',
    data,
  });

export const getQueryInspectionFormStatuses = (
  data = {
    roCdList: ['string'],
  },
) =>
  request({
    url: SAMPLE_IDENTIFICATION_API.GET_QUERY_INSPECTION_FORM_STATUSES,
    method: 'POST',
    data,
  });

export const getSampleInfo = (
  data = {
    sampleId: 'string',
  },
) =>
  request({
    url: SAMPLE_IDENTIFICATION_API.GET_SAMPLE_INFO,
    method: 'GET',
    params: data,
  });

export const submitReceivedSample = (
  data = {
    receiveList: [
      {
        barcodeId: 'string',
        rejReasonOth: 'string',
        rejReasonCdList: ['string'],
        rejFileList: ['string'],
      },
    ],
  },
) =>
  request({
    url: SAMPLE_IDENTIFICATION_API.SUBMIT_RECEIVED_SAMPLE,
    method: 'POST',
    data,
  });

export const certifyFindings = (
  data = {
    emailList: ['string'],
  },
) =>
  request({
    url: SAMPLE_IDENTIFICATION_API.CERTIFY_FINDINGS,
    method: 'POST',
    data,
  });
