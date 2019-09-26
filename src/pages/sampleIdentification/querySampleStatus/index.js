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
import { connect } from 'react-redux';
import ReactTable from 'react-table';
import Moment from 'moment';
import { debounce } from 'lodash';
import DateRangePickerSelect from 'components/common/dateRangPickerSelect';
import Filter, { FilterType } from 'components/common/filter';
import { ReactComponent as SearchIcon } from 'assets/svg/search.svg';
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
        to={`sample-identification/detail/${cellInfo.row._original.inspectionid}`}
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

class QuerySampleStatus extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isShowSort: false,
      isShowFilter: false,
      isShowDatePicker: false,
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

  onChangeSearchText = event => {
    const text = event.target.value;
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

  toggleFilter = () => {
    this.setState(preState => ({
      isShowFilter: !preState.isShowFilter,
      isShowSort: false,
    }));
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

  toggleSort = () => {
    this.setState(preState => ({
      isShowFilter: false,
      isShowSort: !preState.isShowSort,
    }));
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

  toggleDatePicker = () => {
    this.setState(preState => ({
      isShowDatePicker: !preState.isShowDatePicker,
    }));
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
    const {
      page,
      pageSize,
      isShowSort,
      sortValue,
      isShowFilter,
      isShowDatePicker,
    } = this.state;
    const {
      ui: { isLoading },
      data: { filteredTaskList, taskList },
      fontSize,
    } = this.props;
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
        values: ['Ang Mo Kio', 'Aljunied', 'Eunos'],
        api: '',
      },
      {
        type: FilterType.SEARCH,
        id: 'labAnalystNames',
        title: 'Lab Analyst Name',
        values: ['Ang Mo Kio', 'Aljunied', 'Eunos'],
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
    return (
      <Fragment>
        <Header />
        <div className="main-content workspace__main">
          <NavBar active="workspace" />
          <div className="contentWrapper">
            <div className="main-title">
              <h1>Query Sample Status</h1>
            </div>
            <div className="workspace__filter">
              <div className="filterWrapper">
                <div className="row">
                  <div className="col-lg-6">
                    <div className="workspace__search">
                      <div className="form-group showList">
                        <select
                          className="form-control"
                          id="sel1"
                          onChange={this.onChangeSearchType}
                        >
                          <option value="sampleId">Sample ID</option>
                          <option value="sendBy">Officer Name</option>
                          <option value="receivedBy">Lab Analyst Name</option>
                        </select>
                      </div>
                      <div className="searchWrapper">
                        <input
                          type="text"
                          name="barcode"
                          className="searchTextfield"
                          placeholder="Search for"
                          onChange={this.onChangeSearchText}
                        />
                        <SearchIcon className="searchIcon" />
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 filterSortWrapper">
                    <div className="workspace__sort">
                      <DateRangePickerSelect
                        isShown={isShowDatePicker}
                        toggle={this.toggleDatePicker}
                        onChange={this.onChangeDatePicker}
                        selectData={[
                          {
                            label: 'Breeding Detection',
                            value: 'breedingDate',
                          },
                          {
                            label: 'Received by EHI',
                            value: 'receivedDate',
                          },
                        ]}
                      />
                      <Filter
                        isShowFilter={isShowFilter}
                        toggle={this.toggleFilter}
                        onChange={this.onChangeFilter}
                        data={filterData}
                      />
                      <Sort
                        data={columns}
                        value={sortValue}
                        desc={sortValue.desc}
                        isShowSort={isShowSort}
                        toggle={this.toggleSort}
                        onChange={this.onChangeSort}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <ShowList
              pageSize={pageSize}
              totalItems={filteredTaskList.length}
              onChangePageSize={this.onChangePageSize}
            />
            {isLoading ? (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: 300,
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <div className="lds-ripple">
                    <div />
                    <div />
                  </div>
                  <span>Loading</span>
                </div>
              </div>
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
