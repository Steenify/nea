import React, { Fragment, Component, useEffect } from 'react';
import { withRouter, Redirect } from 'react-router-dom';
import { storeData } from 'utils';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import Footer from 'components/ui/footer';
import Sort from 'components/common/sort';
import SearchBox from 'components/common/searchBox';
import DataTable from 'components/common/data-table';
import { connect } from 'react-redux';
import { debounce } from 'lodash';
import DateRangePickerSelect from 'components/common/dateRangPickerSelect';
import Filter, { FilterType } from 'components/common/filter';
import InPageLoading from 'components/common/inPageLoading';
import { getBlockSummaryDetailAction } from './action';
import Breadcrumb from 'components/ui/breadcrumb';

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
    Header: 'Roof Gutter Check',
    accessor: 'roofGutterChecked',
  },
  {
    Header: 'Officer Name',
    accessor: 'inspector',
  },
];

const BlockSummaryDetail = ({
  fontSize,
  ui: { isLoading },
  getBlockSummaryDetailAction,
  history: { goBack },
  location: { pathname, state },
  data: {
    blockHouseNo = '',
    roadName = '',
    postalCode = '',
    inspectionDateFrom = '',
    inspectionDateTo = '',
    inspectionDetails = [],
  },
}) => {
  const block = state?.block;
  useEffect(() => {
    document.title = 'Landed Detail';
    if (!block) return;
    const { inspectionDateFrom, inspectionDateTo, postalCode, blockHouseNo } = block;
    getBlockSummaryDetailAction({ inspectionDateFrom, inspectionDateTo, postalCode, blockHouseNo });
  }, []);

  if (!block) {
    return <Redirect to={pathname.slice(0, pathname.lastIndexOf('/'))} />;
  }

  return (
    <Fragment>
      <Header />
      <div className="main-content workspace__main">
        <NavBar active={'Block Summary'} />
        <div className="contentWrapper">
          <Breadcrumb page={'Landed Detail'} parent={'Block Summary'} />
          <div className="go-back">
            <a onClick={goBack}>{`Back to ${[blockHouseNo, roadName, postalCode].filter(i => i).join(', ')}`}</a>
          </div>

          <div className="paddingLeft30">{`Inspection Date: ${inspectionDateFrom} to ${inspectionDateTo}`}</div>
          <div className="tabsContainer" style={{ fontSize: `${fontSize}px` }}>
            <DataTable data={inspectionDetails} columns={columns} />
          </div>
          <InPageLoading isLoading={isLoading} />
          <Footer />
        </div>
      </div>
    </Fragment>
  );
};

const mapStateToProps = ({ global, vectorInspectionReducers: { blockSummaryLandedDetail } }, ownProps) => ({
  ...ownProps,
  ...blockSummaryLandedDetail,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  getBlockSummaryDetailAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(withRouter(BlockSummaryDetail));
