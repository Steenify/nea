import React, { useState, useEffect, useRef } from 'react';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';
import queryString from 'query-string';

import { TabContent, TabPane } from 'reactstrap';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import Footer from 'components/ui/footer';
import BreadCrumb from 'components/ui/breadcrumb';
import TabNav from 'components/ui/tabnav';
import InPageLoading from 'components/common/inPageLoading';

import { upcomingFoggingAction } from './action';

const UpcomingFogging = props => {
  const {
    upcomingFoggingAction,
    history,
    location: { search },
    ui: { isLoading },
    data: { companyName, foggingInfo },
    // fontSize,
  } = props;

  const { scheduleId } = queryString.parse(search);

  const tabNavMenu = ['Fogging Info'];
  const [activeTabNav, toggleTabNav] = useState('0');

  useEffect(() => {
    document.title = 'NEA | Upcoming Fogging';
    upcomingFoggingAction({ scheduleId });
  }, [scheduleId, upcomingFoggingAction]);

  return (
    <>
      <Header />
      <div className="main-content workspace__main">
        <NavBar active="Ad Hoc Fogging Audit Detail" />
        <div className="contentWrapper">
          <BreadCrumb page="Inspection Form Detail" parent="Vector Inspection" />
          <div className="go-back">
            <a onClick={() => history.goBack()}>Company Name: {companyName}</a>
          </div>
          <nav className="tab__main">
            <div className="tabsContainer">
              <TabNav onToggleTab={toggleTabNav} activeTab={activeTabNav} menu={tabNavMenu} />
              <TabContent activeTab={activeTabNav}>
                <TabPane tabId="0">
                  <div className="tab-pane__group">
                    <div className="card bg-white">
                      <div className="card-body">
                        <div className="row">
                          <div className="col-lg-6 col-md-12">
                            <div className="row paddingBottom10">
                              <div className="col-6">UEN</div>
                              <div className="col-6 font-weight-bold">{foggingInfo?.companyUen}</div>
                            </div>
                            <div className="row paddingBottom10">
                              <div className="col-6">Fogging Date</div>
                              <div className="col-6 font-weight-bold">{foggingInfo?.foggingDate}</div>
                            </div>
                            <div className="row paddingBottom10">
                              <div className="col-6">Fogging Period</div>
                              <div className="col-6 font-weight-bold">{foggingInfo?.foggingPeriod}</div>
                            </div>
                            <div className="row paddingBottom10">
                              <div className="col-6">Block/House</div>
                              <div className="col-6 font-weight-bold">{foggingInfo?.blockHouseNo}</div>
                            </div>
                            <div className="row paddingBottom10">
                              <div className="col-6">Floor/Unit No.</div>
                              <div className="col-6 font-weight-bold">{foggingInfo?.floorUnitNo}</div>
                            </div>
                            <div className="row paddingBottom10">
                              <div className="col-6">Street Name</div>
                              <div className="col-6 font-weight-bold">{foggingInfo?.streetName}</div>
                            </div>
                            <div className="row paddingBottom10">
                              <div className="col-6">Building Name</div>
                              <div className="col-6 font-weight-bold">{foggingInfo?.buildingName}</div>
                            </div>
                            <div className="row paddingBottom10">
                              <div className="col-6">Postal Code</div>
                              <div className="col-6 font-weight-bold">{foggingInfo?.postalCode}</div>
                            </div>
                          </div>
                          <div className="col-lg-6 col-md-12">
                            <div className="row paddingBottom10">
                              <div className="col-6">Premises Type</div>
                              <div className="col-6 font-weight-bold">{foggingInfo?.premisesType}</div>
                            </div>
                            <div className="row paddingBottom10">
                              <div className="col-6">Products</div>
                              <div className="col-6 font-weight-bold">{foggingInfo?.product}</div>
                            </div>
                            <div className="row paddingBottom10">
                              <div className="col-6">Dosage Used (ml/L)</div>
                              <div className="col-6 font-weight-bold">{foggingInfo?.dosageUsed}</div>
                            </div>
                            <div className="row paddingBottom10">
                              <div className="col-6">Mode of Application</div>
                              <div className="col-6 font-weight-bold">{foggingInfo?.applicationMode}</div>
                            </div>
                            <div className="row paddingBottom10">
                              <div className="col-6">Purpose of Fogging</div>
                              <div className="col-6 font-weight-bold">{foggingInfo?.foggingPurpose}</div>
                            </div>
                            <div className="row paddingBottom10">
                              <div className="col-6">Source Reduction</div>
                              <div className="col-6 font-weight-bold">{foggingInfo?.sourceReduction}</div>
                            </div>
                            <div className="row paddingBottom10">
                              <div className="col-6">Notification</div>
                              <div className="col-6 font-weight-bold">{foggingInfo?.notification}</div>
                            </div>
                            <div className="row paddingBottom10">
                              <div className="col-6">Contact Person</div>
                              <div className="col-6 font-weight-bold">{foggingInfo?.contactPerson}</div>
                            </div>
                            <div className="row paddingBottom10">
                              <div className="col-6">Contact Number</div>
                              <div className="col-6 font-weight-bold">{foggingInfo?.contactNo}</div>
                            </div>
                          </div>
                        </div>
                        <hr />
                        <div className="label-group mb-4">
                          <label>Reason for no Notification</label>
                          <p className="col-form-label font-weight-bold">{foggingInfo?.reasonForNotNotifying}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabPane>
              </TabContent>
            </div>
          </nav>
          <InPageLoading isLoading={isLoading} />
          <Footer />
        </div>
      </div>
    </>
  );
};

const mapStateToProps = ({ global, foggingAuditReducers: { adHocFoggingAuditUpcomingDetail } }, ownProps) => ({
  ...ownProps,
  ...adHocFoggingAuditUpcomingDetail,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  upcomingFoggingAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(withRouter(UpcomingFogging));
