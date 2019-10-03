const dataSuccess = [
  {
    errorMessageList: [''],
    status: 'Pass',
    sampleVO: {
      barcodeId: 'CRO-A123456-19',
      senderName: 'Ben Wong',
      sendDateTime: '11/09/2018 10:09 AM',
      sendDate: '11/09/2018',
      sendTime: '10:09 AM',
      senderContactNo: '32324333',
      regionOfficeCode: 'CRO',
      isUrgentCase: true,
      sampleStatusDesc: 'Sending to EHI',
      sampleId: 'HH02-M06-300119',
    },
  },
  {
    errorMessageList: [''],
    status: 'Pass',
    sampleVO: {
      barcodeId: 'CRO-A123456-20',
      senderName: 'Ben Wong',
      sendDateTime: '11/09/2018 10:09 AM',
      sendDate: '11/09/2018',
      sendTime: '10:09 AM',
      senderContactNo: '32324333',
      regionOfficeCode: 'CRO',
      isUrgentCase: false,
      sampleStatusDesc: 'Sending to EHI',
      sampleId: 'HH02-M06-300119',
    },
  },
  {
    errorMessageList: [''],
    status: 'Pass',
    sampleVO: {
      barcodeId: 'CRO-A123456-21',
      senderName: 'Ben Wong',
      sendDateTime: '11/09/2018 10:09 AM',
      sendDate: '11/09/2018',
      sendTime: '10:09 AM',
      senderContactNo: '32324333',
      regionOfficeCode: 'CRO',
      isUrgentCase: false,
      sampleStatusDesc: 'Sending to EHI',
      sampleId: 'HH02-M06-300119',
    },
  },
  {
    errorMessageList: [''],
    status: 'Pass',
    sampleVO: {
      barcodeId: 'CRO-A123456-22',
      senderName: 'Ben Wong',
      sendDateTime: '11/09/2018 10:09 AM',
      sendDate: '11/09/2018',
      sendTime: '10:09 AM',
      senderContactNo: '32324333',
      regionOfficeCode: 'CRO',
      isUrgentCase: true,
      sampleStatusDesc: 'Sending to EHI',
      sampleId: 'HH02-M06-300119',
    },
  },
  {
    errorMessageList: [''],
    status: 'Pass',
    sampleVO: {
      barcodeId: 'CRO-A123456-23',
      senderName: '',
      sendDateTime: '',
      sendDate: '',
      sendTime: '',
      senderContactNo: '',
      regionOfficeCode: 'CRO',
      isUrgentCase: false,
      sampleStatusDesc: 'Collected',
      sampleId: 'HH02-M06-300119',
    },
  },
];

const dataError = {
  errorMessageList: ['Barcode not valid.'],
  status: 'Fail',
  sampleIdMgmtVO: null,
  requestBody: null,
};

let returnedIndex = [];

const resetRandom = () => {
  returnedIndex = [];
};

const randomData = () => {
  if (returnedIndex.length === dataSuccess.length) {
    return dataError;
  }
  const min = 0;
  const max = dataSuccess.length - 1;
  let rand = 0;
  do {
    rand = Math.floor(Math.random() * (max - min + 1) + min);
    if (!returnedIndex.includes(rand)) {
      returnedIndex.push(rand);
      return dataSuccess[rand];
    }
  } while (returnedIndex.includes(rand));
};
export { randomData, resetRandom };
