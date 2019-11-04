import { getPendingSOFListingService } from 'services/vectorInspection';
import { actionCreator, actionTryCatchCreator } from 'utils';

export const VECTOR_INSPECTION_GET_PENDING_SOF = actionCreator('VECTOR_INSPECTION_GET_PENDING_SOF');
export const getPendingSOFListingAction = () => async dispatch => {
  const onPending = () => {
    dispatch({
      type: VECTOR_INSPECTION_GET_PENDING_SOF.PENDING,
    });
  };
  const onSuccess = data => {
    dispatch({
      type: VECTOR_INSPECTION_GET_PENDING_SOF.SUCCESS,
      payload: data.inspections,
    });
  };
  const onError = error => {
    dispatch({
      type: VECTOR_INSPECTION_GET_PENDING_SOF.ERROR,
      payload: error,
    });
  };
  actionTryCatchCreator(getPendingSOFListingService(), onPending, onSuccess, onError);

  // try {
  //   dispatch({
  //     type: VECTOR_INSPECTION_GET_PENDING_SOF.PENDING,
  //   });

  //   const { status, data } = await getPendingSOFListingService();
  //   if (status === 200) {
  //     if (data.status === 'Pass') {
  //       dispatch({
  //         type: VECTOR_INSPECTION_GET_PENDING_SOF.SUCCESS,
  //         payload: data.inspections,
  //       });
  //       if (data.errorMessage.length > 0) {
  //         toast.error(data.errorMessage.join(', '));
  //       }
  //     } else {
  //       throw data.errorMessage.join(', ');
  //     }
  //   } else {
  //     throw String(`HTTP code ${status}`);
  //   }
  // } catch (error) {
  //   if (typeof error === 'object') {
  //     toast.error(error.message);
  //   } else {
  //     toast.error(error);
  //   }
  //   dispatch({
  //     type: VECTOR_INSPECTION_GET_PENDING_SOF.ERROR,
  //     payload: error,
  //   });
  //   throw error;
  // }
};
