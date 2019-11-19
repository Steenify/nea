import { certifyFindings, submitFindingService } from 'services/sampleIdentification';
import { actionCreator, actionTryCatchCreator } from 'utils';

export const INSPECTION_FORM_CERTIFY_FINDINGS = actionCreator('INSPECTION_FORM_CERTIFY_FINDINGS');
export const certifyFindingWithEmails = params => async dispatch => {
  const onPending = () => {
    dispatch({
      type: INSPECTION_FORM_CERTIFY_FINDINGS.PENDING,
    });
  };
  const onSuccess = data => {
    dispatch({
      type: INSPECTION_FORM_CERTIFY_FINDINGS.SUCCESS,
      payload: data,
    });
  };
  const onError = error => {
    dispatch({
      type: INSPECTION_FORM_CERTIFY_FINDINGS.ERROR,
      payload: error,
    });
  };
  await actionTryCatchCreator(certifyFindings(params), onPending, onSuccess, onError);
};

export const INSPECTION_FORM_SUBMIT_FINDINGS = actionCreator('INSPECTION_FORM_SUBMIT_FINDINGS');
export const submitFindingAction = params => async dispatch => {
  const onPending = () => {
    dispatch({
      type: INSPECTION_FORM_SUBMIT_FINDINGS.PENDING,
    });
  };
  const onSuccess = () => {
    dispatch({
      type: INSPECTION_FORM_SUBMIT_FINDINGS.SUCCESS,
      payload: params,
    });
  };
  const onError = error => {
    dispatch({
      type: INSPECTION_FORM_SUBMIT_FINDINGS.ERROR,
      payload: error,
    });
  };
  await actionTryCatchCreator(submitFindingService(params), onPending, onSuccess, onError);
};

export const INSPECTION_FORM_ADD_FINDINGS = 'INSPECTION_FORM_ADD_FINDINGS';
export const addFindingAction = sampleId => dispatch => {
  dispatch({
    type: INSPECTION_FORM_ADD_FINDINGS,
    payload: sampleId,
  });
};

export const INSPECTION_FORM_REMOVE_FINDINGS = 'INSPECTION_FORM_REMOVE_FINDINGS';
export const removeFindingAction = data => dispatch => {
  dispatch({
    type: INSPECTION_FORM_REMOVE_FINDINGS,
    payload: data,
  });
};

export const INSPECTION_FORM_TOGGLE_FINDINGS = 'INSPECTION_FORM_TOGGLE_FINDINGS';
export const toggleFindingAction = findingIds => dispatch => {
  dispatch({
    type: INSPECTION_FORM_TOGGLE_FINDINGS,
    payload: findingIds,
  });
};

export const INSPECTION_FORM_RESET_REDUCER = 'INSPECTION_FORM_RESET_REDUCER';
export const resetFormDetailReducer = () => dispatch => {
  dispatch({
    type: INSPECTION_FORM_RESET_REDUCER,
  });
};
