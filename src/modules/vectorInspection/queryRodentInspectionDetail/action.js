import { getRodentInspectionList } from 'services/vectorInspection';
import { actionCreator, actionTryCatchCreator } from 'utils';

export const GET_RODENT_INSPECTION_DETAIL = actionCreator('GET_RODENT_INSPECTION_DETAIL');
export const getRodentInspectionDetailAction = () => async dispatch => {
  const onPending = () => {
    dispatch({
      type: GET_RODENT_INSPECTION_DETAIL.PENDING,
    });
  };
  const onSuccess = data => {
    dispatch({
      type: GET_RODENT_INSPECTION_DETAIL.SUCCESS,
      payload: data.InspectionRodentQueryResponseVO.queryRodentList,
    });
  };
  const onError = error => {
    dispatch({
      type: GET_RODENT_INSPECTION_DETAIL.ERROR,
      payload: error,
    });
  };
  await actionTryCatchCreator(getRodentInspectionList(), onPending, onSuccess, onError);
};
