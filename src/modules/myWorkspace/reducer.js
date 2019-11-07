import { combineReducers } from 'redux';
import ehiAnalyst from './ehiAnalyst/reducer';
import roOfficer from './roOfficer/reducer';

export default combineReducers({
  ehiAnalyst,
  roOfficer,
});
