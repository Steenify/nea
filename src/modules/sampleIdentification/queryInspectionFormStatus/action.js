/* eslint-disable no-console */
/* eslint-disable operator-linebreak */
import { getQueryInspectionFormStatuses } from 'services/vectorInspection';
import { actionCreator, sortFunc, filterFunc, actionTryCatchCreator } from 'utils';

export const defaultFilterValue = {
  sortValue: {
    id: 'breedingDetectionDateTime',
    label: 'Date and Time Collected',
    desc: false,
  },
  filterValue: null,
  datePickerValue: null,
  searchText: '',
  searchType: 'inspectionId',
};

export const FORM_QUERY_STATUS_FILTER = 'FORM_QUERY_STATUS_FILTER';
export const formQueryStatusFilter = filterData => (dispatch, getState) => {
  const { sortValue } = filterData;
  const {
    sampleIdentificationReducers: {
      queryInspectionFormStatus: {
        data: { taskList },
      },
    },
  } = getState();

  const filteredList = taskList.filter(item => filterFunc(item, filterData)).sort((a, b) => sortFunc(a, b, sortValue));

  dispatch({
    type: FORM_QUERY_STATUS_FILTER,
    payload: filteredList,
  });
};

export const FORM_QUERY_STATUS_SEARCH = actionCreator('FORM_QUERY_STATUS_SEARCH');
export const formQueryStatusSearch = () => async dispatch => {
  const onPending = () => {
    dispatch({
      type: FORM_QUERY_STATUS_SEARCH.PENDING,
    });
  };
  const onSuccess = data => {
    dispatch({
      type: FORM_QUERY_STATUS_SEARCH.SUCCESS,
      payload: data.inspections,
    });
    dispatch(formQueryStatusFilter(defaultFilterValue));
  };
  const onError = error => {
    dispatch({
      type: FORM_QUERY_STATUS_SEARCH.ERROR,
      payload: error,
    });
  };
  await actionTryCatchCreator(getQueryInspectionFormStatuses(), onPending, onSuccess, onError);
};
