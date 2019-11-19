import React, { useEffect } from 'react';
import { withRouter, Redirect } from 'react-router-dom';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import Footer from 'components/ui/footer';
import DataTable from 'components/common/data-table';
import { connect } from 'react-redux';
import InPageLoading from 'components/common/inPageLoading';
import Breadcrumb from 'components/ui/breadcrumb';

import { getBlockSummaryDetailAction } from './action';

const columns = [
  {
    Header: 'Inspection as at',
    accessor: 'inspectionDateTime',
  },
  {
    Header: 'Status',
    accessor: 'accessibilityStatus',
  },
  {
    Header: 'Additional Info',
    accessor: 'additionalInfo',
  },
  {
    Header: '',
    accessor: 'name',
  },
  {
    Header: 'Preventive Measure',
    accessor: 'preventiveMeasures',
  },
  {
    Header: 'Breeding',
    accessor: 'breedingDetected',
  },
  {
    Header: 'Officer Name',
    accessor: 'inspector',
  },
];

const BlockSummaryDetail = ({
  getBlockSummaryDetailAction,
  fontSize,
  location: { pathname, state },
  history: { goBack },
  ui: { isLoading },
  data: {
    blockHouseNo = 'BLK',
    roadName = '',
    postalCode = '',
    inspectionDateFrom = '',
    inspectionDateTo = '',
    floorNo = '',
    unitNo = '',
    inspectionDetails = [],
  },
}) => {
  const unit = state?.unit;

  useEffect(() => {
    document.title = 'NEA | Block Detail';
    if (!unit) return;
    // const { inspectionDateFrom, inspectionDateTo, postalCode, blockHouseNo, floorNo, unitNo } = unit;
    getBlockSummaryDetailAction(unit);
  }, [getBlockSummaryDetailAction, unit]);

  if (!unit) {
    return <Redirect to={pathname.slice(0, pathname.lastIndexOf('/'))} />;
  }

  return (
    <>
      <Header />
      <div className="main-content workspace__main">
        <NavBar active="Block Summary" />
        <div className="contentWrapper">
          <Breadcrumb page="Detail" parent="Block Summary" />
          <div className="go-back">
            <a onClick={goBack}>
              {`Back to ${[blockHouseNo, roadName, postalCode, `#${floorNo} - ${unitNo}`].filter(i => i).join(', ')}`}
            </a>
          </div>
          <div className="tabsContainer" style={{ fontSize: `${fontSize}px` }}>
            <DataTable
              data={inspectionDetails}
              columns={columns}
              title={`Inspection Date: ${inspectionDateFrom} to ${inspectionDateTo}`}
              showListHidden
            />
          </div>
          <InPageLoading isLoading={isLoading} />
          <Footer />
        </div>
      </div>
    </>
  );
};

const mapStateToProps = ({ global, vectorInspectionReducers: { blockSummaryDetail } }, ownProps) => ({
  ...ownProps,
  ...blockSummaryDetail,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = { getBlockSummaryDetailAction };

export default connect(mapStateToProps, mapDispatchToProps)(withRouter(BlockSummaryDetail));
