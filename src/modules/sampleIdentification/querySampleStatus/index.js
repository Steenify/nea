/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable no-nested-ternary */
/* eslint-disable react/jsx-fragments */
import React, { Fragment, Component } from 'react';
import { Link, withRouter } from 'react-router-dom';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import ShowList from 'components/ui/showlist';
import Footer from 'components/ui/footer';
import Sort from 'components/common/sort';
import Paging from 'components/common/pagination';
import SearchBox from 'components/common/searchBox';
import { connect } from 'react-redux';
import ReactTable from 'react-table';
import Moment from 'moment';
import { debounce } from 'lodash';
import DateRangePickerSelect from 'components/common/dateRangPickerSelect';
import Filter, { FilterType } from 'components/common/filter';
import InPageLoading from 'components/common/inPageLoading';
import { sampleQueryStatusSearch, sampleQueryStatusFilter } from './action';

import './style.scss';

const columns = [
  {
    Header: 'Breeding Detection',
    accessor: 'breedingDate',
  },
  {
    Header: 'Received by EHI',
    accessor: 'receivedDate',
  },
  {
    Header: 'RO',
    accessor: 'depositedBy',
    width: 200,
  },
  {
    Header: 'Officer Name',
    accessor: 'sendBy',
  },
  {
    Header: 'Sample ID',
    accessor: 'sampleId',
    Cell: cellInfo => (
      <Link
        className="text-blue"
        to={`/sample-identification/detail/${cellInfo.row._original.inspectionid}`}
      >
        {cellInfo.row.sampleId}
      </Link>
    ),
  },
  {
    Header: 'Lab Analyst Name',
    accessor: 'receivedBy',
  },
  {
    Header: 'Status',
    accessor: 'sampleStatusCd',
  },
];

const filterData = [
  {
    type: FilterType.SELECT,
    id: 'regions',
    title: 'RO',
    values: ['All', 'CRO', 'ERO', 'WRO'],
  },
  {
    type: FilterType.SEARCH,
    id: 'officerNames',
    title: 'Officer Name',
    values: ['RO Officer 1', 'Ben Wong', 'Alex Jones'],
    api: '',
  },
  {
    type: FilterType.SEARCH,
    id: 'labAnalystNames',
    title: 'Lab Analyst Name',
    values: ['RO Officer 1', 'Ben Wong', 'Alex Jones'],
    api: '',
  },
  {
    type: FilterType.SELECT,
    id: 'statuses',
    title: 'Status',
    values: [
      'All',
      'Sending to EHI',
      'Received by EHI',
      'Pending ID',
      'ID Completed',
      'Rejected',
    ],
  },
];

const searchData = [
  {
    label: 'Sample ID',
    value: 'sampleId',
  },
  {
    label: 'Officer Name',
    value: 'sendBy',
  },
  {
    label: 'Lab Analyst Name',
    value: 'receivedBy',
  },
];

const dateSelectData = [
  {
    label: 'Breeding Detection',
    value: 'breedingDate',
  },
  {
    label: 'Received by EHI',
    value: 'receivedDate',
  },
];

class QuerySampleStatus extends Component {
  constructor(props) {
    super(props);
    this.state = {
      page: 0,
      pageSize: 10,
      sortValue: {
        id: 'breedingDate',
        label: 'Breeding Detection',
        desc: false,
      },
      filterValue: null,
      datePickerValue: null,
      searchText: '',
      searchType: 'sampleId',
    };

    this.filterTaskList = debounce(this.filterTaskList, 500);
  }

  componentDidMount() {
    const { sampleQueryStatusSearchAction } = this.props;
    sampleQueryStatusSearchAction();
  }

  filterTaskList = () => {
    const { sampleQueryStatusFilterAction } = this.props;
    const {
      sortValue,
      searchType,
      searchText,
      datePickerValue,
      filterValue,
    } = this.state;
    sampleQueryStatusFilterAction({
      sortValue,
      searchType,
      searchText,
      datePickerValue,
      filterValue,
    });
    this.setState({
      page: 0,
    });
  };

  onChangeSearchType = event => {
    this.setState(
      {
        searchType: event.target.value,
      },
      () => {
        this.filterTaskList();
      },
    );
  };

  onChangeSearchText = text => {
    this.setState(
      {
        searchText: text,
      },
      () => {
        this.filterTaskList();
      },
    );
  };

  onChangePageSize = event => {
    this.setState({
      pageSize: event.target.value,
    });
  };

  onChangePage = number => {
    this.setState({
      page: number,
    });
  };

  onChangeFilter = data => {
    this.setState(
      {
        filterValue: data,
      },
      () => {
        this.filterTaskList();
      },
    );
  };

  onChangeSort = sortValue => {
    this.setState(
      {
        sortValue,
      },
      () => {
        this.filterTaskList();
      },
    );
  };

  onChangeDatePicker = datePickerValue => {
    this.setState(
      {
        datePickerValue,
      },
      () => {
        this.filterTaskList();
      },
    );
  };

  getTrProps = (state, rowInfo) => {
    if (rowInfo) {
      if (rowInfo.row._original.isUrgentCase === 'True') {
        return {
          style: {
            background: 'rgba(255, 102, 102, 1)',
          },
        };
      }
      const today = Moment();
      const breedingDate = new Date(rowInfo.row._original.breedingDate);
      if (today.diff(breedingDate, 'days', true) > 2) {
        return {
          style: {
            background: 'rgba(255, 255, 204, 1)',
          },
        };
      }
    }
    return {};
  };

  render() {
    const { page, pageSize, sortValue } = this.state;
    const {
      ui: { isLoading },
      data: { filteredTaskList },
      fontSize,
    } = this.props;
    return (
      <Fragment>
        <Header />
        <div className="main-content workspace__main">
          <NavBar active="query-sample-status" />
          <div className="contentWrapper">
            <div className="main-title">
              <h1>Query Sample Status</h1>
            </div>
            <div className="navbar navbar-expand filterMainWrapper">
              <div
                className="collapse navbar-collapse"
                id="navbarSupportedContent"
              >
                <SearchBox
                  name="barcode"
                  placeholder="Search for"
                  onChangeText={this.onChangeSearchText}
                  searchTypes={searchData}
                  onChangeSearchType={this.onChangeSearchType}
                />
                <DateRangePickerSelect
                  className="navbar-nav filterWrapper ml-auto"
                  onChange={this.onChangeDatePicker}
                  selectData={dateSelectData}
                />
                <Filter
                  className="navbar-nav filterWrapper"
                  onChange={this.onChangeFilter}
                  data={filterData}
                />
                <Sort
                  className="navbar-nav sortWrapper"
                  data={columns}
                  value={sortValue}
                  desc={sortValue.desc}
                  onChange={this.onChangeSort}
                />
              </div>
            </div>
            <ShowList
              pageSize={pageSize}
              totalItems={filteredTaskList.length}
              onChangePageSize={this.onChangePageSize}
            />
            {isLoading ? (
              <InPageLoading />
            ) : (
              <div
                className="workspace__table"
                style={{ fontSize: `${fontSize}px` }}
              >
                <ReactTable
                  data={filteredTaskList}
                  columns={columns}
                  page={page}
                  pageSize={pageSize}
                  showPagination={false}
                  sortable={false}
                  style={{ marginBottom: 16 }}
                  getTrProps={this.getTrProps}
                />
                <Paging
                  number={page}
                  totalPages={filteredTaskList.length / pageSize}
                  onClickPager={this.onChangePage}
                />
              </div>
            )}
            <Footer />
          </div>
        </div>
      </Fragment>
    );
  }
}

const mapStateToProps = (
  { global, sampleIdentificationReducers: { querySampleStatus } },
  ownProps,
) => ({
  ...ownProps,
  ...querySampleStatus,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  sampleQueryStatusSearchAction: sampleQueryStatusSearch,
  sampleQueryStatusFilterAction: sampleQueryStatusFilter,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withRouter(QuerySampleStatus));
