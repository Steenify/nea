import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
// import PrivateRoute from 'components/common/PrivateRoute';
import Blocked from 'pages/blocked';
import NotFound from 'pages/404';
import FlashScreen from 'pages/flashscreen';
// import Home from 'pages/home';
import Login from 'pages/login';
import Identity from 'pages/identity';

const App = () => (
  <Router>
    <div className="app__main">
      <Switch>
        <Route exact path="/blocked" component={Blocked} />
        <Route exact path="/" component={FlashScreen} />
        <Route exact path="/login" component={Login} />
        <Route exact path="/identity-samples" component={Identity} />
        <Route component={NotFound} />
      </Switch>
    </div>
  </Router>
);


export default App;
