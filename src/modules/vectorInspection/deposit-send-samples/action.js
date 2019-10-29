import {
  getDepositListingService,
  getSendListingService,
  submitDepositService,
  submitSendService,
  validateBarcodeDepositService,
  validateBarcodeSendService,
} from 'services/vectorInspection';
import { actionCreator, sortFunc, dateTimeFormatStrings } from 'utils';
import Moment from 'moment';
import { toast } from 'react-toastify';

const defaultFilterData = {
  datePickerValue: {
    startDate: null,
    endDate: null,
    selectedValue: 'breedingDetectionDateTime',
  },
};

export const VECTOR_INSPECTION_DEPOSIT_SEND_FILTER = 'VECTOR_INSPECTION_DEPOSIT_SEND_FILTER';
export const sampleQueryStatusFilter = (data = defaultFilterData) => (dispatch, getState) => {
  const {
    vectorInspectionReducers: {
      depositSendSamples: {
        data: { samples },
      },
    },
  } = getState();

  const scannedList = samples
    .filter(sample => sample.isScanned)
    .sort((a, b) => sortFunc(a, b, { id: 'scannedTime', desc: true }));
  if (scannedList.length > 0) {
    scannedList[scannedList.length - 1].hasBottomDivider = true;
  }

  const { datePickerValue } = data;
  const normalList = samples.filter(sample => {
    let check = !sample.isScanned;
    if (datePickerValue) {
      const { startDate, endDate } = datePickerValue;
      const dateCompare = Moment(sample[datePickerValue.selectedValue], dateTimeFormatStrings);
      if (endDate) {
        check = endDate.endOf('day').diff(dateCompare) >= 0 && check;
      }
      if (startDate) {
        check = dateCompare.diff(startDate.startOf('day')) >= 0 && check;
      }
    }
    return check;
  });

  dispatch({
    type: VECTOR_INSPECTION_DEPOSIT_SEND_FILTER,
    payload: [...scannedList, ...normalList],
  });
};

export const VECTOR_INSPECTION_DEPOSIT_LISTING = actionCreator('VECTOR_INSPECTION_DEPOSIT_LISTING');
export const getDepositListingAction = () => async dispatch => {
  try {
    dispatch({
      type: VECTOR_INSPECTION_DEPOSIT_LISTING.PENDING,
    });

    const { status, data } = await getDepositListingService();

    if (status === 200) {
      if (data.status === 'Pass') {
        dispatch({
          type: VECTOR_INSPECTION_DEPOSIT_LISTING.SUCCESS,
          payload: data.samples,
        });
        dispatch(sampleQueryStatusFilter());
        return data.samples;
      }
      throw data.errorMessageList.join(', ');
    } else {
      throw String(`HTTP code ${status}`);
    }
  } catch (error) {
    toast.error(error);
    dispatch({
      type: VECTOR_INSPECTION_DEPOSIT_LISTING.ERROR,
      payload: error,
    });
    throw error;
  }
};

export const VECTOR_INSPECTION_SEND_LISTING = actionCreator('VECTOR_INSPECTION_SEND_LISTING');
export const getSendListingAction = () => async dispatch => {
  try {
    dispatch({
      type: VECTOR_INSPECTION_SEND_LISTING.PENDING,
    });

    const { status, data } = await getSendListingService();

    if (status === 200) {
      if (data.status === 'Pass') {
        dispatch({
          type: VECTOR_INSPECTION_SEND_LISTING.SUCCESS,
          payload: data.samples,
        });
        dispatch(sampleQueryStatusFilter());
        return data.samples;
      }
      throw data.errorMessageList.join(', ');
    } else {
      throw String(`HTTP code ${status}`);
    }
  } catch (error) {
    toast.error(error);
    dispatch({
      type: VECTOR_INSPECTION_SEND_LISTING.ERROR,
      payload: error,
    });
    throw error;
  }
};

export const VECTOR_INSPECTION_VALIDATE_SEND = actionCreator('VECTOR_INSPECTION_VALIDATE_SEND');
export const validateBarcodeSendAction = barcodeId => async dispatch => {
  try {
    dispatch({
      type: VECTOR_INSPECTION_VALIDATE_SEND.PENDING,
    });

    const { status, data } = await validateBarcodeSendService({ barcodeId });

    if (status === 200) {
      if (data.status === 'Pass') {
        dispatch({
          type: VECTOR_INSPECTION_VALIDATE_SEND.SUCCESS,
          payload: data.sample,
        });
        dispatch(sampleQueryStatusFilter());
        return data.sample;
      }
      throw data.errorMessageList.join(', ');
    } else {
      throw String(`HTTP code ${status}`);
    }
  } catch (error) {
    toast.error(error);
    dispatch({
      type: VECTOR_INSPECTION_VALIDATE_SEND.ERROR,
      payload: error,
    });
    throw error;
  }
};

export const VECTOR_INSPECTION_VALIDATE_DEPOSIT = actionCreator('VECTOR_INSPECTION_VALIDATE_DEPOSIT');
export const validateBarcodeDepositAction = barcodeId => async dispatch => {
  try {
    dispatch({
      type: VECTOR_INSPECTION_VALIDATE_DEPOSIT.PENDING,
    });

    const { status, data } = await validateBarcodeDepositService({ barcodeId });

    if (status === 200) {
      if (data.status === 'Pass') {
        dispatch({
          type: VECTOR_INSPECTION_VALIDATE_DEPOSIT.SUCCESS,
          payload: data.sample,
        });
        dispatch(sampleQueryStatusFilter());
        return data.sample;
      }
      throw data.errorMessageList.join(', ');
    } else {
      throw String(`HTTP code ${status}`);
    }
  } catch (error) {
    toast.error(error);
    dispatch({
      type: VECTOR_INSPECTION_VALIDATE_DEPOSIT.ERROR,
      payload: error,
    });
    throw error;
  }
};

export const VECTOR_INSPECTION_SUBMIT_DEPOSIT = actionCreator('VECTOR_INSPECTION_SUBMIT_DEPOSIT');
export const submitDepositAction = params => async dispatch => {
  try {
    dispatch({
      type: VECTOR_INSPECTION_SUBMIT_DEPOSIT.PENDING,
    });

    const { status, data } = await submitDepositService(params);

    if (status === 200) {
      if (data.status === 'Pass') {
        dispatch({
          type: VECTOR_INSPECTION_SUBMIT_DEPOSIT.SUCCESS,
          payload: data.samples,
        });
        dispatch(sampleQueryStatusFilter());
        return data.samples;
      }
      throw data.errorMessageList.join(', ');
    } else {
      throw String(`HTTP code ${status}`);
    }
  } catch (error) {
    toast.error(error);
    dispatch({
      type: VECTOR_INSPECTION_SUBMIT_DEPOSIT.ERROR,
      payload: error,
    });
    throw error;
  }
};

export const VECTOR_INSPECTION_SUBMIT_SEND = actionCreator('VECTOR_INSPECTION_SUBMIT_SEND');
export const submitSendAction = params => async dispatch => {
  try {
    dispatch({
      type: VECTOR_INSPECTION_SUBMIT_SEND.PENDING,
    });

    const { status, data } = await submitSendService(params);

    if (status === 200) {
      if (data.status === 'Pass') {
        dispatch({
          type: VECTOR_INSPECTION_SUBMIT_SEND.SUCCESS,
          payload: data.samples,
        });
        dispatch(sampleQueryStatusFilter());
        return data.samples;
      }
      throw data.errorMessageList.join(', ');
    } else {
      throw String(`HTTP code ${status}`);
    }
  } catch (error) {
    toast.error(error);
    dispatch({
      type: VECTOR_INSPECTION_SUBMIT_SEND.ERROR,
      payload: error,
    });
    throw error;
  }
};
