import { combineReducers } from 'redux';
import depositSendSamples from './deposit-send-samples/reducer';
import officerWorkspace from './officerWorkspace/reducer';
import officerSof from './officerSof/reducer';
import queryRodentInspection from './queryRodentInspection/reducer';
import queryFogging from './queryFogging/reducer';
import queryAuditTask from './queryAuditTask/reducer';
import queryLateSubmission from './queryLateSubmission/reducer';
import blockSummary from './blockSummary/reducer';

export default combineReducers({
  depositSendSamples,
  officerWorkspace,
  officerSof,
  queryRodentInspection,
  queryFogging,
  queryAuditTask,
  queryLateSubmission,
  blockSummary,
});
