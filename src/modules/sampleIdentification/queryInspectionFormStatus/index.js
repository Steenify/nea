/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable no-nested-ternary */
/* eslint-disable react/jsx-fragments */
import React, { Fragment, Component } from 'react';
import { withRouter } from 'react-router-dom';
import { storeData } from 'utils';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import ShowList from 'components/ui/showlist';
import Footer from 'components/ui/footer';
import Sort from 'components/common/sort';
import SearchBox from 'components/common/searchBox';
import Paging from 'components/common/pagination';
import InPageLoading from 'components/common/inPageLoading';
import { connect } from 'react-redux';
import ReactTable from 'react-table';
import { debounce } from 'lodash';
import DateRangePickerSelect from 'components/common/dateRangPickerSelect';
import Filter, { FilterType } from 'components/common/filter';
import { formQueryStatusSearch, formQueryStatusFilter } from './action';

import './style.scss';

const filterData = [
  {
    type: FilterType.SELECT,
    id: 'regions',
    title: 'RO',
    values: ['All', 'CRO', 'ERO', 'WRO'],
  },
  {
    type: FilterType.SELECT,
    id: 'statuses',
    title: 'Status',
    values: ['All', 'Ready to submit', 'Submitted', 'Not Submitted'],
  },
];

const searchData = [
  {
    label: 'Inspection Form ID',
    value: 'inspectionid',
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
    label: 'Date and Time Collected',
    value: 'depositedDate',
  },
  {
    label: 'Received at',
    value: 'receivedDate',
  },
];

class QueryInspectionFormStatus extends Component {
  constructor(props) {
    super(props);
    this.state = {
      page: 0,
      pageSize: 10,
      sortValue: {
        id: 'depositedDate',
        label: 'Date and Time Collected',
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
    const { formQueryStatusSearchAction } = this.props;
    formQueryStatusSearchAction();
  }

  filterTaskList = () => {
    const { formQueryStatusFilterAction } = this.props;
    const { sortValue, searchType, searchText, datePickerValue, filterValue } = this.state;
    formQueryStatusFilterAction({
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

  navigateToDetail = (sampleId, barcodeId) => {
    const { history } = this.props;
    storeData('scanned_barcodeId', barcodeId);
    history.push(`/sample-identification/detail/${sampleId}`);
  };

  render() {
    const { page, pageSize, sortValue, searchText } = this.state;
    const {
      ui: { isLoading },
      data: { filteredTaskList },
      fontSize,
    } = this.props;

    const columns = [
      {
        Header: 'Date and Time Collected',
        accessor: 'depositedDate',
      },
      {
        Header: 'RO',
        accessor: 'ro',
        width: 100,
      },
      {
        Header: 'Officer Name',
        accessor: 'depositedBy',
      },
      {
        Header: 'Inspection Form ID',
        accessor: 'form3Id',
        Cell: cellInfo => (
          <a
            href="#"
            className="text-blue"
            onClick={() =>
              this.navigateToDetail(
                cellInfo.row._original.sampleId,
                cellInfo.row._original.barcodeId,
              )
            }
          >
            {cellInfo.row.form3Id}
          </a>
        ),
      },
      {
        Header: 'Lab Analyst Name',
        accessor: 'receivedBy',
      },
      {
        Header: 'Status',
        accessor: 'form3Status',
      },
      {
        Header: 'Submitted as at',
        accessor: 'receivedDate',
      },
    ];
    return (
      <Fragment>
        <Header />
        <div className="main-content workspace__main">
          <NavBar active="query-form-status" />
          <div className="contentWrapper">
            <div className="main-title">
              <h1>Query Inspection Form Status</h1>
            </div>
            <div className="navbar navbar-expand filterMainWrapper">
              <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <SearchBox
                  name="barcode"
                  placeholder="Search for"
                  onChangeText={this.onChangeSearchText}
                  searchTypes={searchData}
                  value={searchText}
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
            <div style={{ fontSize: `${fontSize}px` }}>
              <ReactTable
                className="react__table"
                data={filteredTaskList}
                columns={columns}
                page={page}
                pageSize={pageSize}
                showPagination={false}
                sortable={false}
                style={{ marginBottom: 16 }}
              />
              <Paging
                number={page}
                totalPages={filteredTaskList.length / pageSize}
                onClickPager={this.onChangePage}
              />
            </div>
            <InPageLoading isLoading={isLoading} />
            <Footer />
          </div>
        </div>
      </Fragment>
    );
  }
}

const mapStateToProps = (
  { global, sampleIdentificationReducers: { queryInspectionFormStatus } },
  ownProps,
) => ({
  ...ownProps,
  ...queryInspectionFormStatus,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  formQueryStatusSearchAction: formQueryStatusSearch,
  formQueryStatusFilterAction: formQueryStatusFilter,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withRouter(QueryInspectionFormStatus));
