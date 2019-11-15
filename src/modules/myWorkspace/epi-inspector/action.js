import { caseListService } from 'services/epiInvestigation';
import { actionCreator, actionTryCatchCreator, filterFunc, sortFunc } from 'utils';

export const defaultFilterValue = {
  sortValue: {
    id: 'disease',
    label: 'Disease',
    desc: false,
  },
  filterValue: null,
  datePickerValue: null,
  searchText: '',
  searchType: 'clusterId',
};

export const EPI_INSPECTOR_MY_WORKSPACE_FILTER = 'EPI_INSPECTOR_MY_WORKSPACE_FILTER';
export const myWorkspaceFilterAction = (data = defaultFilterValue) => (dispatch, getState) => {
  const {
    myWorkspaceReducers: {
      epiInspector: {
        data: { list },
      },
    },
  } = getState();
  const filteredList = list.filter(item => filterFunc(item, data)).sort((a, b) => sortFunc(a, b, data.sortValue));

  dispatch({
    type: EPI_INSPECTOR_MY_WORKSPACE_FILTER,
    payload: filteredList,
  });
};

export const EPI_INSPECTOR_MY_WORKSPACE = actionCreator('EPI_INSPECTOR_MY_WORKSPACE');
export const myWorkspaceSearchAction = () => async dispatch => {
  const onPending = () => {
    dispatch({
      type: EPI_INSPECTOR_MY_WORKSPACE.PENDING,
    });
  };
  const onSuccess = data => {
    dispatch({
      type: EPI_INSPECTOR_MY_WORKSPACE.SUCCESS,
      payload: data.caseManagementVOs,
    });
    dispatch(myWorkspaceFilterAction());
  };
  const onError = error => {
    dispatch({
      type: EPI_INSPECTOR_MY_WORKSPACE.ERROR,
      payload: error,
    });
  };
  await actionTryCatchCreator(caseListService(), onPending, onSuccess, onError);
};
