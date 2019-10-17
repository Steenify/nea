/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable import/prefer-default-export */
import { request } from 'utils/request';

const SPECIMEN_ADMINISTRATION_API = {
  GET_SPECIMENS: '/starhub-nea-vcs2/api-documentation/Administration/mastercd/searchByMasterCode',
  GET_SPECIES_FOR_SPECIMEN:
    '/starhub-nea-vcs2/api-documentation/Administration/specimen/getSpeciesForSpecimen',
  GET_SPECIMEN_STAGE:
    '/starhub-nea-vcs2/api-documentation/Administration/specimen/getSpecimenStage',
  GET_SURVEY_PURPOSE:
    '/starhub-nea-vcs2/api-documentation/Administration/mastercd/searchByMasterCode',
  GET_SAMPLE_TREATMENT:
    '/starhub-nea-vcs2/api-documentation/Administration/mastercd/searchByMasterCode',
};

export const getSpecimensService = (
  data = {
    mastCode: 'VCS_SPM_CD',
  },
) =>
  request({
    url: SPECIMEN_ADMINISTRATION_API.GET_SPECIMENS,
    method: 'GET',
    params: data,
  });

export const getSpeciesForSpecimenService = (
  data = {
    specimenName: 'string',
  },
) =>
  request({
    url: SPECIMEN_ADMINISTRATION_API.GET_SPECIES_FOR_SPECIMEN,
    method: 'GET',
    params: data,
  });

export const getSpecimenStageService = (
  data = {
    specimenName: 'string',
  },
) =>
  request({
    url: SPECIMEN_ADMINISTRATION_API.GET_SPECIMEN_STAGE,
    method: 'GET',
    params: data,
  });

export const getSurveyPurposeService = (
  data = {
    mastCode: 'VCS_RSH_PP',
  },
) =>
  request({
    url: SPECIMEN_ADMINISTRATION_API.GET_SURVEY_PURPOSE,
    method: 'GET',
    params: data,
  });

export const getSampleTreatmentService = (
  data = {
    mastCode: 'VCS_SMP_TT',
  },
) =>
  request({
    url: SPECIMEN_ADMINISTRATION_API.GET_SAMPLE_TREATMENT,
    method: 'GET',
    params: data,
  });
