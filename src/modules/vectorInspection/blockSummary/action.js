import { getBlockSummaryList } from 'services/vectorInspection';
import { actionCreator, sortFunc, filterFunc, actionTryCatchCreator } from 'utils';

// export const FILTER_BLOCK_SUMMARY = 'FILTER_BLOCK_SUMMARY';
// export const filterBlockSummaryAction = filterData => (dispatch, getState) => {
//   const {
//     vectorInspectionReducers: {
//       blockSummary: {
//         data: { list },
//       },
//     },
//   } = getState();
//   const { sortValue } = filterData;
//   const filteredList = list.filter(item => filterFunc(item, filterData)).sort((a, b) => sortFunc(a, b, sortValue));

//   dispatch({
//     type: FILTER_BLOCK_SUMMARY,
//     payload: filteredList,
//   });
// };

export const SORT_BLOCK_SUMMARY = 'SORT_BLOCK_SUMMARY';
export const sortBlockSummaryAction = sortValue => (dispatch, getState) => {
  const {
    vectorInspectionReducers: {
      blockSummary: {
        data: { list },
      },
    },
  } = getState();
  const sortedList = list.sort((a, b) => sortFunc(a, b, sortValue));

  dispatch({
    type: SORT_BLOCK_SUMMARY,
    payload: sortedList,
  });
};

export const GET_BLOCK_SUMMARY = actionCreator('GET_BLOCK_SUMMARY');
export const getBlockSummaryListAction = (
  data = {
    searchType: 'string',
    searchKeyword: '',
    inspectionDateFrom: 'string',
    inspectionDateTo: 'string',
    propertyType: 'BLOCK || LANDED',
    regionOffice: 'string',
    divisions: ['string'],
    inspectors: ['string'],
  },
  sortValue = {},
) => async dispatch => {
  const onPending = () => {
    dispatch({
      type: GET_BLOCK_SUMMARY.PENDING,
    });
  };
  const onSuccess = data => {
    dispatch({
      type: GET_BLOCK_SUMMARY.SUCCESS,
      payload: data.inspections || [],
    });
    dispatch(sortBlockSummaryAction(sortValue));
  };
  const onError = error => {
    dispatch({
      type: GET_BLOCK_SUMMARY.ERROR,
      payload: error,
    });
  };
  await actionTryCatchCreator(getBlockSummaryList(data), onPending, onSuccess, onError);
};
