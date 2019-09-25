import { combineReducers } from 'redux';
import claimTask from './claimTask/reducer';
import myWorkspace from './myWorkspace/reducer';
import querySampleStatus from './querySampleStatus/reducer';

export default combineReducers({
  claimTask,
  myWorkspace,
  querySampleStatus,
});
