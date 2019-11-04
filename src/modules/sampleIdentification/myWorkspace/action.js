import { getListTaskMyWorkspace } from 'services/sampleIdentification';
import { actionCreator, actionTryCatchCreator } from 'utils';

export const SAMPLE_MY_WORKSPACE_FILTER = 'SAMPLE_MY_WORKSPACE_FILTER';
export const sampleMyWorkspaceFilter = () => (dispatch, getState) => {
  const {
    sampleIdentificationReducers: {
      myWorkspace: {
        data: { taskList },
      },
    },
  } = getState();
  const urgentList = taskList.filter(item => item.isUrgentCase);

  const lateList = taskList.filter(item => !item.isUrgentCase && item.isPrioritized);

  const normalList = taskList.filter(item => !item.isUrgentCase && !item.isPrioritized);

  dispatch({
    type: SAMPLE_MY_WORKSPACE_FILTER,
    payload: [...urgentList, ...lateList, ...normalList],
  });
};

export const SAMPLE_MY_WORKSPACE_SEARCH = actionCreator('SAMPLE_MY_WORKSPACE_SEARCH');
export const sampleMyWorkspaceSearch = () => async dispatch => {
  const onPending = () => {
    dispatch({
      type: SAMPLE_MY_WORKSPACE_SEARCH.PENDING,
    });
  };
  const onSuccess = data => {
    dispatch({
      type: SAMPLE_MY_WORKSPACE_SEARCH.SUCCESS,
      payload: data.claimTaskVOs,
    });
    dispatch(sampleMyWorkspaceFilter());
  };
  const onError = error => {
    dispatch({
      type: SAMPLE_MY_WORKSPACE_SEARCH.ERROR,
      payload: error,
    });
  };
  await actionTryCatchCreator(getListTaskMyWorkspace(), onPending, onSuccess, onError);
};
