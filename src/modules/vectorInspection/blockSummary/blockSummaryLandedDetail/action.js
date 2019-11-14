import { getBlockLandedDetailService } from 'services/vectorInspection';
import { actionCreator, sortFunc, filterFunc, actionTryCatchCreator } from 'utils';

export const GET_BLOCK_SUMMARY_LANDED_DETAIL = actionCreator('GET_BLOCK_SUMMARY_LANDED_DETAIL');
export const getBlockSummaryDetailAction = (
  data = { inspectionDateFrom: 'string', inspectionDateTo: 'string', postalCode: 'string', blockHouseNo: 'string' },
) => async dispatch => {
  const onPending = () => {
    dispatch({
      type: GET_BLOCK_SUMMARY_LANDED_DETAIL.PENDING,
    });
  };
  const onSuccess = data => {
    dispatch({
      type: GET_BLOCK_SUMMARY_LANDED_DETAIL.SUCCESS,
      payload: data,
    });
  };
  const onError = error => {
    dispatch({
      type: GET_BLOCK_SUMMARY_LANDED_DETAIL.ERROR,
      payload: error,
    });
  };
  await actionTryCatchCreator(getBlockLandedDetailService(data), onPending, onSuccess, onError);
};
