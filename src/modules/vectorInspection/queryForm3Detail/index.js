import React, { useState } from 'react';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';
import { Button } from 'reactstrap';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import Breadcrumb from 'components/ui/breadcrumb';
import SearchBox from 'components/common/searchBox';
import Sort from 'components/common/sort';
import Filter, { FilterType } from 'components/common/filter';
import DataTable from 'components/common/data-table';
import InPageLoading from 'components/common/inPageLoading';
import Footer from 'components/ui/footer';
import DateRangPickerSelect from 'components/common/dateRangPickerSelect';
import CustomModal from 'components/common/modal';
import TabNav from 'components/ui/tabnav';

const tabNavMenu = ['Info', 'Findings', 'Enforcement'];

const columns = [
  {
    Header: 'S/No.',
    accessor: 'submittedDateTime',
  },
  {
    Header: 'Habitat Type',
    accessor: 'something',
  },
  {
    Header: 'Barcode ID',
    accessor: 'section',
  },
  {
    Header: 'Habitat Size',
    accessor: 'address',
  },
  {
    Header: 'Location of breeding',
    accessor: 'something',
  },
  {
    Header: 'Density',
    accessor: 'breedingDetectionDateTime',
  },
];

const CreateForm3 = props => {
  const {
    global: {
      ui: { fontSize },
    },
  } = props;

  const [activeTabNav, toggleTabNav] = useState('0');

  return (
    <>
      <div>
        <Header />

        <div className="main-content">
          <NavBar active="List of Samples ID-ed" />

          <div className="contentWrapper">
            <Breadcrumb parent="Sample Management" page={['List of Samples ID-ed', 'Create Form 3']} />
            <div className="go-back">
              <a className="cursor-pointer" onClick={() => {}}>
                Inspection ID: VC-20215-11700
              </a>
              <Button color="sec" style={{ margin: '10px' }} onClick={() => {}}>
                Save
              </Button>
              <Button color="pri" style={{ margin: '10px' }} onClick={() => {}}>
                Submit
              </Button>
            </div>

            <div className="tab__main">
              <div className="tabsContainer">
                <TabNav onToggleTab={toggleTabNav} activeTab={activeTabNav} menu={tabNavMenu} />
              </div>

              <div className="paddingBottom50 tabsContainer" style={{ fontSize: `${fontSize}px` }}>
                {activeTabNav === '0' && (
                  <div className="tab-content">
                    <div className="tab-pane__group">
                      <p className="tab-pane__title text-bold text-white"> Form 3 ID: 014989 </p>
                      <div className="card bg-white">
                        <div className="card-body">
                          <div className="row">
                            <div className="col-8">
                              <div className="row">
                                <div className="col-lg-3 col-md-6">
                                  <h6 className="small-grey-text">RO</h6>
                                </div>
                                <div className="col-lg-3 col-md-6">
                                  <p className="font-weight-bold">Central</p>
                                </div>
                                <div className="col-lg-3 col-md-6">
                                  <h6 className="small-grey-text">Address of Premises</h6>
                                </div>
                                <div className="col-lg-3 col-md-6">
                                  <p className="font-weight-bold">Blk 300, Ang Mo Kio Street 10, #10-10, S123456</p>
                                </div>
                              </div>
                              <div className="row">
                                <div className="col-xl-6 col-md-12">
                                  <div className="row marginBottom10">
                                    <div className="col">
                                      <h6 className="small-grey-text">Survey Purpose</h6>
                                    </div>
                                    <div className="col">
                                      <p className="font-weight-bold">Disease Control</p>
                                    </div>
                                  </div>
                                  <div className="row marginBottom10">
                                    <div className="col">
                                      <h6 className="small-grey-text">Date and Time Collected</h6>
                                    </div>
                                    <div className="col">
                                      <p className="font-weight-bold">01/01/2019 13:30</p>
                                    </div>
                                  </div>
                                </div>
                                <div className="col-xl-6 col-md-12">
                                  <div className="row marginBottom10">
                                    <div className="col">
                                      <h6 className="small-grey-text">Name of owner/occupier</h6>
                                    </div>
                                    <div className="col">
                                      <input type="text" className="form-control"/>
                                    </div>
                                  </div>
                                  <div className="row marginBottom10">
                                    <div className="col">
                                      <h6 className="small-grey-text">ID No.</h6>
                                    </div>
                                    <div className="col">
                                      <div className="row">
                                        <div className="col-6">
                                          <div className="nea-select-box navtab-select form-group">
                                            <select className="form-control text-blue" placeholder="Please select" style={{width: '100px', height: '38px'}}>
                                                <option>NRIC</option>
                                                <option>FIN</option>
                                                <option>Passport</option>
                                            </select>
                                          </div>
                                        </div>
                                        <div className="col-6">
                                          <input type="text" className="form-control"/>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="row marginBottom10">
                                    <div className="col-6">
                                      <h6 className="small-grey-text">Address of owner/occupier</h6>
                                    </div>
                                    <div className="col-6">
                                      <textarea className="form-control" rows="5"></textarea>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="col-4">
                              <p className="font-weight-bold">Breeding shown to</p>
                              <div className="row">
                                <div className="col">
                                  <h6 className="small-grey-text">Name</h6>
                                </div>
                                <div className="col">
                                  <p className="font-weight-bold">TAN SEE MIN</p>
                                </div>
                              </div>
                              <div className="row">
                                <div className="col">
                                  <h6 className="small-grey-text">Personal ID</h6>
                                </div>
                                <div className="col">
                                  <p className="font-weight-bold">S1234567T</p>
                                </div>
                              </div>
                              <div className="row">
                                <div className="col">
                                  <h6 className="small-grey-text">Relationship with owner:</h6>
                                </div>
                                <div className="col">
                                  <p className="font-weight-bold">Tenant</p>
                                </div>
                              </div>
                              <hr/>
                              <div className="row paddingTop10">
                                <div className="col">
                                  <h6 className="small-grey-text">Collector's Name:</h6>
                                </div>
                                <div className="col">
                                  <p className="font-weight-bold">Ben Wong</p>
                                </div>
                              </div>
                              <div className="row">
                                <div className="col">
                                  <h6 className="small-grey-text">Designation</h6>
                                </div>
                                <div className="col">
                                  <p className="font-weight-bold">RO Officer</p>
                                </div>
                              </div>
                              <div className="row">
                                <div className="col">
                                  <h6 className="small-grey-text">Personal ID</h6>
                                </div>
                                <div className="col">
                                  <p className="font-weight-bold">S2345678T</p>
                                </div>
                              </div>
                            </div>
                          </div>
                          <hr />
                          <div>
                            <Button color="sec" style={{ margin: '10px' }} onClick={() => {}}>
                              Statement of Officer
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {activeTabNav === '1' && (
                  <div className="marginTop30">
                    <DataTable
                      data={[]}
                      columns={columns}
                      title="Habitat Information"
                      pageSizeHidden
                      pageSize={3}
                    />
                    <div className="tab-content">
                      <div className="tab-pane__group">
                        <p className="tab-pane__title text-bold text-white">Certification by Analyst</p>
                        <div className="card bg-white">
                          <div className="card-body">
                            <div className="row">
                              <div className="col-lg-6 col-md-12">
                                <div className="row">
                                  <div className="col">
                                    <h6 className="small-grey-text">Specimen(s) Received by:</h6>
                                  </div>
                                  <div className="col">
                                    <p className="font-weight-bold">Ruth</p>
                                  </div>
                                </div>
                              </div>
                              <div className="col-lg-6 col-md-12">
                                <div className="row">
                                  <div className="col">
                                    <h6 className="small-grey-text">Date and Time Received:</h6>
                                  </div>
                                  <div className="col">
                                    <p className="font-weight-bold">02/01/2019 15:30</p>
                                  </div>
                                </div>
                                <div className="row">
                                  <div className="col">
                                    <h6 className="small-grey-text">Date and Time Certified:</h6>
                                  </div>
                                  <div className="col">
                                    <p className="font-weight-bold">02/01/2019 15:30</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="row">
                              <div className="col-12">
                                <p className="font-weight-bold">I hereby certify that I have examined the specimen(s) below and the results of my findings is indicated:</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <DataTable
                          data={[]}
                          columns={columns}
                          title="Specimen Mosquito"
                          pageSizeHidden
                          pageSize={3}
                        />
                        <DataTable
                          data={[]}
                          columns={columns}
                          title="Specimen Rodent"
                          pageSizeHidden
                          pageSize={3}
                        />
                      </div>
                    </div>
                  </div>
                )}
                {activeTabNav == '2' && (
                  <div className="tab-content">
                    <div className="tab-pane__group">
                      <p className="tab-pane__title text-bold text-white"> Form 3 ID: 014989 </p>
                      <div className="card bg-white">
                        <div className="card-body">
                          <div className="row">
                            <div className="col-lg-4 col-md-6">
                              <h6 className="small-grey-text">Breeding Detection</h6>
                              <p className="font-weight-bold">LOI for Domestic Requesting for Tenancy</p>
                            </div>
                            <div className="col-lg-4 col-md-6">
                              <h6 className="small-grey-text">Submit for approval at</h6>
                              <p className="font-weight-bold">02/01/2019 15:30</p>
                              <a href="">Preview</a>
                            </div>
                            <div className="col-lg-4 col-md-6">
                              <h6 className="small-grey-text">LOI Status</h6>
                              <p className="font-weight-bold">Approved</p>
                            </div>
                            <div className="col-lg-4 col-md-12">
                              <button type="button" className="btn btn-sec" style={{ margin: '10px' }}>Download</button>
                              <button type="button" className="btn btn-pri" style={{ margin: '10px' }}>View all LOIs</button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <DataTable
                          data={[]}
                          columns={columns}
                          title="Cases under this address"
                          pageSizeHidden
                          pageSize={3}
                      />
                      <div className="card bg-white">
                        <div className="card-body">
                          <div className="row">
                            <div className="col-6">
                              <div className="row marginBottom10">
                                  <div className="col">
                                  <h6 className="small-grey-text">Offender ID Type</h6>
                                </div>
                                <div className="col">
                                  <div className="nea-select-box navtab-select form-group">
                                    <select className="form-control text-blue" placeholder="Please select" style={{height: '38px'}}>
                                        <option>NRIC</option>
                                        <option>FIN</option>
                                        <option>Passport</option>
                                    </select>
                                  </div>
                                </div>
                              </div>
                              <div className="row marginBottom10">
                                  <div className="col">
                                  <h6 className="small-grey-text">Offender ID</h6>
                                </div>
                                <div className="col">
                                  <input type="text" className="form-control"/>
                                </div>
                              </div>
                              <div className="row marginBottom10">
                                  <div className="col">
                                  <h6 className="small-grey-text">Offence Code</h6>
                                </div>
                                <div className="col">
                                  <input type="text" className="form-control" placeholder="Code 1; Code 2; Code 3; etc"/>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <InPageLoading />
            <Footer />
          </div>
        </div>
      </div>
    </>
  );
};

const mapStateToProps = ({ global }) => ({ global });

const mapDispatchToProps = {};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withRouter(CreateForm3));
