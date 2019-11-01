/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable import/prefer-default-export */
import { request } from 'utils/request';
import {
  SampleFindingStatusLOV,
  SpecimensLOV,
  RodentSpecimenTypeLOV,
  PurposeLOV,
  SampleTreatmentLOV,
} from 'constants/data-list';

const SPECIMEN_ADMINISTRATION_API = {
  GET_SPECIMENS: '/starhub-nea-vcs2/api-documentation/Administration/mastercd/searchByMasterCode',
  GET_SPECIES_FOR_SPECIMEN: '/starhub-nea-vcs2/api-documentation/Administration/specimen/getSpeciesForSpecimen',
  GET_SPECIMEN_STAGE: '/starhub-nea-vcs2/api-documentation/Administration/specimen/getSpecimenStage',
  GET_SURVEY_PURPOSE: '/starhub-nea-vcs2/api-documentation/Administration/mastercd/searchByMasterCode',
  GET_SAMPLE_TREATMENT: '/starhub-nea-vcs2/api-documentation/Administration/mastercd/searchByMasterCode',
  GET_EMAIL_GROUPS: '/starhub-nea-vcs2/api-documentation/EHI-SampleIdentification/sampleId/identify/getCertifyGroups',
};

export const getSpecimenLOV = (
  data = {
    mastCode: 'VCS_SPM_CD',
  },
) =>
  request({
    host: 'https://virtserver.swaggerhub.com',
    url: SPECIMEN_ADMINISTRATION_API.GET_SPECIMENS,
    method: 'GET',
    params: data,
  });

export const getSpeciesForSpecimenLOV = (
  data = {
    specimenName: 'string',
  },
) =>
  request({
    host: 'https://virtserver.swaggerhub.com',
    url: SPECIMEN_ADMINISTRATION_API.GET_SPECIES_FOR_SPECIMEN,
    method: 'GET',
    params: data,
  });

export const getSpecimenStageLOV = (
  data = {
    specimenName: 'string',
  },
) =>
  request({
    host: 'https://virtserver.swaggerhub.com',
    url: SPECIMEN_ADMINISTRATION_API.GET_SPECIMEN_STAGE,
    method: 'GET',
    params: data,
  });

export const getSurveyPurposeLOV = (
  data = {
    mastCode: 'VCS_RSH_PP',
  },
) =>
  request({
    host: 'https://virtserver.swaggerhub.com',
    url: SPECIMEN_ADMINISTRATION_API.GET_SURVEY_PURPOSE,
    method: 'GET',
    params: data,
  });

export const getSampleTreatmentLOV = (
  data = {
    mastCode: 'VCS_SMP_TT',
  },
) =>
  request({
    host: 'https://virtserver.swaggerhub.com',
    url: SPECIMEN_ADMINISTRATION_API.GET_SAMPLE_TREATMENT,
    method: 'GET',
    params: data,
  });

export const getFindingStatusLOV = (
  data = {
    mastCode: 'VCS_SMP_TT',
  },
) => ({ status: 200, data: SampleFindingStatusLOV });

export const getEmailGroupsLOV = () =>
  request({
    host: 'https://virtserver.swaggerhub.com',
    url: SPECIMEN_ADMINISTRATION_API.GET_EMAIL_GROUPS,
    method: 'GET',
  });
