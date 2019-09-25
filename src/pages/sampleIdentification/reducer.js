import { combineReducers } from 'redux';
import claimTask from './claimTask/reducer';
import myWorkspace from './myWorkspace/reducer';

export default combineReducers({
  claimTask,
  myWorkspace,
});
