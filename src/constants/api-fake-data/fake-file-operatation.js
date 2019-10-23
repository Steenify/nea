const getSysConfigSuccess = {
  status: 'Pass',
  submissionId: 'RECREJ12345',
  maxSingleFileSize: '10240000',
  maxGroupFileSize: '20480000',
  allowedFileTypes: ['jpg', 'png'],
};

const getSysConfigFail = {
  status: 'Fail',
  errorMessageList: ['Submission Type is Invalid'],
};

const uploadSuccess = {
  status: 'Pass',
  fileId: 'string',
};

const uploadFail = {
  status: 'Fail',
  errorMessage: ['File exceeds maximum file size limit - 5MB'],
};

const downloadSuccess = {
  status: 'Pass',
  fileData: 'byte[]',
  fileName: 'string',
  fileType: 'string',
};

const downloadFail = {
  status: 'Fail',
  errorMessage: ['File is Invalid.'],
};

const deleteSuccess = {
  status: 'Pass',
};

const deleteFail = {
  status: 'Fail',
  errorMessage: ['File is Invalid'],
};

export {
  getSysConfigSuccess,
  getSysConfigFail,
  uploadSuccess,
  uploadFail,
  downloadSuccess,
  downloadFail,
  deleteSuccess,
  deleteFail,
};
