import { getBlockChartData } from 'services/vectorInspection';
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

export const GET_BLOCK_CHART = actionCreator('GET_BLOCK_CHART');
export const getBlockChartAction = (data = {}) => async dispatch => {
  const onPending = () => {
    dispatch({
      type: GET_BLOCK_CHART.PENDING,
    });
  };
  const onSuccess = data => {
    dispatch({
      type: GET_BLOCK_CHART.SUCCESS,
      payload: data.blockChart,
    });
  };
  const onError = error => {
    dispatch({
      type: GET_BLOCK_CHART.ERROR,
      payload: error,
    });
  };
  await actionTryCatchCreator(getBlockChartData(data), onPending, onSuccess, onError);
};
