import { combineReducers } from 'redux';
import groundSurveillanceListing from './groundSurveillance/reducer';
import depositSendSamples from './deposit-send-samples/reducer';
import officerWorkspace from './officerWorkspace/reducer';
import officerSof from './officerSof/reducer';
import trackStatus from './trackSampleStatus/reducer';
import queryRodentInspection from './queryRodentInspection/reducer';
import queryFogging from './queryFogging/reducer';
import queryAuditTask from './queryAuditTask/reducer';
import queryLateSubmission from './queryLateSubmission/reducer';

export default combineReducers({
  groundSurveillanceListing,
  depositSendSamples,
  officerWorkspace,
  officerSof,
  trackStatus,
  queryRodentInspection,
  queryFogging,
  queryAuditTask,
  queryLateSubmission,
});
