import { getQueryForm3StatusService } from 'services/vectorInspection';
import { actionCreator, sortFunc, filterFunc, actionTryCatchCreator } from 'utils';

export const defaultFilterValue = {
  sortValue: {
    id: 'address',
    label: 'Address',
    desc: true,
  },
  searchText: '',
  searchType: 'address',
};

export const QUERY_FORM3_STATUS_FILTER = 'QUERY_FORM3_STATUS_FILTER';
export const queryForm3StatusFilterAction = filterData => (dispatch, getState) => {
  const {
    vectorInspectionReducers: {
      queryForm3Status: {
        data: { list },
      },
    },
  } = getState();
  const { sortValue } = filterData;
  const filteredList = list.filter(item => filterFunc(item, filterData)).sort((a, b) => sortFunc(a, b, sortValue));

  dispatch({
    type: QUERY_FORM3_STATUS_FILTER,
    payload: filteredList,
  });
};

export const GET_QUERY_FORM3_STATUS = actionCreator('GET_QUERY_FORM3_STATUS');
export const getQueryForm3StatusAction = () => async dispatch => {
  const onPending = () => {
    dispatch({
      type: GET_QUERY_FORM3_STATUS.PENDING,
    });
  };
  const onSuccess = data => {
    dispatch({
      type: GET_QUERY_FORM3_STATUS.SUCCESS,
      payload: data.InspectionSampleRodentResponseVO.listOfResponseVO,
    });
    dispatch(queryForm3StatusFilterAction(defaultFilterValue));
  };
  const onError = error => {
    dispatch({
      type: GET_QUERY_FORM3_STATUS.ERROR,
      payload: error,
    });
  };
  await actionTryCatchCreator(getQueryForm3StatusService(), onPending, onSuccess, onError);
};
