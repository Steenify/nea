import { getListTasksClaim, claimSampleService } from 'services/sampleIdentification';
import { actionCreator, sortFunc, dateTimeFormatStrings } from 'utils';
import Moment from 'moment';
import { toast } from 'react-toastify';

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
    return region === 'All' || item.regionOfficeCode === region;
  });
  const urgentList = regionList
    .filter(item => item.isUrgentCase)
    .sort((a, b) => sortFunc(a, b, data.sortValue));

  const lateList = regionList
    .filter(item => !item.isUrgentCase && item.isPrioritized)
    .sort((a, b) => sortFunc(a, b, data.sortValue));

  const normalList = regionList
    .filter(item => !item.isUrgentCase && !item.isPrioritized)
    .sort((a, b) => sortFunc(a, b, data.sortValue));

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

    const { status, data } = await getListTasksClaim();
    // const data = dataSuccess;
    // const status = 200;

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

export const CLAIM_SAMPLE = actionCreator('CLAIM_SAMPLE');
export const claimSampleAction = params => async dispatch => {
  try {
    dispatch({
      type: CLAIM_SAMPLE.PENDING,
    });

    const { status, data } = await claimSampleService(params);

    if (status === 200 && data.status === 'Pass') {
      if (data.status === 'Pass') {
        dispatch({
          type: CLAIM_SAMPLE.SUCCESS,
          // payload: data.sampleVO,
        });
      } else {
        throw data.errorMessageList.join(', ');
      }
    } else {
      throw String(`HTTP code ${status}`);
    }
  } catch (error) {
    toast.error(error);
    dispatch({
      type: CLAIM_SAMPLE.ERROR,
      payload: error,
    });
    throw error;
  }
};

export const RESET_CLAIM_TASK_REDUCER = 'RESET_CLAIM_TASK_REDUCER';
export const resetClaimTaskReducer = () => dispatch => {
  dispatch({
    type: RESET_CLAIM_TASK_REDUCER,
  });
};
