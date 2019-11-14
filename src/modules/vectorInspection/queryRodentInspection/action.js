import { getRodentInspectionList } from 'services/vectorInspection';
import { actionCreator, sortFunc, filterFunc, actionTryCatchCreator } from 'utils';

export const defaultFilterValue = {
  searchText: '',
  searchType: 'addressOfPremise',
  datePickerValue: null,
  filterValue: null,
  sortValue: {
    id: 'inspectionDate',
    label: 'Inspection Date',
    desc: false,
  },
};

export const FILTER_QUERY_RODENT_INSPECTION = 'FILTER_QUERY_RODENT_INSPECTION';
export const filterQueryRodentInspectionAction = filterData => (dispatch, getState) => {
  const {
    vectorInspectionReducers: {
      queryRodentInspection: {
        data: { list },
      },
    },
  } = getState();
  const { sortValue } = filterData;
  const filteredList = list.filter(item => filterFunc(item, filterData)).sort((a, b) => sortFunc(a, b, sortValue));

  dispatch({
    type: FILTER_QUERY_RODENT_INSPECTION,
    payload: filteredList,
  });
};

export const GET_QUERY_RODENT_INSPECTION = actionCreator('GET_QUERY_RODENT_INSPECTION');
export const getRodentInspectionListAction = () => async dispatch => {
  const onPending = () => {
    dispatch({
      type: GET_QUERY_RODENT_INSPECTION.PENDING,
    });
  };
  const onSuccess = data => {
    dispatch({
      type: GET_QUERY_RODENT_INSPECTION.SUCCESS,
      payload: data.InspectionRodentQueryResponseVO.queryRodentList,
    });
    dispatch(filterQueryRodentInspectionAction(defaultFilterValue));
  };
  const onError = error => {
    dispatch({
      type: GET_QUERY_RODENT_INSPECTION.ERROR,
      payload: error,
    });
  };
  await actionTryCatchCreator(getRodentInspectionList(), onPending, onSuccess, onError);
};
