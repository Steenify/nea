import React, {Fragment,Component} from 'react';

import { Link, withRouter } from 'react-router-dom';
import { TabContent, TabPane, Nav, NavItem, NavLink } from 'reactstrap';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import Breadcrumb from 'components/ui/breadcrumb';
import Footer from 'components/ui/footer';

import StatementOfcer from './statementOfficer';
import AddInfo from './additionalInfo';

import './style.scss';


class OfficerSof extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeTab: '1',
      isDetailLoaded: false,
    };
  }

  toggle = tab => {
    const { activeTab } = this.state;
    if (activeTab !== tab) {
      this.setState({
        activeTab: tab,
      });
    }
  };

  render() {
    const { activeTab, isDetailLoaded } = this.state;
    return(
      <Fragment>
        <Header />
        <div className="main-content workspace__main">
          <NavBar active="task" />
          <div className="contentWrapper">
            <Breadcrumb />
            <div className="go-back">
              <a href="#" onClick={this.handleBack}>
                Back to Statement of Officer
              </a>
            </div>
            <div className="tabsContainer">
              <Nav tabs>
                <NavItem>
                  <NavLink
                    className={`${activeTab === '1' ? 'active' : ''}`}
                    onClick={() => this.toggle('1')}
                  >
                    Statement of Officer
                  </NavLink>
                </NavItem>
                <NavItem>
                  <NavLink
                    className={`${activeTab === '2' ? 'active' : ''}`}
                    onClick={() => this.toggle('2')}
                  >
                    Additional Info
                  </NavLink>
                </NavItem>
              </Nav>
              <TabContent activeTab={activeTab}>
                <TabPane tabId="1">
                  <StatementOfcer />
                </TabPane>
                <TabPane tabId="2">
                  <AddInfo />
                </TabPane>
              </TabContent>
            </div>
            <Footer />
          </div>

        </div>
      </Fragment>
    )
  }
}

export default OfficerSof
