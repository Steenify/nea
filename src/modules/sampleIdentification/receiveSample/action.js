import { validateScannedBarcode, submitReceivedSample } from 'services/sampleIdentification';
import { uploadFile, getSysConfigurations, deleteFile } from 'services/fileOperations';
import { actionCreator, sortFunc, dateTimeFormatStrings } from 'utils';
import { randomData, resetRandom, getSample } from 'constants/api-fake-data/fake-scan-barcode';
import {
  getSysConfigSuccess,
  uploadSuccess,
  deleteSuccess,
} from 'constants/api-fake-data/fake-file-operatation';
import { toast } from 'react-toastify';
import FileSubmissionRule from 'constants/file-operation';
import Moment from 'moment';

// API actions

export const RECEIVE_SAMPLE_VALIDATE_BARCODE = actionCreator('RECEIVE_SAMPLE_VALIDATE_BARCODE');
export const receiveValidateBarcode = params => async dispatch => {
  try {
    dispatch({
      type: RECEIVE_SAMPLE_VALIDATE_BARCODE.PENDING,
    });

    //const { status, data } = await validateScannedBarcode(params);
    const status = 200;
    const data = getSample(params.barcodeId);

    if (status === 200) {
      if (data.status === 'Pass') {
        dispatch({
          type: RECEIVE_SAMPLE_VALIDATE_BARCODE.SUCCESS,
          payload: data.sampleVO,
        });
        dispatch(
          receiveSampleFilter({
            sortValue: {
              id: 'scannedTime',
              desc: true,
            },
          }),
        );
      } else {
        throw data.errorMessageList.join(', ');
      }
    } else {
      throw String(`HTTP code ${status}`);
    }
  } catch (error) {
    toast.error(error);
    dispatch({
      type: RECEIVE_SAMPLE_VALIDATE_BARCODE.ERROR,
      payload: error,
    });
  }
};

export const RECEIVE_SAMPLE_GET_FILE_CONFIGS = actionCreator('RECEIVE_SAMPLE_GET_FILE_CONFIGS');
export const getSysFileConfigurations = sampleId => async dispatch => {
  try {
    dispatch({
      type: RECEIVE_SAMPLE_GET_FILE_CONFIGS.PENDING,
    });

    // const params = {
    //   submissionType: FileSubmissionRule.sampleIdentification.type,
    //   submissionId: FileSubmissionRule.sampleIdentification.prefix + sampleId,
    // };
    // const { status, data } = await getSysConfigurations(params);
    const status = 200;
    const data = getSysConfigSuccess;

    if (status === 200) {
      if (data.status === 'Pass') {
        dispatch({
          type: RECEIVE_SAMPLE_GET_FILE_CONFIGS.SUCCESS,
          payload: data,
        });
      } else {
        throw data.errorMessage.join(', ');
      }
    } else {
      throw String('HTTP Status not 200');
    }
  } catch (error) {
    toast.error(error);
    dispatch({
      type: RECEIVE_SAMPLE_GET_FILE_CONFIGS.ERROR,
      payload: error,
    });
    throw error;
  }
};

export const RECEIVE_SAMPLE_UPLOAD_IMAGE = actionCreator('RECEIVE_SAMPLE_UPLOAD_IMAGE');
export const uploadRejectImage = (sampleId, file) => async dispatch => {
  try {
    dispatch({
      type: RECEIVE_SAMPLE_UPLOAD_IMAGE.PENDING,
    });

    // const params = {
    //   file,
    //   fileStatus: '',
    //   submissionType: FileSubmissionRule.sampleIdentification.type,
    //   submissionId: FileSubmissionRule.sampleIdentification.prefix + sampleId,
    // };
    // const { status, data } = await uploadFile(params);
    const status = 200;
    const data = uploadSuccess;

    if (status === 200) {
      if (data.status === 'Pass') {
        dispatch({
          type: RECEIVE_SAMPLE_UPLOAD_IMAGE.SUCCESS,
          payload: data,
        });
      } else {
        throw data.errorMessage.join(', ');
      }
    } else {
      throw String('HTTP Status not 200');
    }
  } catch (error) {
    toast.error(error);
    dispatch({
      type: RECEIVE_SAMPLE_UPLOAD_IMAGE.ERROR,
      payload: error,
    });
    throw error;
  }
};

export const RECEIVE_SAMPLE_DELETE_IMAGE = actionCreator('RECEIVE_SAMPLE_DELETE_IMAGE');
export const deleteRejectImage = fileId => async dispatch => {
  try {
    dispatch({
      type: RECEIVE_SAMPLE_DELETE_IMAGE.PENDING,
    });
    // const params = {
    //   fileId,
    // };
    // const { status, data } = await deleteFile(params);
    const status = 200;
    const data = deleteSuccess;

    if (status === 200) {
      if (data.status === 'Pass') {
        dispatch({
          type: RECEIVE_SAMPLE_DELETE_IMAGE.SUCCESS,
          payload: data,
        });
      } else {
        throw data.errorMessage.join(', ');
      }
    } else {
      throw String('HTTP Status not 200');
    }
  } catch (error) {
    toast.error(error);
    dispatch({
      type: RECEIVE_SAMPLE_DELETE_IMAGE.ERROR,
      payload: error,
    });
    throw error;
  }
};

export const RECEIVE_SAMPLE_SUBMIT = actionCreator('RECEIVE_SAMPLE_SUBMIT');
export const submitReceivedSamples = params => async dispatch => {
  try {
    dispatch({
      type: RECEIVE_SAMPLE_SUBMIT.PENDING,
    });
    const { status, data } = await submitReceivedSample(params);
    // const status = 200;
    // const data = { status: 'Pass' };

    if (status === 200) {
      if (data.status === 'Pass') {
        dispatch({
          type: RECEIVE_SAMPLE_SUBMIT.SUCCESS,
          payload: data.sampleIdList,
        });
      } else {
        throw data.errorMessageList.join(', ');
      }
    } else {
      throw String('HTTP Status not 200');
    }
  } catch (error) {
    toast.error(error);
    dispatch({
      type: RECEIVE_SAMPLE_SUBMIT.ERROR,
      payload: error,
    });
    throw error;
  }
};

// Local actions

export const RECEIVE_SAMPLE_FILTER = 'RECEIVE_SAMPLE_FILTER';
export const receiveSampleFilter = data => (dispatch, getState) => {
  const {
    sampleIdentificationReducers: {
      receiveSample: {
        data: { filteredTaskList },
      },
    },
  } = getState();

  const today = Moment();
  const urgentList = filteredTaskList
    .filter(item => item.isUrgentCase)
    .sort((a, b) => sortFunc(a, b, data.sortValue));

  const notUrgentList = filteredTaskList
    .filter(item => !item.isUrgentCase)
    .sort((a, b) => sortFunc(a, b, data.sortValue));

  // const lateList = filteredTaskList
  //   .filter(item => {
  //     const sendDateTime = Moment(item.sendDateTime, dateTimeFormatStrings);
  //     return !item.isUrgentCase && today.diff(sendDateTime, 'days', true) > 2;
  //   })
  //   .sort((a, b) => sortFunc(a, b, data.sortValue));

  // const normalList = filteredTaskList
  //   .filter(item => {
  //     const sendDateTime = Moment(item.sendDateTime, dateTimeFormatStrings);
  //     return !item.isUrgentCase && today.diff(sendDateTime, 'days', true) <= 2;
  //   })
  //   .sort((a, b) => sortFunc(a, b, data.sortValue));

  // const noSenderList = filteredTaskList
  //   .filter(item => {
  //     return !item.senderName && !item.isUrgentCase;
  //   })
  //   .sort((a, b) => sortFunc(a, b, data.sortValue));
  dispatch({
    type: RECEIVE_SAMPLE_FILTER,
    payload: [...urgentList, ...notUrgentList],
  });
};

export const RECEIVE_SAMPLE_REACCEPT = 'RECEIVE_SAMPLE_REACCEPT';
export const reacceptSample = data => dispatch => {
  dispatch({
    type: RECEIVE_SAMPLE_REACCEPT,
    payload: data,
  });
};

export const RECEIVE_SAMPLE_REJECT = 'RECEIVE_SAMPLE_REJECT';
export const rejectSample = data => dispatch => {
  dispatch({
    type: RECEIVE_SAMPLE_REJECT,
    payload: data,
  });
};

export const RECEIVE_SAMPLE_ACCEPT_URGENT = 'RECEIVE_SAMPLE_ACCEPT_URGENT';
export const acceptUrgentSample = data => dispatch => {
  dispatch({
    type: RECEIVE_SAMPLE_ACCEPT_URGENT,
    payload: data,
  });
};

export const RECEIVE_SAMPLE_RESET_REDUCER = 'RECEIVE_SAMPLE_RESET_REDUCER';
export const resetReceiveSampleReducer = () => dispatch => {
  resetRandom();
  dispatch({
    type: RECEIVE_SAMPLE_RESET_REDUCER,
  });
};
