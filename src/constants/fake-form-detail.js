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
    dateOfBreeding: '1242019',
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
          receivedDate: '12092019',
          sentDate: '31122019',
          collectDate: '21052019',
          firstExamineDate: '14092019',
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
