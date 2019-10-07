import { validateScannedBarcode } from 'services/sampleIdentification';
import { actionCreator } from 'utils';
import { randomData, resetRandom } from 'constants/fake-scan-barcode';
import { toast } from 'react-toastify';
import Moment from 'moment';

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
    .filter(item => {
      return item.isUrgentCase;
    })
    .sort((a, b) => {
      if (data.sortValue.desc) {
        return a[data.sortValue.id] <= b[data.sortValue.id];
      }
      return a[data.sortValue.id] >= b[data.sortValue.id];
    });

  const lateList = filteredTaskList
    .filter(item => {
      const sendDateTime = new Date(item.sendDateTime);
      return !item.isUrgentCase && today.diff(sendDateTime, 'days', true) > 2;
    })
    .sort((a, b) => {
      if (data.sortValue.desc) {
        return a[data.sortValue.id] <= b[data.sortValue.id];
      }
      return a[data.sortValue.id] >= b[data.sortValue.id];
    });

  const normalList = filteredTaskList
    .filter(item => {
      const sendDateTime = new Date(item.sendDateTime);
      return !item.isUrgentCase && today.diff(sendDateTime, 'days', true) <= 2;
    })
    .sort((a, b) => {
      if (data.sortValue.desc) {
        return a[data.sortValue.id] <= b[data.sortValue.id];
      }
      return a[data.sortValue.id] >= b[data.sortValue.id];
    });
  const noSenderList = filteredTaskList
    .filter(item => {
      return !item.senderName && !item.isUrgentCase;
    })
    .sort((a, b) => {
      if (data.sortValue.desc) {
        return a[data.sortValue.id] <= b[data.sortValue.id];
      }
      return a[data.sortValue.id] >= b[data.sortValue.id];
    });
  dispatch({
    type: RECEIVE_SAMPLE_FILTER,
    payload: [...urgentList, ...noSenderList, ...lateList, ...normalList],
  });
};

export const RECEIVE_VALIDATE_BARCODE = actionCreator(
  'RECEIVE_VALIDATE_BARCODE',
);
export const receiveValidateBarcode = params => async dispatch => {
  try {
    dispatch({
      type: RECEIVE_VALIDATE_BARCODE.PENDING,
    });

    //const { status, data } = await validateScannedBarcode(params);
    const status = 200;
    const data = randomData();

    if (status === 200) {
      if (data.status === 'Pass') {
        dispatch({
          type: RECEIVE_VALIDATE_BARCODE.SUCCESS,
          payload: data.sampleVO,
        });
        dispatch(
          receiveSampleFilter({
            sortValue: {
              id: 'sendDateTime',
              desc: true,
            },
          }),
        );
      } else {
        toast.error(data.errorMessageList.join(', '));
        dispatch({
          type: RECEIVE_VALIDATE_BARCODE.ERROR,
          payload: data.errorMessageList.join(', '),
        });
      }
    } else {
      dispatch({
        type: RECEIVE_VALIDATE_BARCODE.ERROR,
        payload: 'Status not 200',
      });
    }
  } catch (error) {
    dispatch({
      type: RECEIVE_VALIDATE_BARCODE.ERROR,
    });
  }
};

export const REACCEPT_RECEIVE_SAMPLE = 'REACCEPT_RECEIVE_SAMPLE';
export const reacceptSample = data => dispatch => {
  dispatch({
    type: REACCEPT_RECEIVE_SAMPLE,
    payload: data,
  });
};

export const REJECT_RECEIVE_SAMPLE = 'REJECT_RECEIVE_SAMPLE';
export const rejectSample = data => dispatch => {
  dispatch({
    type: REJECT_RECEIVE_SAMPLE,
    payload: data,
  });
};

export const ACCEPT_URGENT_SAMPLE = 'ACCEPT_URGENT_SAMPLE';
export const acceptUrgentSample = data => dispatch => {
  dispatch({
    type: ACCEPT_URGENT_SAMPLE,
    payload: data,
  });
};

export const RESET_RECEIVE_SAMPLE_REDUCER = 'RESET_RECEIVE_SAMPLE_REDUCER';
export const resetReceiveSampleReducer = () => dispatch => {
  resetRandom();
  dispatch({
    type: RESET_RECEIVE_SAMPLE_REDUCER,
  });
};
