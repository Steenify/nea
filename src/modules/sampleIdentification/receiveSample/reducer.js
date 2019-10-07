import update from 'react-addons-update';
import {
  RECEIVE_SAMPLE_FILTER,
  RECEIVE_VALIDATE_BARCODE,
  RESET_RECEIVE_SAMPLE_REDUCER,
  REJECT_RECEIVE_SAMPLE,
  ACCEPT_URGENT_SAMPLE,
  REACCEPT_RECEIVE_SAMPLE,
} from './action';

const initialState = {
  ui: {
    isLoading: false,
    errorMessage: null,
  },
  data: {
    taskList: [],
    filteredTaskList: [],
    scannedSample: null,
    workingSample: null,
  },
};

const reducer = (state = initialState, action) => {
  const { type, payload } = action;

  switch (type) {
    case RECEIVE_SAMPLE_FILTER:
      return update(state, {
        data: {
          filteredTaskList: { $set: payload },
        },
      });
    case RECEIVE_VALIDATE_BARCODE.PENDING:
      return update(state, {
        ui: {
          isLoading: { $set: true },
        },
      });
    case RECEIVE_VALIDATE_BARCODE.SUCCESS:
      return update(state, {
        ui: {
          isLoading: { $set: false },
          errorMessage: { $set: null },
        },
        data: {
          scannedSample: { $set: payload },
          filteredTaskList: { $push: [payload] },
        },
      });
    case RECEIVE_VALIDATE_BARCODE.ERROR:
      return update(state, {
        ui: {
          isLoading: { $set: false },
          errorMessage: { $set: payload },
        },
        // data: {
        //   scannedSample: { $set: null },
        // },
      });
    case REJECT_RECEIVE_SAMPLE: {
      const {
        data: { filteredTaskList },
      } = state;
      const index = filteredTaskList.findIndex(
        item => item.barcodeId === payload.barcodeId,
      );
      const updatedList = update(filteredTaskList, {
        [index]: { $set: { ...filteredTaskList[index], ...payload } },
      });
      return update(state, {
        data: {
          filteredTaskList: { $set: updatedList },
          // scannedSample: { $set: null },
        },
      });
    }
    case ACCEPT_URGENT_SAMPLE: {
      const {
        data: { filteredTaskList, scannedSample },
      } = state;
      const index = filteredTaskList.findIndex(
        item => item.barcodeId === payload.barcodeId,
      );
      const updatedList = update(filteredTaskList, {
        [index]: { $set: { ...filteredTaskList[index], isUrgentCase: true } },
      });
      const updatedScannedSample = update(scannedSample, {
        isUrgentCase: { $set: true },
      });
      return update(state, {
        data: {
          filteredTaskList: { $set: updatedList },
          scannedSample: { $set: updatedScannedSample },
        },
      });
    }
    case REACCEPT_RECEIVE_SAMPLE: {
      const {
        data: { filteredTaskList },
      } = state;
      const index = filteredTaskList.findIndex(
        item => item.barcodeId === payload.barcodeId,
      );
      const updatedList = update(filteredTaskList, {
        [index]: { $set: { ...filteredTaskList[index], ...payload } },
      });
      return update(state, {
        data: {
          filteredTaskList: { $set: updatedList },
          //scannedSample: { $set: null },
        },
      });
    }
    case RESET_RECEIVE_SAMPLE_REDUCER:
      return initialState;
    default:
      return state;
  }
};

export default reducer;
