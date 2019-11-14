import { combineReducers } from 'redux';
import latestInspectionListing from './latestInspection/reducer';
import groundSurveillanceListing from './groundSurveillance/reducer';
import groundSurveillanceDetail from './groundSurveillanceDetail/reducer';
import queryInspectionFormStatus from './queryInspectionFormStatus/reducer';
import queryInspectionFormDetail from './queryInspectionFormDetail/reducer';
import queryForm3Status from './queryForm3Status/reducer';
import depositSendSamples from './deposit-send-samples/reducer';
import officerSof from './officerSof/reducer';
import trackStatus from './trackSampleStatus/reducer';
import listOfSamplesIDed from './listOfSamplesIDed/reducer';
import queryRodentInspection from './queryRodentInspection/reducer';
import queryRodentInspectionDetail from './queryRodentInspectionDetail/reducer';
import queryFogging from './queryFogging/reducer';
import queryAuditTask from './queryAuditTask/reducer';
import queryLateSubmission from './queryLateSubmission/reducer';
import blockSummary from './blockSummary/reducer';
import blockChart from './blockChart/reducer';
import blockSummaryLandedDetail from './blockSummary/blockSummaryLandedDetail/reducer';
import blockSummaryDetail from './blockSummary/blockSummaryDetail/reducer';
import blockBreedingSummary from './blockSummary/breedingSummary/reducer';

export default combineReducers({
  latestInspectionListing,
  groundSurveillanceListing,
  groundSurveillanceDetail,
  queryInspectionFormStatus,
  queryInspectionFormDetail,
  queryForm3Status,
  depositSendSamples,
  officerSof,
  trackStatus,
  listOfSamplesIDed,
  queryRodentInspection,
  queryRodentInspectionDetail,
  queryFogging,
  queryAuditTask,
  queryLateSubmission,
  blockSummary,
  blockChart,
  blockSummaryLandedDetail,
  blockBreedingSummary,
  blockSummaryDetail,
});
