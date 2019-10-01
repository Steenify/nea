import { getListTaskMyWorkspace } from 'services/sampleIdentification';
import { actionCreator } from 'utils';
import { dataSuccess } from 'constants/fake-sample-claim-tasks';
import Moment from 'moment';

export const SAMPLE_MY_WORKSPACE_FILTER = 'SAMPLE_MY_WORKSPACE_FILTER';
export const sampleMyWorkspaceFilter = () => (dispatch, getState) => {
  const {
    sampleIdentificationReducers: {
      myWorkspace: {
        data: { taskList },
      },
    },
  } = getState();

  const today = Moment();
  const urgentList = taskList.filter(item => {
    return item.isUrgentCase === 'True';
  });

  const lateList = taskList.filter(item => {
    const breedingDate = new Date(item.breedingDate);
    return (
      item.isUrgentCase !== 'True' && today.diff(breedingDate, 'days', true) > 2
    );
  });

  const normalList = taskList.filter(item => {
    const breedingDate = new Date(item.breedingDate);
    return (
      item.isUrgentCase !== 'True' &&
      today.diff(breedingDate, 'days', true) <= 2
    );
  });

  dispatch({
    type: SAMPLE_MY_WORKSPACE_FILTER,
    payload: [...urgentList, ...lateList, ...normalList],
  });
};

export const SAMPLE_MY_WORKSPACE_SEARCH = actionCreator(
  'SAMPLE_MY_WORKSPACE_SEARCH',
);
export const sampleMyWorkspaceSearch = () => async dispatch => {
  try {
    dispatch({
      type: SAMPLE_MY_WORKSPACE_SEARCH.PENDING,
    });

    // const {
    //   status,
    //   //data
    // } = await getListTaskMyWorkspace();
    const data = dataSuccess;
    const status = 200;

    if (status === 200 && data.status === 'Pass') {
      dispatch({
        type: SAMPLE_MY_WORKSPACE_SEARCH.SUCCESS,
        payload: data.sampleIdList,
      });
      dispatch(sampleMyWorkspaceFilter());
    } else {
      dispatch({
        type: SAMPLE_MY_WORKSPACE_SEARCH.ERROR,
      });
    }
  } catch (error) {
    dispatch({
      type: SAMPLE_MY_WORKSPACE_SEARCH.ERROR,
    });
  }
};
