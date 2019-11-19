import { combineReducers } from 'redux';

import adHocFoggingAudit from './ad-hoc-fogging-audit/reducer';
import adHocFoggingAuditDetail from './ad-hoc-detail/reducer';
import adHocFoggingAuditUpcomingDetail from './ad-hoc-upcoming-fogging/reducer';

export default combineReducers({ adHocFoggingAudit, adHocFoggingAuditDetail, adHocFoggingAuditUpcomingDetail });
