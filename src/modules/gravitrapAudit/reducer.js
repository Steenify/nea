import { combineReducers } from 'redux';
import claimTask from './claimtask/reducer';
import taskDetail from './taskdetail/reducer';

export default combineReducers({
  claimTask,
  taskDetail,
});
