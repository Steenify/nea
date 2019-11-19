import { combineReducers } from 'redux';
import querySampleStatus from './querySampleStatus/reducer';
import queryInspectionFormStatus from './queryInspectionFormStatus/reducer';
import formDetail from './formDetail/reducer';
import receiveSample from './receiveSample/reducer';
import trackSampleStatus from './trackSampleStatus/reducer';

export default combineReducers({
  receiveSample,
  querySampleStatus,
  queryInspectionFormStatus,
  formDetail,
  trackSampleStatus,
});
