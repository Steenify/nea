import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
// import PrivateRoute from 'components/common/PrivateRoute';
import Blocked from 'pages/blocked';
import NotFound from 'pages/404';
import FlashScreen from 'pages/flashscreen';
import Ui from 'pages/ui';
import TaskDetail from 'pages/taskdetail';
import MyWorkspace from 'pages/myworkspace';
import ClaimTask from 'pages/claim-task';
import DetailPage from 'pages/detail';
import NoticeOfEntry from 'modules/vectorInspection/notice-of-entry';
import BlockSummary from 'modules/vectorInspection/blockSummary';
import Login from 'pages/login';
import Dashboard from 'pages/dashboard';

// import DetailPage from 'pages/detail';

// Sample Identification
import QuerySampleStatus from 'modules/sampleIdentification/querySampleStatus';
import QueryInspectionFormStatus from 'modules/sampleIdentification/queryInspectionFormStatus';
import SampleDetail from 'modules/sampleIdentification/formDetail';
import ReceiveSample from 'modules/sampleIdentification/receiveSample';
import TrackSampleStatus from 'modules/sampleIdentification/trackSampleStatus';

// Vector Inspection
import GroundSurveillanceDetail from 'modules/vectorInspection/groundSurveillanceDetail';
import GroundSurveillanceListing from 'modules/vectorInspection/groundSurveillance';
import VectorQueryInspectionFormStatus from 'modules/vectorInspection/queryInspectionFormStatus';
import VectorQueryInspectionFormDetail from 'modules/vectorInspection/queryInspectionFormDetail';
import DepositSendSamples from 'modules/vectorInspection/deposit-send-samples';
import OfficerSof from 'modules/vectorInspection/officerSof';
import InsertCallLetter from 'modules/vectorInspection/insertCallLetter';
import LatestInspection from 'modules/vectorInspection/latestInspection';
import LatestInspection1 from 'modules/vectorInspection/latestInspection1';
import LatestInspection3 from 'modules/vectorInspection/latestInspection3';
import QueryForm3Status from 'modules/vectorInspection/queryForm3Status';
import QueryForm3Detail from 'modules/vectorInspection/queryForm3Detail';
import QueryRodentInspection from 'modules/vectorInspection/queryRodentInspection';
import QueryRodentInspectionDetail from 'modules/vectorInspection/queryRodentInspectionDetail';
import QueryFogging from 'modules/vectorInspection/queryFogging';
import QueryAuditTask from 'modules/vectorInspection/queryAuditTask';
import ListSamplesIDed from 'modules/vectorInspection/listOfSamplesIDed';
import CreateForm3 from 'modules/vectorInspection/listOfSamplesIDed/createForm3';
import BlockChart from 'modules/vectorInspection/blockChart';
import QueryLateSubmission from 'modules/vectorInspection/queryLateSubmission';
import BreedingSummary from 'modules/vectorInspection/blockSummary/breedingSummary';
import BlockSummaryDetail from 'modules/vectorInspection/blockSummary/blockSummaryDetail';
import BlockSummarySearch from 'modules/vectorInspection/blockSummary/blockSummarySearch';
import BlockSummaryLandedDetail from 'modules/vectorInspection/blockSummary/blockSummaryLandedDetail';
import BlockSummaryLandedList from 'modules/vectorInspection/blockSummary/blockSummaryLandedList';
import ViewS36 from 'modules/vectorInspection/S36';
import InsertS35 from 'modules/vectorInspection/insertS35';
import LetterOfIntent from 'modules/vectorInspection/letterOfIntent';
import PrintCallLetter from 'modules/vectorInspection/printCallLetter';

// Fogging Audit
import AdHocFoggingAudit from 'modules/fogging-audit/ad-hoc-fogging-audit';
import AdHocFoggingAuditDetail from 'modules/fogging-audit/ad-hoc-detail';
import AdHocFoggingAuditUpcomingDetail from 'modules/fogging-audit/ad-hoc-upcoming-fogging';

const App = () => (
  <Router>
    <div className="app__main">
      <Switch>
        <Route exact path="/blocked" component={Blocked} />
        <Route exact path="/" component={FlashScreen} />
        <Route exact path="/ui" component={Ui} />
        <Route exact path="/task/:id" component={TaskDetail} />
        <Route exact path="/my-workspace" component={MyWorkspace} />
        <Route exact path="/claim-task" component={ClaimTask} />
        <Route exact path="/detail" component={DetailPage} />
        <Route exact path="/vector-inspection/notice-of-entry" component={NoticeOfEntry} />
        <Route exact path="/login" component={Login} />
        <Route exact path="/dashboard" component={Dashboard} />

        {/* Sample Identification */}
        <Route exact path="/sample-identification/query-sample-status" component={QuerySampleStatus} />
        <Route exact path="/sample-identification/query-inspection-form-status" component={QueryInspectionFormStatus} />
        <Route exact path="/sample-identification/detail" component={SampleDetail} />
        <Route exact path="/sample-identification/receive-sample" component={ReceiveSample} />

        {/* Vector Inspection */}

        <Route exact path="/vector-inspection/ground-surveillance-for-rcc" component={GroundSurveillanceListing} />
        <Route
          exact
          path="/vector-inspection/ground-surveillance-for-rcc/detail"
          component={GroundSurveillanceDetail}
        />
        <Route
          exact
          path="/vector-inspection/query-inspection-form-status"
          component={VectorQueryInspectionFormStatus}
        />
        <Route
          exact
          path="/vector-inspection/query-inspection-form-status/detail"
          component={VectorQueryInspectionFormDetail}
        />
        <Route exact path="/vector-inspection/deposit-send-samples" component={DepositSendSamples} />
        <Route exact path="/vector-inspection/officer-sof" component={OfficerSof} />
        <Route exact path="/vector-inspection/insert-call-letter" component={InsertCallLetter} />
        <Route exact path="/vector-inspection/print-call-letter" component={PrintCallLetter} />
        <Route exact path="/vector-inspection/latest-inspection" component={LatestInspection} />
        <Route exact path="/vector-inspection/latest-inspection1" component={LatestInspection1} />
        <Route exact path="/vector-inspection/latest-inspection3" component={LatestInspection3} />
        <Route exact path="/vector-inspection/query-form-3-status" component={QueryForm3Status} />
        <Route exact path="/vector-inspection/query-form-3-detail" component={QueryForm3Detail} />
        <Route exact path="/vector-inspection/query-rodent-inspection" component={QueryRodentInspection} />
        <Route exact path="/vector-inspection/query-rodent-inspection/detail" component={QueryRodentInspectionDetail} />
        <Route exact path="/vector-inspection/block-summary" component={BlockSummary} />
        <Route exact path="/vector-inspection/block-summary/search" component={BlockSummarySearch} />
        <Route exact path="/vector-inspection/latest-inspection/search" component={BlockSummarySearch} />
        <Route exact path="/vector-inspection/block-summary/block-chart" component={BlockChart} />
        <Route exact path="/vector-inspection/latest-inspection/block-chart" component={BlockChart} />
        <Route exact path="/vector-inspection/track-sample-status" component={TrackSampleStatus} />
        <Route exact path="/vector-inspection/list-of-samples-id-ed" component={ListSamplesIDed} />
        <Route exact path="/vector-inspection/list-of-samples-id-ed/create-form3" component={CreateForm3} />
        <Route exact path="/vector-inspection/block-summary/breeding-summary" component={BreedingSummary} />
        <Route exact path="/vector-inspection/block-summary/detail" component={BlockSummaryDetail} />
        <Route exact path="/vector-inspection/block-summary/landed-detail" component={BlockSummaryLandedDetail} />
        <Route exact path="/vector-inspection/view-s36" component={ViewS36} />
        <Route exact path="/vector-inspection/insert-s35" component={InsertS35} />
        <Route exact path="/vector-inspection/letter-of-intent" component={LetterOfIntent} />
        {/* <Route exact path="/vector-inspection/block-summary-landed-list" component={BlockSummaryLandedList} /> */}
        <Route exact path="/vector-inspection/latest-inspection/detail" component={BlockSummaryDetail} />

        {/* Rodent Audit */}
        <Route exact path="/rodent-audit/query-audit-task" component={QueryAuditTask} />
        <Route exact path="/rodent-audit/query-late-submission" component={QueryLateSubmission} />

        {/* Fogging Audit */}
        <Route exact path="/fogging-audit/ad-hoc" component={AdHocFoggingAudit} />
        <Route exact path="/fogging-audit/ad-hoc/detail" component={AdHocFoggingAuditDetail} />
        <Route exact path="/fogging-audit/ad-hoc/upcoming-fogging" component={AdHocFoggingAuditUpcomingDetail} />
        <Route exact path="/fogging-audit/query-fogging" component={QueryFogging} />

        {/* Others */}
        <Route component={NotFound} />
      </Switch>
    </div>
  </Router>
);

export default App;
