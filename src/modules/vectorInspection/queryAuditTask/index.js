import React, { useEffect, useState, useRef } from 'react';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';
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

import { filterAuditTaskAction, getAuditTaskListAction, defaultFilterValue } from './action';

const searchData = [
  {
    label: 'All',
    value: 'all',
  },
  {
    label: 'Task ID',
    value: 'taskId',
  },
  {
    label: 'Location',
    value: 'location',
  },
];

const dateSelectData = [
  {
    label: 'Inspected as at',
    value: 'inspected',
  },
  {
    label: 'Audited as at',
    value: 'audited',
  },
];

const columns = [
  {
    Header: 'Task Type',
    accessor: 'taskType',
    width: 150,
  },
  {
    Header: 'Task ID',
    accessor: 'taskId',
    width: 150,
  },
  {
    Header: 'Inspection Date',
    accessor: 'inspectionDate',
    width: 200,
  },
  {
    Header: 'Audit Date',
    accessor: 'auditDate',
    width: 200,
  },
  {
    Header: 'RO',
    accessor: 'ro',
    width: 100,
  },
  {
    Header: 'GRC',
    accessor: 'grc',
    width: 150,
  },
  {
    Header: 'Division',
    accessor: 'division',
    width: 200,
  },
  {
    Header: 'Location',
    accessor: 'location',
    width: 300,
  },
  {
    Header: 'Action Taken by Contractor',
    accessor: 'contractorAction',
    width: 200,
  },
  {
    Header: 'Audit Status',
    accessor: 'auditStatus',
    width: 150,
  },
  {
    Header: 'Burrow Count Discrepancies',
    accessor: 'burrowCount',
    width: 150,
  },
  {
    Header: "Contractor's Reply Date ",
    accessor: 'contractorReplyDate',
    width: 150,
  },
  {
    Header: 'Show Cause Status',
    accessor: 'showCauseStatus',
    width: 150,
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
    type: FilterType.SELECT,
    id: 'taskType',
    title: 'Task Type',
    values: [
      'Base - TC',
      'Base - NTC',
      'Base - Vacant',
      'Optional - CRC',
      'Optional - Bin Chute',
      'Optional - Bin Centre',
      'Feedback',
    ],
  },
  {
    type: FilterType.SELECT,
    id: 'showCauseStatus',
    title: 'Show Cause Status',
    values: ['Pending SC decision', 'Pending explanation', 'Explanation received', 'SC; closed'],
  },
  {
    type: FilterType.SELECT,
    id: 'auditStatus',
    title: 'Audit Status',
    values: ['Created', 'Rejected', 'Completed', 'Expired'],
  },
];

const QueryAuditTask = props => {
  const {
    getAuditTaskListAction,
    filterAuditTaskAction,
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
    document.title = 'NEA | Query Autdit Task';
    getAuditTaskListAction().then(() => {
      if (filterRef) filterRef.current.onClear();
    });
  }, [getAuditTaskListAction]);

  useEffect(() => {
    filterAuditTaskAction({
      sortValue,
      searchType,
      searchText: debounceSearchText,
      filterValue,
      datePickerValue,
    });
  }, [debounceSearchText, searchType, sortValue, filterValue, datePickerValue, filterAuditTaskAction]);

  return (
    <>
      <Header />
      <div className="main-content workspace__main">
        <NavBar active="Query Audit Task" />
        <div className="contentWrapper">
          <div className="main-title">
            <h1>Query Audit Tasks</h1>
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

const mapStateToProps = ({ global, vectorInspectionReducers: { queryAuditTask } }, ownProps) => ({
  ...ownProps,
  ...queryAuditTask,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  getAuditTaskListAction,
  filterAuditTaskAction,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withRouter(QueryAuditTask));
