import React, { useEffect, useState, useRef } from 'react';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import Footer from 'components/ui/footer';
import DataTable from 'components/common/data-table';
import InPageLoading from 'components/common/inPageLoading';
import { getPendingSOFListingAction } from './action';

import './style.scss';

const columns = [
  {
    Header: 'Breeding Detection',
    accessor: 'breedingDetectionDateTime',
  },
  {
    Header: 'RO',
    accessor: 'regionOfficeCode',
    width: 200,
  },
  {
    Header: 'Address',
    accessor: 'address',
  },
  {
    Header: 'Inspection ID',
    accessor: 'inspectionId',
    Cell: cellInfo => <span className="text-blue">{cellInfo.row.inspectionId}</span>,
  },
];

const OfficerWorkspace = props => {
  const {
    getPendingSOFListingAction,
    ui: { isLoading },
    data: { inspections },
    fontSize,
    history,
  } = props;

  useEffect(() => {
    document.title = 'NEA | My Workspace';
    getPendingSOFListingAction();
  }, [getPendingSOFListingAction]);

  const getTrProps = (state, rowInfo) => {
    if (rowInfo && rowInfo.row) {
      return {
        onClick: () => {
          history.push(`/vector-inspection/officer-sof?inspectionId=${rowInfo.row.inspectionId}`);
        },
      };
    }
    return {};
  };

  return (
    <>
      <Header />
      <div className="main-content workspace__main">
        <NavBar active="My Workspace" />
        <div className="contentWrapper">
          <div className="main-title">
            <h1>My Workspace</h1>
          </div>
          <div className="print-barcode--id filterMainWrapper">
            <div className="row">
              <div className="col-2 col-sm-3">
                <span className="print--title">Print Barcode ID</span>
              </div>
              <div className="col-5 col-sm-9">
                <div className="print--form-control">
                  <input type="text" className="form-control" placeholder="-Quantity-" />
                </div>
                <div className="print--button">
                  <a href="#" className="btn btn-pri">
                    Print
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="tabsContainer" style={{ fontSize: `${fontSize}px` }}>
            <DataTable
              data={inspections}
              columns={columns}
              title="Pending SOF"
              getTrProps={getTrProps}
              showListPosition="end"
            />
          </div>
          <InPageLoading isLoading={isLoading} />
          <Footer />
        </div>
      </div>
    </>
  );
};

const mapStateToProps = ({ global, myWorkspaceReducers: { roOfficer } }, ownProps) => ({
  ...ownProps,
  ...roOfficer,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  getPendingSOFListingAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(withRouter(OfficerWorkspace));
