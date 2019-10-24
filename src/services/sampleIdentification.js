/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable import/prefer-default-export */
import { request } from 'utils/request';

const SAMPLE_IDENTIFICATION_API = {
  CLAIM_SAMPLE:
    '/starhub-nea-vcs2/api-documentation/EHI-SampleIdentification/sampleId/identify/claimSample',
  GET_LIST_TASKS_CLAIM:
    '/starhub-nea-vcs2/api-documentation/EHI-SampleIdentification/sampleId/identify/commonpool',
  VALIDATE_SCANNED_BARCODE:
    '/starhub-nea-vcs2/api-documentation/EHI-SampleIdentification/sampleId/recSamp/validateBarcode',
  GET_LIST_TASKS_MY_WORKSPACE:
    '/starhub-nea-vcs2/api-documentation/EHI-SampleIdentification/sampleId/identify/workspace',
  GET_QUERIES_STATUS:
    '/starhub-nea-vcs2/api-documentation/EHI-SampleIdentification/sampleId/query/sampleStatus',
  GET_QUERY_INSPECTION_FORM_STATUSES:
    '/starhub-nea-vcs2/api-documentation/EHI-SampleIdentification/sampleId/form/search',
  GET_SAMPLE_INFO:
    '/starhub-nea-vcs2/api-documentation/EHI-SampleIdentification/sampleId/identfy/sampleInfo',
  GET_FORM_WITH_FORM_ID:
    '/starhub-nea-vcs2/api-documentation/EHI-SampleIdentification/sampleId/form3/',
  SUBMIT_RECEIVED_SAMPLE:
    '/starhub-nea-vcs2/api-documentation/EHI-SampleIdentification/sampleId/recSamp/submitReceivedSamples',
  CERTIFY_FINDINGS:
    '/starhub-nea-vcs2/api-documentation/EHI-SampleIdentification/sampleId/identify/certifyInspectionForm',
  SUBMIT_FINDINGS:
    '/starhub-nea-vcs2/api-documentation/EHI-SampleIdentification/sampleId/identify/submitFindings',
};

export const getListTasksClaim = (data = { roCdList: ['string'] }) =>
  request({
    url: SAMPLE_IDENTIFICATION_API.GET_LIST_TASKS_CLAIM,
    method: 'POST',
    data,
  });

export const claimSampleService = (data = { barcodeId: 'string' }) =>
  request({
    url: SAMPLE_IDENTIFICATION_API.CLAIM_SAMPLE,
    method: 'POST',
    data,
  });

export const validateScannedBarcode = (data = { barcodeId: 'string' }) =>
  request({
    url: SAMPLE_IDENTIFICATION_API.VALIDATE_SCANNED_BARCODE,
    method: 'POST',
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
    method: 'GET',
    //data,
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
    barcodeId: 'string',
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

export const submitFindingService = (
  data = {
    barcodeId: 'string',
    sampleId: 'string',
    sampleFindingsVO: {
      findingsId: 'string',
      specimenCode: 'string',
      speciesCode: 'string',
      remarks: 'string',
      specimenTypeCode: 'string',
      sampleTreatmentCode: 'string',
      researchPurpose: 'string',
      researchBy: 'string',
      specimenStages: ['string'],
      maleCount: 0,
      femaleCount: 0,
      unidentifiedCount: 0,
      status: 'string',
    },
    sampleRejectionVO: {
      remarks: 'string',
      fileIdList: ['string'],
    },
  },
) =>
  request({
    url: SAMPLE_IDENTIFICATION_API.SUBMIT_FINDINGS,
    method: 'POST',
    data,
  });
