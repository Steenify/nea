import { combineReducers } from 'redux';
import epiInspector from './epi-inspector/reducer';
import epiCOB1 from './epi-cob1/reducer';

export default combineReducers({ epiInspector, epiCOB1 });
