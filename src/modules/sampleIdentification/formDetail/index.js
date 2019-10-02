/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable no-nested-ternary */
/* eslint-disable react/jsx-fragments */

import React, { Fragment, Component } from 'react';
import { connect } from 'react-redux';
import Moment from 'moment';
import { debounce } from 'lodash';
import { Link, withRouter } from 'react-router-dom';
import {
  TabContent,
  TabPane,
  Nav,
  NavItem,
  NavLink,
  UncontrolledCollapse,
  Button,
  CardBody,
  Card,
} from 'reactstrap';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import BreadCrumb from 'components/ui/breadcrumb';
import Footer from 'components/ui/footer';
import InPageLoading from 'components/common/inPageLoading';

import { ReactComponent as BackIcon } from 'assets/svg/back.svg';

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
      // <TabPane className="task_detail__body">
      //   <TabContent
      //     className="task_detail__content"
      //     activeTab={activeTab}
      //   >
      //     <TabPane className="task_detail__panel" tabId="1">
      //       <InfoTab detail={formDetail} />
      //     </TabPane>
      //     <TabPane className="task_detail__panel" tabId="2">
      //       <AnalysisTab detail={formDetail} />
      //     </TabPane>
      //     <TabPane className="task_detail__panel" tabId="3">
      //       <CertificationTab detail={formDetail} />
      //     </TabPane>
      //   </TabContent>
      // </TabPane>

      <Fragment>
        <Header />
        <div className="main-content workspace__main">
          <NavBar active="form-detail" />
          <div className="contentWrapper">
            <BreadCrumb page="Detail" parent="Sample Management" />
            {!isLoading && isDetailLoaded ? (
              <div className="paddingBottom50">
                <div className="go-back">
                  <a href="#">
                    Back to Inspection ID:{' '}
                    {formDetail && formDetail.inspectionId}
                  </a>
                </div>
                <div className="tabsContainer">
                  <Nav tabs>
                    <NavItem>
                      <NavLink
                        className={`${activeTab === '1' ? 'active' : ''}`}
                        onClick={() => this.toggle('1')}
                      >
                        Info
                      </NavLink>
                    </NavItem>
                    <NavItem>
                      <NavLink
                        className={`${activeTab === '2' ? 'active' : ''}`}
                        onClick={() => this.toggle('2')}
                      >
                        Analysis
                      </NavLink>
                    </NavItem>
                    <NavItem>
                      <NavLink
                        className={`${activeTab === '3' ? 'active' : ''}`}
                        onClick={() => this.toggle('3')}
                      >
                        Certification
                      </NavLink>
                    </NavItem>
                  </Nav>
                  <TabContent activeTab={activeTab}>
                    <TabPane tabId="1">
                      <InfoTab detail={formDetail} />
                    </TabPane>
                    <TabPane tabId="2">
                      <AnalysisTab detail={formDetail} />
                    </TabPane>
                    <TabPane tabId="3">
                      <CertificationTab detail={formDetail} />
                    </TabPane>
                  </TabContent>
                </div>
              </div>
            ) : (
              <InPageLoading />
            )}
            <Footer />
          </div>
        </div>
      </Fragment>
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
