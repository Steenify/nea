import { combineReducers } from 'redux';
import ehiAnalyst from './ehiAnalyst/reducer';
import roOfficer from './roOfficer/reducer';
import roTeamLeader from './roTeamLeader/reducer';
export default combineReducers({
  ehiAnalyst,
  roOfficer,
  roTeamLeader,
});
