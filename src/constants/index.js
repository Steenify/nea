export const grantType = 'Bearer';
export const defautToken = '';

export const hostConfigs = {
  development: {
    HostAPI: 'http://104.215.187.41:8080/vcs2/app',
    grantType: 'Bearer',
    defautToken: '',
  },
  uat: {
    HostAPI: 'http://localhost:3000',
    grantType: 'Bearer',
    defautToken: '',
  },
  production: {
    HostAPI: 'http://localhost:3000',
    grantType: 'Bearer',
    defautToken: '',
  },
  swagger: {
    HostAPI: 'https://virtserver.swaggerhub.com/starhub-nea-vcs2/api-documentation',
    grantType: 'Bearer',
    defautToken: '',
  },
};

export const UserRole = {
  EHI_Analyst: 'EHI_Analyst',
  EHI_Admin: 'EHI_Admin',
  RO_Officer: 'RO_Officer',
  RO_TL: 'RO_TL',
  Manager: 'Manager',
  RCU_Officer: 'RCU_Officer',
  RCU_TL: 'RCU_TL',
  EPI_Inspector: 'EPI_Inspector',
  EPI_COB1: 'EPI_COB1',
};

export const UserRoleToken = {
  Admin: 'Admin',
  EHI_Analyst:
    'eyJlbmMiOiJBMjU2R0NNIiwiYWxnIjoiUlNBLU9BRVAtMjU2In0.AvK38K8ZMBMe9ku-WW9tw7ci5yQn2rFMQQmiQKJEsuF3e__burW5lvKBCwH3g2VIsghQR_x4R1OvY5PQsmQJ3yEM6wEQLOcwvdStodvVaHfpsqUW3BzpWkh6uP-26ip37KYZ852rUUs4JNIHCNvJJT4Kk6JdHSqOSkjvwKd4lb66g7K0E3KUZugaqXaGmfK9RAMsAwdDNm1hFzda1cUiA4sb6TiGSuY0QRgk-0pZY8YqPqh-cxM26KpTLu02bLrLOi8wcbul0cWXvuXVJaNqyv1PqDEL9i3oWoa-EGlujyJsdufdpo1enXx_gKhG7HhAvv-X0oV1TC8h1bI3o9WNDg.8njXN7kmPaG8RloDTTmV_98logoaeaUTQY6kFC7f9dY.hepbwBwXrVfMgGmAkg5iwCQ3cu-M87CvW3ztAHuhGgeOXoJuKUZxNaZq6jtTRaiNM0tddx_nmzI-XLAkta2YOQeTBjufQLs9yLtOhCRDmgARk7pbAkQdZmGS0es0ufPw3B84EQOZ8ob11SekordvDy_2DXx1J4dhZjk0YpAsEGLJjR_1-9zEaYRSk1ltuPBPWNzNaUDj0nhilQR26PqTCXJIl8TtomGYqXd_OFj1Dnudse8SDViwfp5nrG0e27OBn_SxmLYUfpR44Jdn8SqowM6pFEwZaeNYVYcUk_eKhOBC-djEnQDr6wU8mGmwu9aEKHT80SVB0BXBa239n8brDd7UzLxEYRGoCblJ350mM6dqzlKZpo0qcXpEBjJz2kQG_MOJ7KetkBw0XUPjfaE00qe5S9sjKgaE1yUJ5ENwPec64wlEZg5CZWNarJQkOBdq3ZqJTlnfnc1Zi_ka4pqH7f-3G_eq5sfHNKjQgTg4n1A_zQODwQLLyroUh9yMAsKsCxTxDY06zp3RLFM36hzX6QhxKBcz7Gc.j52limWTgRvMl9w8T970WA',
  EHI_Admin:
    'eyJlbmMiOiJBMjU2R0NNIiwiYWxnIjoiUlNBLU9BRVAtMjU2In0.HLLZODbRebJ8-uppX4IySnBuB9xn40htr41gSp9DEZKyV8ODu7Poj7T-OGu6RGZYfEX2DmIDIVai2v8iyTM86-qf84Cj4bKVITi-QXY9ECKpraqiJs4r0OjXo1l5rS2soQbhnGq8A7tiDFUbROYibdLOl__9cZtYnIv8OnjUTmv8o_dj0GWfQYuc-Ertf9au-_JEHgGhj-C3WssxM1kz3aiXEFf9Lt3ZTtoyJPLey1avOTe271AuoIwq036jnwImFjlStJKdh1U2XZ6o-sZK5Ie2fzhd0ImRCN5WhZpBXD0tLBBly2UUS06SlNpyy5DY7MNT25Fc9rxfJYBQP684bw.2XFtHM5_0qWYPEQnseM2RvZWkeRi4s0JKbvUB4RhTU4.2mgATSkNe7bFnNd1dc5gRPwhOZdopTiYelxSi2XioF_ePr3FFemoMLQ0bWY9oT_-DruQDkNdm63lSgPTvXI1hMM0qfvsETErOimiffYX9VS4EMkwAtfoeGwYA7EGbew4CdOm16-naI9A1TDqefGp7irskVv0O_45AkzRNebF24UUSAZmXivhKDOOxkN9puRXnhhmsr1LiNiTl__9DXAaXIMk19ZMYWKC7D_ZPfDc4vYFd2K30Gxc4-GriYma42efu9rPCFVzGm34ohC33JCCeIkcO61cSNpldDo4KzfIDcbhDBxJ9WsmLvfBZfOGhzszbjqlwwesONmdoUZ2pHUsdzYInAZzN5Ify1nwg9jWkmRYoGlsQP6AcfWfD-JsWTJw_twY_ZwGVv2Xzq8tMR5phxsMtM11yxTP7_xzXEwW0LzqQ2-JVgxm-WmQ2o_9k8lTuTUXc_-xo9iGKk__CVmxScXC50OD7M7TCtiE1yS0KqydWCgZqwgqKglbIbRH4kKeUkvF2T8iQGWkag.HJmdjsNeRpE3u3Jz0UR_Sg',
  RO_Officer: 'RO_Officer',
  RO_TL:
    'eyJlbmMiOiJBMjU2R0NNIiwiYWxnIjoiUlNBLU9BRVAtMjU2In0.CDOpsR6mg725ZfTB4gL4EUsCHVWhxjazj3_hefnqfk3WeD7IKIYMgEzag_6BB9Zih4G_7fJ0REBOX_mk41ieC5daDZlGf9Ff3h_l-5GbLIWRKFSwPGCaVLe82H-7LrG4z8LWjsqxedxV3t5LVIBuwA-VEs9eFPzSwd3FxjNVJvUsKemiHpKgdhIIIrq-rRTkHrtMCphNpjuJPusUNXI3qJDFXjW21I1bL1rhzLrBed3S9hX4SNjmPT7ZS_8XUlonQOyyIam-4VeUPXtH4ecE53un8_K8DpZa3TcGYv7Fn5RU3nOOhVQDXxvYoi3787uAxa-PerJMOvg7iWFcQibRGw.3AFAdo9gM_etiTKNkCIGgu0-So23hV8-wj2wB9W5rys.4R3sWvUKCp7yLmtLj_B79A6_uG0hSPCacYFt4S4GkzRiNPcKnCJvo0MB14SbqIjmEXtQho_KR17v6Vsclgt4YCuJCoVtKTZ1_l7KVwkc2caKIpvuOP2yuqoknRQGzuHAtiXNf6a_HAnw61Dam5FD37onE3YSjHoupaKs3LCdVSxyABoWuNylewqOpMlEXaqP2V6BX46Cmat4hRwm8tuAmVafJ4fa8Ox35iCu8F9hvjjKPFizw7n0zb1CwQwXPzqszlVeOHtx0cwpYNTF7Ba79LvhDEMuozRxfaIQIwJqgspE931s8byL5aLBwXKbW6Ge0EGQCBPLCwo3_DfvjN5oNLqPdd0NLArtBawh4ulKyI5RrV7Vri3Xv9Rh52yFSYhAzNi1tD75B06QSVuQfLM7ZEB4n8bzzgd-dgl7u6SnpZiz12zA4NJRPgcfpfcZptTbVd6sf0thwje78Pa11PTKRMLiTIqaOhQQ8Lqksj9LFVrdz0aiVd-ryHpZaorulT8.ho0B3ruKVsSNis4UUSxOuA',
  Manager: 'Manager',
  RCU_Officer: 'RCU_Officer',
  RCU_TL: 'RCU_TL',
  EPI_Inspector: 'EPI_Inspector',
  EPI_COB1: 'EPI_COB1',
};

export const API_URLS = {
  SAMPLE_IDENTIFICATION: {
    CLAIM_SAMPLE: {
      url: '/sampleId/identify/claimSample',
      functionName: 'claimSample',
      method: 'POST',
    },
    COMMON_POOL: {
      url: '/sampleId/identify/commonpool',
      functionName: 'ehiCommonpool',
      method: 'GET',
    },
    VALIDATE_BARCODE: {
      url: '/sampleId/recSamp/validateBarcode',
      functionName: 'validateRecSampleBarcode',
      method: 'POST',
    },
    MY_WORKSPACE: {
      url: '/sampleId/identify/workspace',
      functionName: 'ehiWorkspace',
      method: 'GET',
    },
    QUERY_SAMPLE_STATUS: {
      url: '/sampleId/query/sampleStatus',
      functionName: 'listQuerySampleStatus',
      method: 'GET',
    },
    SAMPLE_INFO: {
      url: '/sampleId/identify/sampleInfo',
      functionName: 'querySampleInfo',
      method: 'POST',
    },
    SUBMIT_RECEIVED_SAMPLE: {
      url: '/sampleId/recSamp/submitReceivedSamples',
      functionName: 'submitReceivedSamples',
      method: 'POST',
    },
    CERTIFY_INSPECTION_FORM: {
      url: '/sampleId/identify/certifyInspectionForm',
      functionName: 'certifyInspectionForm',
      method: 'POST',
    },
    SUBMIT_FINDINGS: {
      url: '/sampleId/identify/submitFindings',
      functionName: 'submitFindings',
      method: 'POST',
    },
    GET_EMAIL_GROUPS: {
      url: '/sampleId/identify/getCertifyGroups',
      functionName: 'getCertifyGroups',
      method: 'GET',
    },
  },
  VECTOR_INSPECTION: {
    QUERY_FORM3_STATUS: {
      url: '',
      functionName: '',
      method: 'GET',
    },
    GET_LATEST_INSPECTION_LISTING: {
      url: '',
      functionName: '',
      method: 'GET',
    },
    GET_RODENT_INSPECTION_LISTING: {
      url: '/InspectionManagement/inspMgmt/query/rodentinspections',
      functionName: '',
      method: 'GET',
    },
    GROUND_SURVEILLANCE_FOR_RED_CLUSTER: {
      url: '/inspMgmt/ground/surveillanceForRedCluster',
      functionName: 'getSurveillanceForRedCluster',
      method: 'GET',
    },
    GROUND_SURVEILLANCE_FOR_RED_CLUSTER_DETAIL: {
      url: '/inspMgmt/ground/surveillanceForRedCluster/detail',
      functionName: 'getSurveillanceForRedClusterDetail',
      method: 'POST',
    },
    GET_QUERY_INSPECTION_FORM_STATUSES: {
      url: '/inspMgmt/inspectionForm/listing',
      functionName: 'getInspectionFormListing',
      method: 'POST',
    },
    GET_QUERY_INSPECTION_FORM_DETAIL: {
      url: '/inspMgmt/inspectionForm/detail',
      functionName: 'getInspectionFormDetail',
      method: 'POST',
    },
    GET_DEPOSIT_LISTING: {
      url: '/InspectionManagement/inspMgmt/sample/deposit/listing',
      functionName: '',
      method: 'GET',
    },
    GET_SEND_LISTING: {
      url: '/InspectionManagement/inspMgmt/sample/send/listing',
      functionName: '',
      method: 'GET',
    },
    VALIDATE_BARCODE_DEPOSIT: {
      url: '/InspectionManagement/inspMgmt/sample/deposit/validateBarcode',
      functionName: '',
      method: 'POST',
    },
    VALIDATE_BARCODE_SEND: {
      url: '/InspectionManagement/inspMgmt/sample/send/validateBarcode',
      functionName: '',
      method: 'POST',
    },
    SUBMIT_DEPOSIT: {
      url: '/InspectionManagement/inspMgmt/sample/deposit/submit',
      functionName: '',
      method: 'POST',
    },
    SUBMIT_SEND: {
      url: '/InspectionManagement/inspMgmt/sample/send/submit',
      functionName: '',
      method: 'POST',
    },
    SOF_LISTING: {
      url: '/InspectionManagement/inspMgmt/sof/listing',
      functionName: '',
      method: 'GET',
    },
    SOF_DETAIL: {
      url: '/InspectionManagement/inspMgmt/sof/detail',
      functionName: '',
      method: 'POST',
    },
    SOF_SAVE: {
      url: '/InspectionManagement/inspMgmt/sof/save',
      functionName: '',
      method: 'POST',
    },
    SOF_SUBMIT: {
      url: '/InspectionManagement/inspMgmt/sof/submit',
      functionName: '',
      method: 'POST',
    },
    SOF_DOWNLOAD: {
      url: '/InspectionManagement/inspMgmt/sof/download',
      functionName: '',
      method: 'POST',
    },
    SAMPLE_TRACK_LISTING: {
      url: '/inspMgmt/sample/track/listing',
      functionName: 'trackSampleListing',
      method: 'POST',
    },
    SAMPLE_TRACK_SAVE_URGENT: {
      url: '/inspMgmt/sample/track/saveUrgent',
      functionName: 'saveUrgentSample',
      method: 'POST',
    },
    BLOCK_SUMMARY_LISTING: {
      url: '/inspMgmt/blockSummary/listing',
      functionName: 'getBlockSummaryListing',
      method: 'POST',
    },
    BLOCK_SUMMARY_BLOCK_BLOCK_CHART: {
      url: '/inspMgmt/blockSummary/block/blockChart',
      functionName: 'getBlockChart',
      method: 'POST',
    },
    BLOCK_SUMMARY_BLOCK_BREEDING: {
      url: '/inspMgmt/blockSummary/block/breedingSummary',
      functionName: 'getBreedingSummary',
      method: 'POST',
    },
    BLOCK_SUMMARY_BLOCK_DETAIL: {
      url: '/InspectionManagement/inspMgmt/blockSummary/block/detail',
      functionName: '',
      method: 'POST',
    },
    BLOCK_SUMMARY_LANDED_DETAIL: {
      url: '/InspectionManagement/inspMgmt/blockSummary/landed/detail',
      functionName: '',
      method: 'POST',
    },
  },
  RODENT_AUDIT: {
    AUDIT_TASK: {
      url: '',
      functionName: '',
      method: 'GET',
    },
    LATE_SUBMISSION: {
      url: '',
      functionName: '',
      method: 'GET',
    },
  },
  FOGGING_AUDIT: {
    ADHOC_LISTING: {
      url: '/FoggingAudit/foggingaudit/adhoc/listing',
      functionName: '',
      method: 'GET',
    },
    ADHOC_DETAIL: {
      url: '/FoggingAudit/foggingaudit/adhoc/detail/view',
      functionName: '',
      method: 'GET',
    },
    ADHOC_UPCOMING_DETAIL: {
      url: '/FoggingAudit/foggingaudit/adhoc/upcoming/detail/view',
      functionName: '',
      method: 'GET',
    },
    ADHOC_PAST_DETAIL: {
      url: '/FoggingAudit/foggingaudit/adhoc/past/detail/view',
      functionName: '',
      method: 'GET',
    },
  },
  EPI: {
    CASE_LIST: {
      url: '/EPI-Investigation/epi/case/list',
      functionName: '',
      method: 'POST',
    },
    CASE_CLAIM: {
      url: '/EPI-Investigation/epi/case/claim',
      functionName: '',
      method: 'POST',
    },
  },
  REPORT: {},
  FILE_OPERATION_API: {
    UPLOAD: {
      url: '/fileOperation/upload',
      functionName: 'uploadFile',
      method: 'POST',
    },
    DOWNLOAD: {
      url: '/fileOperation/download',
      functionName: 'downloadFile',
      method: 'POST',
    },
    DELETE: {
      url: '/CommonAPI/fileoperation/delete',
      functionName: 'deleteFile',
      method: 'DELETE',
    },
    GET_CONFIGS: {
      url: '/fileOperation/configurations',
      functionName: 'getSysConfigurations',
      method: 'POST',
    },
  },
};

export const WEB_URLS = {
  HOME: '/',
  BLOCKED: '/blocked',
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  CLAIM_TASK: '/claim-task',
  MY_WORKSPACE: '/my-workspace',
  SAMPLE_IDENTIFICATION: {
    QUERY_SAMPLE_STATUS: '/sample-identification/query-sample-status',
    QUERY_INSPECTION_FORM_STATUS: '/sample-identification/query-inspection-form-status',
    DETAIL: '/sample-identification/detail',
    RECEIVE_SAMPLE: '/sample-identification/receive-sample',
  },
  VECTOR_INSPECTION: {
    NOTICE_OF_ENTRY: '/vector-inspection/notice-of-entry',
    GROUND_SURVEILLANCE_FOR_RED_CLUSTER: '/vector-inspection/ground-surveillance-for-rcc',
    GROUND_SURVEILLANCE_FOR_RED_CLUSTER_DETAIL: '/vector-inspection/ground-surveillance-for-rcc/detail',
    QUERY_INSPECTION_FORM_STATUS: '/vector-inspection/query-inspection-form-status',
    QUERY_INSPECTION_FORM_STATUS_DETAIL: '/vector-inspection/query-inspection-form-status/detail',
    DEPOSIT_SEND_SAMPLE: '/vector-inspection/deposit-send-samples',
    OFFICER_SOF: '/vector-inspection/officer-sof',
    INSERT_CALL_LETTER: '/vector-inspection/insert-call-letter',
    QUERY_RODENT_INSPECTION: '/vector-inspection/query-rodent-inspection',
    QUERY_RODENT_INSPECTION_DETAIL: '/vector-inspection/query-rodent-inspection/detail',
    TRACK_SAMPLE_STATUS: '/vector-inspection/track-sample-status',
  },
  FOGGING_AUDIT: {
    AD_HOC: '/fogging-audit/ad-hoc',
    AD_HOC_DETAIL: '/fogging-audit/ad-hoc/detail',
    AD_HOC_UPCOMING_FOGGING: '/fogging-audit/ad-hoc/upcoming-fogging',
    QUERY_FOGGING: '/fogging-audit/query-fogging',
  },
  RODENT_AUDIT: {
    QUERY_AUDIT_TASK: '/rodent-audit/query-audit-task',
    QUERY_LATE_SUBMISSION: '/rodent-audit/query-late-submission',
  },
};
