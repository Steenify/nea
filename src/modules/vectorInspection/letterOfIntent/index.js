import React, { Fragment, Component } from 'react';

import { Link, withRouter } from 'react-router-dom';
import { TabContent, TabPane, Nav, NavItem, NavLink } from 'reactstrap';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import Breadcrumb from 'components/ui/breadcrumb';
import Footer from 'components/ui/footer';

import './style.scss';

class LetterOfIntent extends Component {
  render() {
    return(
      <>
        <Header />

        <div className="main-content">
          <NavBar active="task" />
          <div className="contentWrapper">
            <Breadcrumb />
            <div className="go-back">
              <a className="cursor-pointer" onClick={this.handleBack}>
                Back to Call Letter
              </a>
            </div>
            <div className="tabsContainer">
              <div className="tab-content">
                <div className="tab-pane__group">
                  <p className="tab-pane__title text-bold text-white">LOI History Log</p>
                  <div className="card bg-white">
                    <div className="card-body">
                      <div className="row">
                        <div className="col-3">
                          <div className="label-group mb-4">
                            <p className="col-form-label font-weight-bold">Type of LOI</p>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="label-group mb-4">
                            <p className="col-form-label font-weight-bold">Saved as at</p>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="label-group mb-4">
                            <p className="col-form-label font-weight-bold">LOI Status</p>
                          </div>
                        </div>
                        <div className="col-3">
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-3">
                          <div className="mb-4">
                            <p className="col-form-label">LOI for Domestic</p>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="mb-4">
                            <p className="col-form-label">01/01/2019 15:30</p>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="mb-4">
                            <p className="col-form-label"><span class="badge badge-success">Approved</span></p>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="mb-4">
                            <a href="#" className="btn btn-pri">Download</a>
                          </div>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-3">
                          <div className="mb-4">
                            <p className="col-form-label">LOI for Domestic</p>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="mb-4">
                            <p className="col-form-label">02/01/2019 15:30</p>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="mb-4">
                            <p className="col-form-label"><span class="badge badge-success">Approved</span></p>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="mb-4">
                          <a href="#" className="btn btn-pri">Download</a>
                          </div>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-3">
                          <div className="mb-4">
                            <p className="col-form-label">LOI for Domestic Requesting for Tenancy</p>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="mb-4">
                            <p className="col-form-label">01/01/2019 15:30</p>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="mb-4">
                            <p className="col-form-label"><span class="badge badge-success">Approved</span></p>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="mb-4">
                            <a href="#" className="btn btn-pri">Download</a>
                          </div>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-3">
                          <div className="mb-4">
                            <p className="col-form-label">LOI for Non-Domestic</p>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="mb-4">
                            <p className="col-form-label">01/01/2019 15:30</p>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="mb-4">
                            <p className="col-form-label"><span class="badge badge-warning">Pending</span></p>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="mb-4">
                            <a href="#" className="btn btn-pri">Download</a>
                          </div>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-3">
                          <div className="mb-4">
                            <p className="col-form-label">LOI for Non-Domestic</p>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="mb-4">
                            <p className="col-form-label">01/01/2019 15:30</p>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="mb-4">
                            <p className="col-form-label"><span class="badge badge-warning">Pending</span></p>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="mb-4">
                            <a href="#" className="btn btn-pri">Download</a>
                          </div>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-3">
                          <div className="mb-4">
                            <p className="col-form-label">LOI for Non-Domestic</p>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="mb-4">
                            <p className="col-form-label">01/01/2019 15:30</p>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="mb-4">
                            <p className="col-form-label"></p>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="mb-4">
                            <a href="#" className="btn btn-pri">Submit for Appoval</a>
                          </div>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-3">
                          <div className="mb-4">
                            <p className="col-form-label">LOI for Non-Domestic</p>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="mb-4">
                            <p className="col-form-label">01/01/2019 15:30</p>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="mb-4">
                            <p className="col-form-label"></p>
                          </div>
                        </div>
                        <div className="col-3">
                          <div className="mb-4">
                            <a href="#" className="btn btn-pri">Submit for Appoval</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="tabsContainer">
              <div className="tab-content">
                <div className="tab-pane__group">
                  <p className="tab-pane__title text-bold text-white">
                    <div className="row">
                      <div className="col-md-4 col-lg-3">
                        Select new LOI for
                      </div>
                      <div className="col-md-4">
                        <div className="nea-select-box navtab-select form-group">
                          <select className="form-control" defaultValue="" placeholder="Please select">
                            <option>Domestic</option>
                            <option>Domestic Requesting for Tenancy</option>
                            <option>Non-Domestic</option>
                            <option>Tenancy for Locked Domestic</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </p>
                  <div className="card bg-white">
                    <div className="card-body">
                      <div className="row">
                        <div className="col-md-6 col-lg-4 marginBottom30">
                          <div className="row">
                            <div className="col-md-4 col-lg-3 small-grey-text mb-3">Ref No</div>
                            <div className="col-md-6 bold-font">0000001</div>
                          </div>
                        </div>
                        <div className="col-md-6 col-lg-4 marginBottom30">
                          <div className="row">
                            <div className="col-md-12 small-grey-text">Date</div>
                            <div className="col-md-12 bold-font">Date needs to add</div>
                          </div>
                        </div>
                        <div className="col-md-6 col-lg-4 marginBottom30">
                          <div className="row">
                            <div className="col-md-12 small-grey-text">Offender's Name</div>
                            <div className="col-md-12">
                              <div className="row">
                                <div className="col-md-5">
                                  <div className="nea-select-box navtab-select form-group">
                                    <select className="form-control" defaultValue="" placeholder="Please select">
                                      <option>Select</option>
                                      <option>Mr</option>
                                      <option>Madam</option>
                                      <option>Ms</option>
                                      <option>Mrs</option>
                                    </select>
                                  </div>
                                </div>
                                <div className="col-md-7 pl-0">
                                  <input type="text" className="form-control" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6 col-lg-4 marginBottom30">
                          <div className="row">
                            <div className="col-md-12 small-grey-text">Offender's Address</div>
                            <div className="col-md-12">
                              <div className="row">
                                <div className="col-md-12 mb-2">
                                  <input type="text" className="form-control" />
                                </div>
                                <div className="col-md-9">
                                  <input type="text" className="form-control" placeholder="Postal Code" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6 col-lg-4 marginBottom30">
                          <div className="row">
                            <div className="col-md-12 small-grey-text">Name of owner/ occupier who witnessed the breeding</div>
                            <div className="col-md-12">
                            <div className="row">
                                <div className="col-md-5">
                                  <div className="nea-select-box navtab-select form-group">
                                    <select className="form-control" defaultValue="" placeholder="Please select">
                                      <option>Select</option>
                                      <option>Mr</option>
                                      <option>Madam</option>
                                      <option>Ms</option>
                                      <option>Mrs</option>
                                    </select>
                                  </div>
                                </div>
                                <div className="col-md-7 pl-0">
                                  <input type="text" className="form-control" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <hr />
                      <div className="row">
                        <div className="col-md-12 title bold-font paddingBottom25 paddingTop20">Tenant's Information</div>
                      </div>
                      <div className="row">
                        <div className="col-md-6 col-lg-4 marginBottom30">
                          <div className="row">
                            <div className="col-md-12 small-grey-text">Name</div>
                            <div className="col-md-12">
                              <div className="row">
                                <div className="col-md-12">
                                  <input type="text" className="form-control" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6 col-lg-4 marginBottom30">
                          <div className="row">
                            <div className="col-md-12 small-grey-text">NRIC</div>
                            <div className="col-md-12">
                              <div className="row">
                                <div className="col-md-12">
                                  <input type="text" className="form-control" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6 col-lg-4 marginBottom30">
                          <div className="row">
                            <div className="col-md-12 small-grey-text">Date of Birth</div>
                            <div className="col-md-12">
                              <div className="row">
                                <div className="col-md-12">
                                  <input type="text" className="form-control" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6 col-lg-4 marginBottom30">
                          <div className="row">
                            <div className="col-md-12 small-grey-text">Nationality</div>
                            <div className="col-md-12">
                              <div className="row">
                                <div className="col-md-12">
                                  <div className="nea-select-box navtab-select form-group">
                                    <select className="form-control" defaultValue="" placeholder="Please select">
                                      <option>option</option>
                                      <option>option</option>
                                      <option>option</option>
                                    </select>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6 col-lg-4 marginBottom30">
                          <div className="row">
                            <div className="col-md-12 small-grey-text">Address</div>
                            <div className="col-md-12">
                              <div className="row">
                                <div className="col-md-12 marginBottom10">
                                  <input type="text" className="form-control" />
                                </div>
                              </div>
                              <div className="row">
                                <div className="col-md-9">
                                  <input type="text" className="form-control" placeholder="Postal Code" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6 col-lg-4 marginBottom30">
                          <div className="row">
                            <div className="col-md-12 small-grey-text">Contact No.</div>
                            <div className="col-md-12">
                              <div className="row">
                                <div className="col-md-12">
                                  <input type="text" className="form-control" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6 col-lg-4 marginBottom30">
                          <div className="row">
                            <div className="col-md-12 small-grey-text">Gender</div>
                            <div className="col-md-12">
                              <div className="row">
                                <div className="col-md-12">
                                  <div className="nea-select-box navtab-select form-group">
                                    <select className="form-control" defaultValue="" placeholder="Please select">
                                      <option>Male</option>
                                      <option>Female</option>
                                    </select>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-md-12 text-center">
                          <a href="" className="btn btn-pri">Generate</a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <Footer />
          </div>
        </div>
      </>
    )
  }
}

export default LetterOfIntent;
