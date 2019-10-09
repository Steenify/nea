/* eslint-disable no-console */
/* eslint-disable operator-linebreak */
import { getFormWithFormId, getSampleInfo } from 'services/sampleIdentification';
import { actionCreator } from 'utils';
import { dataSuccess } from 'constants/api-fake-data/fake-form-detail';
import { toast } from 'react-toastify';

export const GET_SAMPLE_INFO = actionCreator('GET_SAMPLE_INFO');
export const getSampleInfoWithBarcodeId = params => async dispatch => {
  try {
    dispatch({
      type: GET_SAMPLE_INFO.PENDING,
    });

    const { status, data } = await getSampleInfo(params);
    // const data = dataSuccess;
    // const status = 200;

    if (status === 200) {
      if (data.status === 'Pass') {
        dispatch({
          type: GET_SAMPLE_INFO.SUCCESS,
          payload: data,
        });
      } else {
        throw data.errorMessageList.join(', ');
      }
    } else {
      throw String(`HTTP Status ${status}`);
    }
  } catch (error) {
    toast.error(error);
    dispatch({
      type: GET_SAMPLE_INFO.ERROR,
      payload: error,
    });
    throw error;
  }
};

export const GET_FORM_WITH_FORM_ID = actionCreator('GET_FORM_WITH_FORM_ID');
export const getFormDetailWithFormId = params => async dispatch => {
  try {
    dispatch({
      type: GET_FORM_WITH_FORM_ID.PENDING,
    });

    // const {
    //   status,
    //   data
    // } = await getFormWithFormId(params);
    const data = dataSuccess;
    const status = 200;

    if (status === 200) {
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
        payload: `Status: ${status}`,
      });
    }
  } catch (error) {
    dispatch({
      type: GET_FORM_WITH_FORM_ID.ERROR,
      payload: error,
    });
  }
};
