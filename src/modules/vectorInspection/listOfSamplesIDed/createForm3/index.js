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

const tabNavMenu = ['Info', 'Samples'];

const sectionRequestColumn = [
  {
    Header: 'Inspection ID',
    accessor: 'submittedDateTime',
  },
  {
    Header: 'S/No.',
    accessor: 'something',
  },
  {
    Header: 'Barcode ID',
    accessor: 'section',
  },
  {
    Header: 'Species',
    accessor: 'address',
  },
  {
    Header: 'Vector of Disease',
    accessor: 'something',
  },
  {
    Header: 'Specimen Stage',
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

            <div className="main-title">
              <h1>
                Form 3 ID : 014989{' '}
                <Button color="primary" outline style={{ margin: '10px' }} onClick={() => {}}>
                  Save
                </Button>
                <Button color="primary" outline style={{ margin: '10px' }} onClick={() => {}}>
                  Submit
                </Button>
              </h1>
            </div>

            <div className="tab__main">
              <div className="tabsContainer">
                <TabNav onToggleTab={toggleTabNav} activeTab={activeTabNav} menu={tabNavMenu} />
              </div>

              <div className="paddingBottom50 tabsContainer" style={{ fontSize: `${fontSize}px` }}>
                {activeTabNav === '0' && (
                  <div className="mainBox">
                    <div>
                      <div className="row">
                        <div className="col">
                          <div className="row">
                            <div className="col">
                              <h6 className="small-grey-text">RO</h6>
                            </div>
                            <div className="col">
                              <p className="font-weight-bold">Central</p>
                            </div>
                          </div>
                          <div className="row">
                            <div className="col">
                              <h6 className="small-grey-text">Address of Premises</h6>
                            </div>
                            <div className="col">
                              <p className="font-weight-bold">Blk 300, Ang Mo Kio Street 10, #10-10, S123456</p>
                            </div>
                          </div>
                        </div>
                        <div className="col">
                          <div className="row">
                            <div className="col">
                              <h6 className="small-grey-text">Name of owner/occupier</h6>
                            </div>
                            <div className="col">
                              <p className="font-weight-bold">None.</p>
                            </div>
                          </div>
                          <div className="row">
                            <div className="col">
                              <h6 className="small-grey-text">NRIC/FIN/UEN No.</h6>
                            </div>
                            <div className="col">
                              <p className="font-weight-bold">None.</p>
                            </div>
                          </div>
                          <div className="row">
                            <div className="col">
                              <h6 className="small-grey-text">Address of owner/occupier</h6>
                            </div>
                            <div className="col">
                              <p className="font-weight-bold">None.</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <hr />
                      <div>
                        <h3 className="small-grey-text">
                          Inspection ID: VC-20215-11700
                          <Button color="primary" outline style={{ margin: '10px' }} onClick={() => {}}>
                            Statement of Officer
                          </Button>
                        </h3>
                        <h3 className="small-grey-text marginBottom30">
                          Inspection ID: VC-20215-11710
                          <Button color="primary" outline style={{ margin: '10px' }} onClick={() => {}}>
                            Statement of Officer
                          </Button>
                        </h3>
                        <h3 className="small-grey-text marginBottom10">Recommend for Enforcement</h3>
                        {/* <input type="radio" name="recommendForEnforcement" id="IEU" value="IEU" />
                        <label htmlFor="IEU"> Route to IEU</label>

                        <input type="radio" name="recommendForEnforcement" id="TL" value="TL" />
                        <label htmlFor="TL">Route to TL</label> */}
                        <div className="custom-radio paddingBottom5">
                          <input type="radio" className="form-input" id="IEU" value="IEU" name="radio-group" checked/>
                          <label className="form-label" htmlFor="IEU">Route to IEU</label>
                        </div>
                        <div className="custom-radio paddingBottom5">
                          <input type="radio" className="form-input" id="TL" value="IEU" name="radio-group"/>
                          <label className="form-label" htmlFor="TL">Route to TL</label>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {activeTabNav === '1' && (
                  <div className="marginTop30">
                    <DataTable 
                      data={[]}
                      columns={sectionRequestColumn}
                      title="Specimen: Mosquito"
                      pageSizeHidden
                      pageSize={3}
                    />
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
