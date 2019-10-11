const dataSuccess = {
  errorMessageList: [''],
  status: 'Pass',
  inspectionId: 'VC-20215-11799',
  receiverName: '',
  sampleIdForm3InfoVo: {
    block: 'dfe',
    floor: '4',
    postalCode: '12343',
    street: 'street45',
    unitNo: '434',
    roCd: 'RC',
    collectorName: 'Admin',
    dateOfBreeding: '04/08/2019 03:54:50 PM',
    form3Id: '234',
    form3Status: 'Pending',
  },
  sampleIdForm3AnalysisVo: {
    sampleIdForm3HabitatVO: {
      habCd: 'hbcd',
      habRemarks: 'hcremarks',
      habSize: '3',
      habSizeUnit: '2',
      sampleIdSamplesVOList: [
        {
          barcodeId: '14d323',
          sampleId: '324s243',
          status: 'Pending Identification',
          identifiedBy: 'Admin',
          receivedDate: '02/21/2019 05:17:13 AM',
          sentDate: '08/03/2019 09:36:51 PM',
          collectDate: '08/18/2019 08:32:34 PM',
          firstExamineDate: '02/02/2019 02:30:00 PM',
          densityInCnt: '4',
          densityInDip: '3',
          sampleIdFindingsVOList: [
            {
              findingsId: 'fd12',
              specimenCd: 'specmcd',
              speciesCd: 'speccd',
              remarks: 'remarkds123',
              sampleTreatmentCd: 'spTmtCd',
              speciesStage: 'spStg',
              status: 'Identifed',
              vectorOfDiseaseCd: '323',
              genderCd: 'F',
            },
          ],
        },
      ],
    },
  },
};

const dataError = {
  errorMessage: 'No samples found',
  status: 'Fail',
  sampleIdForm3InfoVo: null,
};

export { dataSuccess, dataError };
