import { combineReducers } from 'redux';
import depositSendSamples from './deposit-send-samples/reducer';
import officerWorkspace from './officerWorkspace/reducer';
import officerSof from './officerSof/reducer';
import trackStatus from './trackSampleStatus/reducer';

export default combineReducers({
  depositSendSamples,
  officerWorkspace,
  officerSof,
  trackStatus,
});
