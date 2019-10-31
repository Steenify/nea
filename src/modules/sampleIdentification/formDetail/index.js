/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable no-nested-ternary */
/* eslint-disable react/jsx-fragments */

import React, { Fragment, Component } from 'react';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';
import { TabContent, TabPane, Nav, NavItem, NavLink } from 'reactstrap';
import queryString from 'query-string';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import BreadCrumb from 'components/ui/breadcrumb';
import Footer from 'components/ui/footer';
import InPageLoading from 'components/common/inPageLoading';

import InfoTab from './info';
import AnalysisTab from './analysis';
import CertificationTab from './certification';
import { getSampleInfoWithBarcodeId, certifyFindingWithEmails, resetFormDetailReducer } from './action';

import './style.scss';

class FormDetail extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeTab: '1',
      isDetailLoaded: false,
      scannedBarcodeId: '',
    };
  }

  componentDidMount() {
    const {
      resetFormDetailReducerAction,
      getSampleInfoWithBarcodeIdAction,
      // match: { params },
      location: { search },
    } = this.props;

    const { barcodeId, inspectionId } = queryString.parse(search);

    if (barcodeId) {
      resetFormDetailReducerAction();
      getSampleInfoWithBarcodeIdAction({ barcodeId }).then(() => {
        this.setState({
          isDetailLoaded: true,
          scannedBarcodeId: barcodeId,
        });
      });
    } else if (inspectionId) {
      resetFormDetailReducerAction();
      getSampleInfoWithBarcodeIdAction({ inspectionId }).then(() => {
        this.setState({
          isDetailLoaded: true,
        });
      });
    }
  }

  toggle = tab => {
    const { activeTab } = this.state;
    if (activeTab !== tab) {
      this.setState({
        activeTab: tab,
      });
    }
  };

  handleBack = () => {
    const { history } = this.props;
    history.goBack();
  };

  onCeritfyFindings = emails => {
    const {
      certifyFindingWithEmailsAction,
      data: { formDetail },
    } = this.props;
    const inspectionId = formDetail.info ? formDetail.info.inspectionId || null : null;
    certifyFindingWithEmailsAction({ inspectionId, emailList: emails });
  };

  render() {
    const { activeTab, isDetailLoaded, scannedBarcodeId } = this.state;
    const {
      ui: { isLoading, isSubmitted },
      data: { formDetail },
    } = this.props;
    return (
      <Fragment>
        <Header />
        <div className="main-content workspace__main">
          <NavBar active="form-detail" />
          <div className="contentWrapper">
            <BreadCrumb page="Detail" parent="Sample Management" />
            {isDetailLoaded && (
              <div className="paddingBottom50">
                <div className="go-back">
                  <a href="#" onClick={this.handleBack}>
                    Back to Inspection ID: {formDetail && formDetail.info && formDetail.info.inspectionId}
                  </a>
                </div>
                <div className="tabsContainer">
                  <Nav tabs>
                    <NavItem>
                      <NavLink className={`${activeTab === '1' ? 'active' : ''}`} onClick={() => this.toggle('1')}>
                        Info
                      </NavLink>
                    </NavItem>
                    <NavItem>
                      <NavLink className={`${activeTab === '2' ? 'active' : ''}`} onClick={() => this.toggle('2')}>
                        Analysis
                      </NavLink>
                    </NavItem>
                    <NavItem>
                      <NavLink className={`${activeTab === '3' ? 'active' : ''}`} onClick={() => this.toggle('3')}>
                        Certification
                      </NavLink>
                    </NavItem>
                  </Nav>
                  <TabContent activeTab={activeTab}>
                    <TabPane tabId="1">
                      <InfoTab detail={formDetail.info} />
                    </TabPane>
                    <TabPane tabId="2">
                      <AnalysisTab detail={formDetail.analysis} scannedBarcodeId={scannedBarcodeId} />
                    </TabPane>
                    <TabPane tabId="3">
                      <CertificationTab
                        isSubmitted={isSubmitted}
                        detail={formDetail.certification}
                        onSubmit={this.onCeritfyFindings}
                      />
                    </TabPane>
                  </TabContent>
                </div>
              </div>
            )}
            <InPageLoading isLoading={isLoading} />
            <Footer />
          </div>
        </div>
      </Fragment>
    );
  }
}

const mapStateToProps = ({ global, sampleIdentificationReducers: { formDetail } }, ownProps) => ({
  ...ownProps,
  ...formDetail,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  getSampleInfoWithBarcodeIdAction: getSampleInfoWithBarcodeId,
  certifyFindingWithEmailsAction: certifyFindingWithEmails,
  resetFormDetailReducerAction: resetFormDetailReducer,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withRouter(FormDetail));
