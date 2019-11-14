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

import { filterLateSubmissionAction, getLateSubmissionListAction, defaultFilterValue } from './action';

const dateSelectData = [
  {
    label: 'Expected Date',
    value: 'expected',
  },
  {
    label: 'Submitted Date',
    value: 'submitted',
  },
];

const columns = [
  {
    Header: 'RO',
    accessor: 'regionOfficeCode',
    width: 100,
  },
  {
    Header: 'GRC',
    accessor: 'grc',
    width: 200,
  },
  {
    Header: 'Division',
    accessor: 'division',
    width: 150,
  },
  {
    Header: 'Report Type',
    accessor: 'reportType',
    width: 150,
  },
  {
    Header: 'Report File Name',
    accessor: 'reportFileName',
    width: 300,
  },
  {
    Header: 'Expected Date',
    accessor: 'expectedDate',
    width: 150,
  },
  {
    Header: 'Actual Date',
    accessor: 'actualDate',
    width: 150,
  },

  {
    Header: 'No. of days of delay',
    accessor: 'something',
    width: 150,
  },
  {
    Header: 'Show Cause Status',
    accessor: 'causeStatus',
    width: 200,
  },
];

const filterData = [
  {
    type: FilterType.SELECT,
    id: 'ro',
    title: 'RO',
    values: ['CRO', 'ERO', 'WRO'],
  },
  {
    type: FilterType.SELECT,
    id: 'reportType',
    title: 'Report Type',
    values: ['Daily Report', 'Feedback Report'],
  },
  {
    type: FilterType.SELECT,
    id: 'causeStatus',
    title: 'Show Cause Status',
    values: [
      'No lapses',
      "Pending TL's recommendation",
      'No SC; Pending Manager approval',
      'No SC; Manager approved',
      "Pending contractor's explanation",
      'Contractor replied; Pending Manager approval',
      'Contractor replied; Manager approved',
      'Contractor replied; SM approved',
    ],
  },
];

const QueryLateSubmission = props => {
  const {
    getLateSubmissionListAction,
    filterLateSubmissionAction,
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
    document.title = 'NEA | Query Late Submission';
    getLateSubmissionListAction().then(() => {
      if (filterRef) filterRef.current.onClear();
    });
  }, [getLateSubmissionListAction]);

  useEffect(() => {
    filterLateSubmissionAction({
      sortValue,
      searchType,
      searchText: debounceSearchText,
      filterValue,
      datePickerValue,
    });
  }, [debounceSearchText, searchType, sortValue, filterValue, datePickerValue, filterLateSubmissionAction]);

  return (
    <>
      <Header />
      <div className="main-content workspace__main">
        <NavBar active="Query Late Submission" />
        <div className="contentWrapper">
          <div className="main-title">
            <h1>Query Late Submission</h1>
          </div>
          <div className="navbar navbar-expand filterMainWrapper">
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <SearchBox
                name="barcode" // TODO: change it
                placeholder="Search by report file name"
                onChangeText={setSearchTextValue}
                searchTypes={[]}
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

const mapStateToProps = ({ global, vectorInspectionReducers: { queryLateSubmission } }, ownProps) => ({
  ...ownProps,
  ...queryLateSubmission,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  getLateSubmissionListAction,
  filterLateSubmissionAction,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withRouter(QueryLateSubmission));
