import React, { Fragment, Component, useEffect } from 'react';
import { withRouter } from 'react-router-dom';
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
    accessor: 'something',
  },
  {
    Header: 'Status',
    accessor: 'something',
  },
  {
    Header: 'Additional Info',
    accessor: 'something',
  },
  {
    Header: '',
    accessor: 'name',
  },
  {
    Header: 'Preventive Measure',
    accessor: 'name',
  },
  {
    Header: 'Breeding',
    accessor: 'name',
  },
  {
    Header: 'Roof Gutter Check',
    accessor: 'roofGutterCheck',
  },
  {
    Header: 'Officer Name',
    accessor: 'name',
  },
];

const BlockSummaryDetail = ({ fontSize, ui: { isLoading }, getBlockSummaryDetailAction }) => {
  useEffect(() => {
    getBlockSummaryDetailAction();
  }, []);
  return (
    <Fragment>
      <Header />
      <div className="main-content workspace__main">
        <NavBar active={'Block Summary'} />
        <div className="contentWrapper">
          <Breadcrumb page={'Detail'} parent={'Block Summary'} />
          <div className="go-back">
            <a href="#">Blk 300, Ang Mo Kio Ave 5, S550300, #09-102</a>
          </div>

          <div className="paddingLeft30">Inspection Date: 01/01/2019 to 30/01/2019</div>
          <div className="tabsContainer" style={{ fontSize: `${fontSize}px` }}>
            <DataTable data={[]} columns={columns} />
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
