import { getBlockSummaryList } from 'services/vectorInspection';
import { actionCreator, sortFunc, filterFunc, actionTryCatchCreator } from 'utils';

export const FILTER_BLOCK_SUMMARY = 'FILTER_BLOCK_SUMMARY';
export const filterBlockSummaryAction = filterData => (dispatch, getState) => {
  const {
    vectorInspectionReducers: {
      blockSummary: {
        data: { list },
      },
    },
  } = getState();
  const { sortValue } = filterData;
  const filteredList = list.filter(item => filterFunc(item, filterData)).sort((a, b) => sortFunc(a, b, sortValue));

  dispatch({
    type: FILTER_BLOCK_SUMMARY,
    payload: filteredList,
  });
};

export const GET_BLOCK_SUMMARY = actionCreator('GET_BLOCK_SUMMARY');
export const getBlockSummaryListAction = () => async dispatch => {
  const onPending = () => {
    dispatch({
      type: GET_BLOCK_SUMMARY.PENDING,
    });
  };
  const onSuccess = data => {
    dispatch({
      type: GET_BLOCK_SUMMARY.SUCCESS,
      payload: data.samples,
    });
    dispatch(
      filterBlockSummaryAction({
        sortValue: {
          id: 'breedingDectionDate',
          label: 'Breeding Detection',
          desc: false,
        },
      }),
    );
  };
  const onError = error => {
    dispatch({
      type: GET_BLOCK_SUMMARY.ERROR,
      payload: error,
    });
  };
  await actionTryCatchCreator(getBlockSummaryList(), onPending, onSuccess, onError);
};

export const SELECT_BLOCK_SUMMARY = 'SELECT_BLOCK_SUMMARY';
export const selectBlockSummaryAction = (block = {}) => dispatch => {
  dispatch({
    type: SELECT_BLOCK_SUMMARY,
    payload: block,
  });
};
