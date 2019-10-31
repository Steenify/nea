/* eslint-disable no-console */
/* eslint-disable operator-linebreak */
import { getSampleInfo, certifyFindings, submitFindingService } from 'services/sampleIdentification';
import { actionCreator } from 'utils';
import { toast } from 'react-toastify';

export const GET_SAMPLE_INFO = actionCreator('GET_SAMPLE_INFO');
export const getSampleInfoWithBarcodeId = params => async dispatch => {
  try {
    dispatch({
      type: GET_SAMPLE_INFO.PENDING,
    });

    const { status, data } = await getSampleInfo(params);

    if (status === 200) {
      if (data.status === 'Pass') {
        dispatch({
          type: GET_SAMPLE_INFO.SUCCESS,
          payload: data,
        });
        if (data.errorMessage.length > 0) {
          toast.error(data.errorMessage.join(', '));
        }
      } else {
        throw data.errorMessage.join(', ');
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
export const certifyFindingWithEmails = params => async dispatch => {
  try {
    dispatch({
      type: FORM_DETAIL_CERTIFY_FINDINGS.PENDING,
    });

    const { status, data } = await certifyFindings(params);

    if (status === 200) {
      if (data.status === 'Pass') {
        dispatch({
          type: FORM_DETAIL_CERTIFY_FINDINGS.SUCCESS,
          payload: data,
        });
      } else {
        throw data.errorMessage.join(', ');
      }
    } else {
      throw String(`HTTP Status ${status}`);
    }
  } catch (error) {
    if (typeof error === 'object') {
      toast.error(error.message);
    } else {
      toast.error(error);
    }
    dispatch({
      type: FORM_DETAIL_CERTIFY_FINDINGS.ERROR,
      payload: error,
    });
    throw error;
  }
};

export const FORM_DETAIL_SUBMIT_FINDINGS = actionCreator('FORM_DETAIL_SUBMIT_FINDINGS');
export const submitFindingAction = params => async dispatch => {
  try {
    dispatch({
      type: FORM_DETAIL_SUBMIT_FINDINGS.PENDING,
    });

    const { status, data } = await submitFindingService(params);

    if (status === 200) {
      if (data.status === 'Pass') {
        dispatch({
          type: FORM_DETAIL_SUBMIT_FINDINGS.SUCCESS,
          // payload: data,
          payload: params,
        });
      } else {
        throw data.errorMessage.join(', ');
      }
    } else {
      throw String(`HTTP Status ${status}`);
    }
  } catch (error) {
    toast.error(error);
    dispatch({
      type: FORM_DETAIL_SUBMIT_FINDINGS.ERROR,
      payload: error,
    });
    throw error;
  }
};

export const FORM_DETAIL_ADD_FINDINGS = 'FORM_DETAIL_ADD_FINDINGS';
export const addFindingAction = sampleId => dispatch => {
  dispatch({
    type: FORM_DETAIL_ADD_FINDINGS,
    payload: sampleId,
  });
};

export const FORM_DETAIL_REMOVE_FINDINGS = 'FORM_DETAIL_REMOVE_FINDINGS';
export const removeFindingAction = data => dispatch => {
  dispatch({
    type: FORM_DETAIL_REMOVE_FINDINGS,
    payload: data,
  });
};

export const FORM_DETAIL_TOGGLE_FINDINGS = 'FORM_DETAIL_TOGGLE_FINDINGS';
export const toggleFindingAction = findingIds => dispatch => {
  dispatch({
    type: FORM_DETAIL_TOGGLE_FINDINGS,
    payload: findingIds,
  });
};

export const FORM_DETAIL_RESET_REDUCER = 'FORM_DETAIL_RESET_REDUCER';
export const resetFormDetailReducer = () => dispatch => {
  dispatch({
    type: FORM_DETAIL_RESET_REDUCER,
  });
};
