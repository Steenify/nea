import { getBlockSummaryList } from 'services/vectorInspection';
import { actionCreator, sortFunc, filterFunc, actionTryCatchCreator } from 'utils';

export const GET_BLOCK_SUMMARY_LANDED_DETAIL = actionCreator('GET_BLOCK_SUMMARY_LANDED_DETAIL');
export const getBlockSummaryDetailAction = () => async dispatch => {
  const onPending = () => {
    dispatch({
      type: GET_BLOCK_SUMMARY_LANDED_DETAIL.PENDING,
    });
  };
  const onSuccess = data => {
    dispatch({
      type: GET_BLOCK_SUMMARY_LANDED_DETAIL.SUCCESS,
      payload: data.sampleIdList,
    });
  };
  const onError = error => {
    dispatch({
      type: GET_BLOCK_SUMMARY_LANDED_DETAIL.ERROR,
      payload: error,
    });
  };
  await actionTryCatchCreator(getBlockSummaryList(), onPending, onSuccess, onError);
};
