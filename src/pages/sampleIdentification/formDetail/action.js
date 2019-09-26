/* eslint-disable no-console */
/* eslint-disable operator-linebreak */
import { getFormWithFormId } from 'services/sampleIdentification';
import { actionCreator } from 'utils';
import { dataSuccess } from 'constants/fake-form-detail';

export const GET_FORM_WITH_FORM_ID = actionCreator('GET_FORM_WITH_FORM_ID');
export const getFormDetailWithFormId = params => async dispatch => {
  try {
    dispatch({
      type: GET_FORM_WITH_FORM_ID.PENDING,
    });

    const {
      status,
      //data
    } = await getFormWithFormId(params);
    const data = dataSuccess;

    if (status === 200 && data.status === 'Pass') {
      if (data.status === 'Pass') {
        dispatch({
          type: GET_FORM_WITH_FORM_ID.SUCCESS,
          payload: data,
        });
      } else {
        dispatch({
          type: GET_FORM_WITH_FORM_ID.ERROR,
          payload: data.errorMessage,
        });
      }
    } else {
      dispatch({
        type: GET_FORM_WITH_FORM_ID.ERROR,
      });
    }
  } catch (error) {
    dispatch({
      type: GET_FORM_WITH_FORM_ID.ERROR,
    });
  }
};
