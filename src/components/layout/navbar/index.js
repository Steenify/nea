/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable no-script-url */
import React from 'react';
import { connect } from 'react-redux';
import { withRouter, Link } from 'react-router-dom';

import './style.scss';

const NavBar = props => {
  const { className, showMenu, active, userRole } = props;
  console.log('TCL: userRole', userRole);
  return (
    <nav className={`nav__main ${className || ''}`}>
      <div className={`overlay ${showMenu ? '' : 'hidden'}`} />
      <div className={`menuWrapper ${showMenu ? '' : 'hidden'}`}>
        <div className="container">
          <div className="iMenu">
            <div className="iNavTitle">Vector Control System 2</div>
            <ul>
              <li className="dashboard">
                <a href="#">Dashboard</a>
              </li>
              <li
                className={`cPool ${active === 'task' ? 'active' : ''} ${
                  userRole === 'EHI_Admin' ? 'hidden' : ''
                }`}
              >
                <Link to="/sample-identification/claim-task"> Claim Task</Link>
              </li>
              <li
                className={`workspace ${active === 'workspace' ? 'active' : ''}
                ${userRole === 'EHI_Admin' ? 'hidden' : ''}`}
              >
                <Link to="/sample-identification/my-workspace">
                  My Workspace
                </Link>
              </li>
              <li
                className={`qrySample ${
                  active === 'sampleManagement' ? 'active' : ''
                }`}
              >
                Sample Management
                <ul className="subNav">
                  <li
                    className={`${active === 'receive-sample' ? 'active' : ''}`}
                  >
                    <Link to="/sample-identification/receive-sample">
                      Receive Sample
                    </Link>
                  </li>
                  <li
                    className={`${
                      active === 'query-sample-status' ? 'active' : ''
                    } ${userRole === 'EHI_Admin' ? 'hidden' : ''}`}
                  >
                    <Link to="/sample-identification/query-sample-status">
                      Query Sample Status
                    </Link>
                  </li>
                  <li
                    className={`${
                      active === 'query-form-status' ? 'active' : ''
                    } ${userRole === 'EHI_Admin' ? 'hidden' : ''}`}
                  >
                    <Link to="/sample-identification/query-inspection-form-status">
                      Query Inspection Form Status
                    </Link>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div
        className="leftNavCont bg-blue cbp-spmenu cbp-spmenu-vertical cbp-spmenu-left"
        id="cbp-spmenu-s1"
      >
        <div>
          <div className="leftNavTitle">Vector Control System 2</div>
          <ul className="leftNav">
            <li className="dashboard">
              <a href="#">Dashboard</a>
            </li>
            <li
              className={`cPool ${active === 'task' ? 'active' : ''} ${
                userRole === 'EHI_Admin' ? 'hidden' : ''
              }`}
            >
              <Link to="/sample-identification/claim-task">Claim Task</Link>
            </li>
            <li
              className={`workspace ${active === 'workspace' ? 'active' : ''}
              ${userRole === 'EHI_Admin' ? 'hidden' : ''}`}
            >
              <Link to="/sample-identification/my-workspace">My Workspace</Link>
            </li>
            <li
              className={`subNav qrySample ${
                active === 'sampleManagement' ? 'active' : ''
              }`}
            >
              Sample Management
              <ul className="subNav">
                <li
                  className={`${active === 'receive-sample' ? 'active' : ''}`}
                >
                  <Link to="/sample-identification/receive-sample">
                    Receive Sample
                  </Link>
                </li>
                <li
                  className={`${
                    active === 'query-sample-status' ? 'active' : ''
                  } ${userRole === 'EHI_Admin' ? 'hidden' : ''}`}
                >
                  <Link to="/sample-identification/query-sample-status">
                    Query Sample Status
                  </Link>
                </li>
                <li
                  className={`${
                    active === 'query-form-status' ? 'active' : ''
                  } ${userRole === 'EHI_Admin' ? 'hidden' : ''}`}
                >
                  <Link to="/sample-identification/query-inspection-form-status">
                    Query Inspection Form Status
                  </Link>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

NavBar.defaultProps = {
  active: '',
  userRole: 'Admin',
};

const mapStateToProps = ({ global }, ownProps) => ({
  ...ownProps,
  showMenu: global.ui.showMenu,
  userRole: global.ui.userRole,
});

const mapDispatchToProps = {};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withRouter(NavBar));
