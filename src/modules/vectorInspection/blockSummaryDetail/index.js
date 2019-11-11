import React, { Fragment, Component } from 'react';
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
// import { filterBlockSummaryAction, getBlockSummaryListAction } from './action';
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
    Header: 'Officer Name',
    accessor: 'name',
  },
];

const BlockSummaryDetail = ({ fontSize, ui: { isLoading } }) => {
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

const mapStateToProps = ({ global, vectorInspectionReducers: { blockSummary } }, ownProps) => ({
  ...ownProps,
  ...blockSummary,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  // getBlockSummaryListAction,
  // filterBlockSummaryAction,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withRouter(BlockSummaryDetail));
