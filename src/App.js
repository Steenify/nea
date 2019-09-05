import React, { Component } from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
// import PrivateRoute from 'components/common/PrivateRoute';
import Blocked from 'pages/blocked';
import NotFound from 'pages/404';
import Home from 'pages/home';
import FlashScreen from 'pages/flashscreen';

class App extends Component {
  render() {
    return (
      <Router>
        <div className="app__main">
          <Switch>
            <Route exact path="/blocked" component={Blocked} />
            <Route exact path="/" component={Home} />
            <Route component={NotFound} />
          </Switch>
        </div>
      </Router>
    );
  }
}
export default App;
