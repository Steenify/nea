import { combineReducers } from 'redux';
import ehiAnalyst from './ehiAnalyst/reducer';
import roOfficer from './roOfficer/reducer';
import roTeamLeader from './roTeamLeader/reducer';
import rcuTeamLeader from './rcuTeamLeader/reducer';
import epiInspector from './epi-inspector/reducer';
import epiCOB1 from './epi-cob1/reducer';
export default combineReducers({
  ehiAnalyst,
  roOfficer,
  roTeamLeader,
  rcuTeamLeader,
  epiInspector,
  epiCOB1,
});
