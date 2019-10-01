/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable no-nested-ternary */
/* eslint-disable react/jsx-fragments */

import React, { Fragment, Component } from 'react';
import { connect } from 'react-redux';
import Moment from 'moment';
import { debounce } from 'lodash';
import { Link, withRouter } from 'react-router-dom';
import { TabContent, TabPane, Nav, NavItem, NavLink } from 'reactstrap';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import BreadCrumb from 'components/ui/breadcrumb';
import Footer from 'components/ui/footer';
import InPageLoading from 'components/common/inPageLoading';

import { ReactComponent as Back } from 'assets/svg/back.svg';
import InfoTab from './info';
import AnalysisTab from './analysis';
import CertificationTab from './certification';
import { getFormDetailWithFormId } from './action';
import './style.scss';

class FormDetail extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeTab: '1',
      isDetailLoaded: false,
    };
  }

  componentDidMount() {
    const { getFormDetailWithFormIdAction } = this.props;
    getFormDetailWithFormIdAction();
    this.setState({
      isDetailLoaded: true,
    });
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
    const {
      ui: { isLoading },
      data: { formDetail },
    } = this.props;
    return (
      <TabPane className="task_detail__page">
        <Header />
        <TabPane className="main-content  workspace__main">
          <NavBar active="sampleManagement" />
          {!isLoading && isDetailLoaded ? (
            <TabPane className="contentWrapper">
              <BreadCrumb page="Detail" parent="Sample Management" />
              <div className="task_detail__header row align-items-center">
                <div className="col-6">
                  <div className="main-title task_detail__title">
                    <button
                      type="button"
                      className="btn btn-link task_detail__back"
                    >
                      <span className="sr-only">back</span>
                      <Back width="30px" height="30px" />
                    </button>
                    <h1>
                      Inspection ID: {formDetail && formDetail.inspectionId}
                    </h1>
                  </div>
                </div>
                <div className="col-6 ">
                  <div className="task_detail__controls text-right">
                    <button type="button" className="btn btn-sec">
                      Claim
                    </button>
                    <button type="button" className="btn btn-sec">
                      Void
                    </button>
                  </div>
                </div>
              </div>
              <TabPane className="task_detail__body">
                <Nav className="task_detail__tabs" tabs>
                  <NavItem className="task_detail__tab">
                    <NavLink
                      className={`${activeTab === '1' ? 'active' : ''}`}
                      onClick={() => this.toggle('1')}
                    >
                      Info
                    </NavLink>
                  </NavItem>
                  <NavItem className="task_detail__tab">
                    <NavLink
                      className={`${activeTab === '2' ? 'active' : ''}`}
                      onClick={() => this.toggle('2')}
                    >
                      Analysis
                    </NavLink>
                  </NavItem>
                  <NavItem className="task_detail__tab">
                    <NavLink
                      className={`${activeTab === '3' ? 'active' : ''}`}
                      onClick={() => this.toggle('3')}
                    >
                      Certification
                    </NavLink>
                  </NavItem>
                </Nav>
                <TabContent
                  className="task_detail__content"
                  activeTab={activeTab}
                >
                  <TabPane className="task_detail__panel" tabId="1">
                    <InfoTab detail={formDetail} />
                  </TabPane>
                  <TabPane className="task_detail__panel" tabId="2">
                    <AnalysisTab detail={formDetail} />
                  </TabPane>
                  <TabPane className="task_detail__panel" tabId="3">
                    <CertificationTab detail={formDetail} />
                  </TabPane>
                </TabContent>
              </TabPane>
              <Footer />
            </TabPane>
          ) : (
            <InPageLoading />
          )}
        </TabPane>
      </TabPane>
    );
  }
}

const mapStateToProps = (
  { global, sampleIdentificationReducers: { formDetail } },
  ownProps,
) => ({
  ...ownProps,
  ...formDetail,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  getFormDetailWithFormIdAction: getFormDetailWithFormId,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withRouter(FormDetail));
