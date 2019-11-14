import React, { useEffect, useState, useRef } from 'react';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { useDebounce } from 'use-debounce';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import Footer from 'components/ui/footer';
import Sort from 'components/common/sort';
import SearchBox from 'components/common/searchBox';
import DataTable from 'components/common/data-table';
import DateRangePickerSelect from 'components/common/dateRangPickerSelect';
import Filter, { FilterType } from 'components/common/filter';
import InPageLoading from 'components/common/inPageLoading';

import { filterQueryFoggingAction, getFoggingListAction, defaultFilterValue } from './action';

const searchData = [
  {
    label: 'All',
    value: 'all',
  },
  {
    label: 'Inspection ID',
    value: 'inspectionId',
  },
  {
    label: 'Address',
    value: 'address',
  },
  {
    label: 'Auditor Name',
    value: 'auditorName',
  },
];

const dateSelectData = [
  {
    label: 'Inspection Date',
    value: 'inspectionDate',
  },
];

const columns = [
  {
    Header: 'Inspection ID',
    accessor: 'inspectionId',
  },
  {
    Header: 'Division',
    accessor: 'division',
  },
  {
    Header: 'Address',
    accessor: 'address',
  },
  {
    Header: 'Fogging Date',
    accessor: 'foggingDate',
  },
  {
    Header: 'Fogging Period',
    accessor: 'foggingPeriod',
  },
  {
    Header: 'Audit Task Status',
    accessor: 'auditTaskStatus',
  },

  {
    Header: 'Audit Date',
    accessor: 'auditDate',
  },
  {
    Header: 'Audit Time',
    accessor: 'auditTime',
  },
  {
    Header: 'Auditor Name',
    accessor: 'auditorName',
  },
  {
    Header: 'Enforcement Status',
    accessor: 'enforcementStatus',
  },
  {
    Header: 'Non-compliant',
    accessor: 'nonCompliant',
  },
];

const filterData = [
  {
    type: FilterType.SEARCH,
    id: 'division',
    title: 'Division',
    values: ['Ang Mo Kio', 'Aljunied'],
  },
  {
    type: FilterType.SEARCH,
    id: 'auditorName',
    title: 'Auditor Name',
    values: ['Ages', 'Albert'],
  },
  {
    type: FilterType.SELECT,
    id: 'auditTaskStatus',
    title: 'Audit Task Status',
    values: [
      'Not created',
      'Created',
      'Rejected',
      'Completed',
      'Expired',
      'Expired; Pending Approval',
      'Expired; Closed',
    ],
  },
];

const QueryFogging = props => {
  const {
    filterQueryFoggingAction,
    getFoggingListAction,
    fontSize,
    ui: { isLoading },
  } = props;

  const [sortValue, setSortValue] = useState(defaultFilterValue.sortValue);
  const [searchType, setSearchTypeValue] = useState(defaultFilterValue.searchType);
  const [searchText, setSearchTextValue] = useState(defaultFilterValue.searchText);
  const [datePickerValue, setDatePickerValue] = useState(defaultFilterValue.datePickerValue);
  const [filterValue, setFilterValue] = useState(defaultFilterValue.filterValue);
  const filterRef = useRef(null);

  const [debounceSearchText] = useDebounce(searchText, 1000);

  useEffect(() => {
    document.title = 'NEA | Query Fogging';
    getFoggingListAction().then(() => {
      if (filterRef) filterRef.current.onClear();
    });
  }, [getFoggingListAction]);

  useEffect(() => {
    filterQueryFoggingAction({
      sortValue,
      searchType,
      searchText: debounceSearchText,
      filterValue,
      datePickerValue,
    });
  }, [debounceSearchText, searchType, sortValue, filterValue, datePickerValue, filterQueryFoggingAction]);

  return (
    <>
      <Header />
      <div className="main-content workspace__main">
        <NavBar active="Query Fogging" />
        <div className="contentWrapper">
          <div className="main-title">
            <h1>Query Fogging</h1>
          </div>
          <div className="navbar navbar-expand filterMainWrapper">
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <SearchBox
                name="barcode" // TODO: change it
                placeholder="Search by keyword"
                onChangeText={setSearchTextValue}
                searchTypes={searchData}
                value={searchText}
                onChangeSearchType={e => {
                  setSearchTypeValue(e.target.value);
                }}
              />
              <DateRangePickerSelect
                className="navbar-nav filterWrapper ml-auto"
                onChange={setDatePickerValue}
                selectData={dateSelectData}
              />
              <Filter
                ref={filterRef}
                className="navbar-nav filterWrapper"
                onChange={setFilterValue}
                data={filterData}
              />
              <Sort
                className="navbar-nav sortWrapper"
                data={columns}
                value={sortValue}
                desc={sortValue.desc}
                onChange={setSortValue}
              />
            </div>
          </div>
          <div className="tabsContainer" style={{ fontSize: `${fontSize}px` }}>
            <DataTable data={[]} columns={columns} />
          </div>
          <InPageLoading isLoading={isLoading} />
          <Footer />
        </div>
      </div>
    </>
  );
};

const mapStateToProps = ({ global, vectorInspectionReducers: { queryFogging } }, ownProps) => ({
  ...ownProps,
  ...queryFogging,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  getFoggingListAction,
  filterQueryFoggingAction,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withRouter(QueryFogging));
