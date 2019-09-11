import { fakeRequest } from 'utils/request';
import { searchAnalystTasks } from 'services';
import { actionCreator } from 'utils';
import store from 'store';

export const ANALYST_TASK_SEARCH = actionCreator('ANALYST_TASK_SEARCH');
export const analystTaskSearchAction = () => async dispatch => {
  try {
    dispatch({
      type: ANALYST_TASK_SEARCH.PENDING,
    });

    const { status, data } = await searchAnalystTasks();

    if (status === 200 && data.status === 'Pass') {
      dispatch({
        type: ANALYST_TASK_SEARCH.SUCCESS,
        payload: data.graviTrapFindVOList,
      });
    } else {
      dispatch({
        type: ANALYST_TASK_SEARCH.ERROR,
      });
    }
  } catch (error) {
    dispatch({
      type: ANALYST_TASK_SEARCH.ERROR,
    });
    console.log('ANALYST_TASK_SEARCH', error);
  }
};

export const ANALYST_TASK_FILTER = 'ANALYST_TASK_FILTER';
export const analystTaskFilterAction = data => dispatch => {
  const {
    myWorkspaceReducer: {
      data: { taskList },
    },
  } = store.getState();
  var filteredList = taskList.filter(item => {
    return item[data.searchType]
      .toLowerCase()
      .includes(data.searchText.toLowerCase());
  });
  dispatch({
    type: ANALYST_TASK_FILTER,
    payload: filteredList,
  });
};
