import { getBlockSummaryList } from 'services/vectorInspection';
import { actionCreator, sortFunc, filterFunc, actionTryCatchCreator } from 'utils';

export const GET_BREEDING_SUMMARY = actionCreator('GET_BREEDING_SUMMARY');
export const getBlockSummaryListAction = () => async dispatch => {
  const onPending = () => {
    dispatch({
      type: GET_BREEDING_SUMMARY.PENDING,
    });
  };
  const onSuccess = data => {
    dispatch({
      type: GET_BREEDING_SUMMARY.SUCCESS,
      payload: data.sampleIdList,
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
      type: GET_BREEDING_SUMMARY.ERROR,
      payload: error,
    });
  };
  await actionTryCatchCreator(getBlockSummaryList(), onPending, onSuccess, onError);
};
