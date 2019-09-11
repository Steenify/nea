const dataSuccess = {
  errorMessageList: [''],
  status: 'Pass',
  graviTrapFindVO: null,
  graviTrapFindVOList: [
    {
      analystBottleCnt: 10,
      analystSpecimentCnt: 20,
      blockNo: 12,
      buildingName: null,
      levelNo: 10,
      premise: 'HDB',
      roadName: 'Ubi Avenue1',
      unitNo: 16,
      trapCd: '2A',
      vcs2CaseId: '2019-24-470123-2A',
      status: 'Pending Audit',
      roCd: null,
      grcCd: null,
      divisionCd: 'Eunos',
      eweek: 24,
      conBottleCnt: 12,
      conSpecimentCnt: 22,
    },
    {
      analystBottleCnt: 9,
      analystSpecimentCnt: 23,
      blockNo: 12,
      buildingName: null,
      levelNo: 10,
      premise: 'Apartment',
      roadName: 'Alexandra',
      unitNo: 16,
      trapCd: '1B',
      vcs2CaseId: '2019-15-470123-1B',
      status: 'Show Cause',
      roCd: null,
      grcCd: null,
      divisionCd: 'Aljunied',
      eweek: 16,
      conBottleCnt: 12,
      conSpecimentCnt: 22,
    },
  ],
};

const dataError = {
  errorMessageList: ['No tasks claimed'],
  status: 'Fail',
  graviTrapFindVO: null,
  graviTrapFindVOList: null,
};

export { dataSuccess, dataError };
