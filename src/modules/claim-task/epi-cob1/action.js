import { caseListService, caseClaimService } from 'services/epiInvestigation';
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

export const EPI_COB1_CLAIM_TASK_FILTER = 'EPI_COB1_CLAIM_TASK_FILTER';
export const claimTaskFilterAction = (data = defaultFilterValue) => (dispatch, getState) => {
  const {
    claimTaskReducers: {
      epiCOB1: {
        data: { list },
      },
    },
  } = getState();
  const filteredList = list.filter(item => filterFunc(item, data)).sort((a, b) => sortFunc(a, b, data.sortValue));

  dispatch({
    type: EPI_COB1_CLAIM_TASK_FILTER,
    payload: filteredList,
  });
};

export const EPI_COB1_CLAIM_TASK = actionCreator('EPI_COB1_CLAIM_TASK');
export const claimTaskSearchAction = () => async dispatch => {
  const onPending = () => {
    dispatch({
      type: EPI_COB1_CLAIM_TASK.PENDING,
    });
  };
  const onSuccess = data => {
    dispatch({
      type: EPI_COB1_CLAIM_TASK.SUCCESS,
      payload: data.caseManagementVOs,
    });
    dispatch(claimTaskFilterAction());
  };
  const onError = error => {
    dispatch({
      type: EPI_COB1_CLAIM_TASK.ERROR,
      payload: error,
    });
  };
  await actionTryCatchCreator(caseListService(), onPending, onSuccess, onError);
};

export const EPI_COB1_CASE_CLAIM = actionCreator('EPI_COB1_CASE_CLAIM');
export const caseClaimAction = params => async dispatch => {
  const onPending = () => {
    dispatch({
      type: EPI_COB1_CASE_CLAIM.PENDING,
    });
  };
  const onSuccess = data => {
    dispatch({
      type: EPI_COB1_CASE_CLAIM.SUCCESS,
      payload: data,
    });
  };
  const onError = error => {
    dispatch({
      type: EPI_COB1_CASE_CLAIM.ERROR,
      payload: error,
    });
  };
  await actionTryCatchCreator(caseClaimService(params), onPending, onSuccess, onError);
};
