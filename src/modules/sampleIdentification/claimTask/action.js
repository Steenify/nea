import {
  getListTasksClaim,
  validateScannedBarcode,
} from 'services/sampleIdentification';
import { actionCreator } from 'utils';
import { dataSuccess } from 'constants/fake-sample-claim-tasks';
import Moment from 'moment';

export const SAMPLE_TASK_FILTER = 'SAMPLE_TASK_FILTER';
export const sampleTaskFilter = data => (dispatch, getState) => {
  const {
    sampleIdentificationReducers: {
      claimTask: {
        data: { taskList },
      },
    },
  } = getState();

  const today = Moment();
  const regionList = taskList.filter(item => {
    const region = data.selectedRegion;
    return region === 'All' || item.depositedBy === region;
  });
  const urgentList = regionList
    .filter(item => {
      return item.isUrgentCase === 'True';
    })
    .sort((a, b) => {
      if (data.sortValue.desc) {
        return a[data.sortValue.id] < b[data.sortValue.id];
      }
      return a[data.sortValue.id] > b[data.sortValue.id];
    });

  const lateList = regionList
    .filter(item => {
      const breedingDate = new Date(item.breedingDate);
      return (
        item.isUrgentCase !== 'True' &&
        today.diff(breedingDate, 'days', true) > 2
      );
    })
    .sort((a, b) => {
      if (data.sortValue.desc) {
        return a[data.sortValue.id] < b[data.sortValue.id];
      }
      return a[data.sortValue.id] > b[data.sortValue.id];
    });

  const normalList = regionList
    .filter(item => {
      const breedingDate = new Date(item.breedingDate);
      return (
        item.isUrgentCase !== 'True' &&
        today.diff(breedingDate, 'days', true) <= 2
      );
    })
    .sort((a, b) => {
      if (data.sortValue.desc) {
        return a[data.sortValue.id] < b[data.sortValue.id];
      }
      return a[data.sortValue.id] > b[data.sortValue.id];
    });

  //console.log([...urgentList, ...lateList, ...normalList]);
  dispatch({
    type: SAMPLE_TASK_FILTER,
    payload: [...urgentList, ...lateList, ...normalList],
  });
};

export const SAMPLE_TASK_SEARCH = actionCreator('SAMPLE_TASK_SEARCH');
export const sampleTaskSearch = () => async dispatch => {
  try {
    dispatch({
      type: SAMPLE_TASK_SEARCH.PENDING,
    });

    // const {
    //   status,
    //   //data
    // } = await getListTasksClaim();
    const data = dataSuccess;
    const status = 200;

    if (status === 200 && data.status === 'Pass') {
      dispatch({
        type: SAMPLE_TASK_SEARCH.SUCCESS,
        payload: data.sampleIdList,
      });
      dispatch(
        sampleTaskFilter({
          sortValue: {
            id: 'breedingDate',
            label: 'Breeding Detection',
            desc: false,
          },
          selectedRegion: 'All',
        }),
      );
    } else {
      dispatch({
        type: SAMPLE_TASK_SEARCH.ERROR,
      });
    }
  } catch (error) {
    dispatch({
      type: SAMPLE_TASK_SEARCH.ERROR,
    });
  }
};

export const VALIDATE_BARCODE = actionCreator('VALIDATE_BARCODE');
export const validateBarcode = params => async dispatch => {
  try {
    dispatch({
      type: VALIDATE_BARCODE.PENDING,
    });

    const { status, data } = await validateScannedBarcode(params);
    //const data = dataSuccess;

    if (status === 200 && data.status === 'Pass') {
      if (data.status === 'Pass') {
        dispatch({
          type: VALIDATE_BARCODE.SUCCESS,
          payload: data.sampleVO,
        });
      } else {
        dispatch({
          type: VALIDATE_BARCODE.ERROR,
          payload: data.errorMessageList.join(', '),
        });
      }
    } else {
      dispatch({
        type: VALIDATE_BARCODE.ERROR,
      });
    }
  } catch (error) {
    dispatch({
      type: VALIDATE_BARCODE.ERROR,
    });
  }
};

export const RESET_CLAIM_TASK_REDUCER = 'RESET_CLAIM_TASK_REDUCER';
export const resetClaimTaskReducer = () => dispatch => {
  dispatch({
    type: RESET_CLAIM_TASK_REDUCER,
  });
};
