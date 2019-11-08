import { getLateSubmissionList } from 'services/vectorInspection';
import { actionCreator, sortFunc, filterFunc, actionTryCatchCreator } from 'utils';

export const defaultFilterValue = {
  searchText: '',
  searchType: 'reportFileName',
  datePickerValue: null,
  filterValue: null,
  sortValue: {
    id: 'regionOfficeCode',
    label: 'RO',
    desc: false,
  },
};

export const FILTER_LATE_SUBMISSION = 'FILTER_LATE_SUBMISSION';
export const filterLateSubmissionAction = filterData => (dispatch, getState) => {
  const {
    vectorInspectionReducers: {
      queryFogging: {
        data: { list },
      },
    },
  } = getState();
  const { sortValue } = filterData;
  const filteredList = list.filter(item => filterFunc(item, filterData)).sort((a, b) => sortFunc(a, b, sortValue));

  dispatch({
    type: FILTER_LATE_SUBMISSION,
    payload: filteredList,
  });
};

export const GET_LATE_SUBMISSION_LIST = actionCreator('GET_LATE_SUBMISSION_LIST');
export const getLateSubmissionListAction = () => async dispatch => {
  const onPending = () => {
    dispatch({
      type: GET_LATE_SUBMISSION_LIST.PENDING,
    });
  };
  const onSuccess = data => {
    dispatch({
      type: GET_LATE_SUBMISSION_LIST.SUCCESS,
      payload: data.sampleIdList,
    });
    dispatch(filterLateSubmissionAction(defaultFilterValue));
  };
  const onError = error => {
    dispatch({
      type: GET_LATE_SUBMISSION_LIST.ERROR,
      payload: error,
    });
  };
  await actionTryCatchCreator(getLateSubmissionList(), onPending, onSuccess, onError);
};
