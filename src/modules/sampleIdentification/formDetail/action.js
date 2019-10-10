/* eslint-disable no-console */
/* eslint-disable operator-linebreak */
import { getSampleInfo, certifyFindings } from 'services/sampleIdentification';
import { actionCreator } from 'utils';
import { dataSuccess } from 'constants/api-fake-data/fake-form-detail';
import { toast } from 'react-toastify';

export const GET_SAMPLE_INFO = actionCreator('GET_SAMPLE_INFO');
export const getSampleInfoWithBarcodeId = sampleId => async dispatch => {
  try {
    dispatch({
      type: GET_SAMPLE_INFO.PENDING,
    });

    const { status, data } = await getSampleInfo({ sampleId });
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

export const FORM_DETAIL_CERTIFY_FINDINGS = actionCreator('FORM_DETAIL_CERTIFY_FINDINGS');
export const certifyFindingWithEmails = emails => async dispatch => {
  try {
    dispatch({
      type: FORM_DETAIL_CERTIFY_FINDINGS.PENDING,
    });

    const { status, data } = await certifyFindings({ emailList: emails });

    if (status === 200) {
      if (data.status === 'Pass') {
        dispatch({
          type: FORM_DETAIL_CERTIFY_FINDINGS.SUCCESS,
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
      type: FORM_DETAIL_CERTIFY_FINDINGS.ERROR,
      payload: error,
    });
    throw error;
  }
};

export const FORM_DETAIL_RESET_REDUCER = 'FORM_DETAIL_RESET_REDUCER';
export const resetFormDetailReducer = () => dispatch => {
  dispatch({
    type: FORM_DETAIL_RESET_REDUCER,
  });
};
