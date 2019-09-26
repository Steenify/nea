import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
// import PrivateRoute from 'components/common/PrivateRoute';
import Blocked from 'pages/blocked';
import NotFound from 'pages/404';
import FlashScreen from 'pages/flashscreen';
import Ui from 'pages/ui';
import TaskDetail from 'pages/taskdetail';
import MyWorkspace from 'pages/myworkspace';
import ClaimTask from 'pages/claimtask';

//Sample Identification
import SampleClaimTask from 'pages/sampleIdentification/claimTask';
import SampleMyWorkspace from 'pages/sampleIdentification/myWorkspace';
import QuerySampleStatus from 'pages/sampleIdentification/querySampleStatus';
import QueryInspectionFormStatus from 'pages/sampleIdentification/queryInspectionFormStatus';
import SampleDetail from 'pages/sampleIdentification/formDetail';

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

        {/* Sample Identification */}
        <Route
          exact
          path="/sample-identification/claim-task"
          component={SampleClaimTask}
        />
        <Route
          exact
          path="/sample-identification/my-workspace"
          component={SampleMyWorkspace}
        />
        <Route
          exact
          path="/sample-identification/query-sample-status"
          component={QuerySampleStatus}
        />
        <Route
          exact
          path="/sample-identification/query-inspection-form-status"
          component={QueryInspectionFormStatus}
        />
        <Route
          exact
          path="/sample-identification/detail/:id"
          component={SampleDetail}
        />

        {/* Others */}
        <Route component={NotFound} />
      </Switch>
    </div>
  </Router>
);

export default App;
