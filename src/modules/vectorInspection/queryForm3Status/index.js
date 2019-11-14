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

import { getFilterArrayOfListForKey } from 'utils';

import { queryForm3StatusFilterAction, getQueryForm3StatusAction, defaultFilterValue } from './action';

const searchData = [
  {
    label: 'Address',
    value: 'address',
  },
  {
    label: 'Inspection ID',
    value: 'inspectionId',
  },
  {
    label: 'Form ID',
    value: 'form3Id',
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
    Header: 'Date and Time Collected',
    accessor: 'breedingDateTime',
    width: 200,
  },
  {
    Header: 'RO',
    accessor: 'regionOfficeCode',
    width: 100,
  },
  {
    Header: 'Address',
    accessor: 'address',
    width: 300,
  },
  {
    Header: 'Form 3 ID',
    accessor: 'form3Id',
    width: 150,
  },
  {
    Header: 'Form 3 Status',
    accessor: 'form3Status',
    width: 150,
  },
  {
    Header: 'Last updated',
    accessor: 'lastUpdateDateTime',
    width: 200,
  },
  {
    Header: 'Case ID',
    accessor: 'caseId',
    width: 150,
  },
];

const QueryForm3Status = props => {
  const {
    getQueryForm3StatusAction,
    queryForm3StatusFilterAction,
    fontSize,
    ui: { isLoading },
    data: { filteredList, list },
  } = props;

  const [sortValue, setSortValue] = useState(defaultFilterValue.sortValue);
  const [searchType, setSearchTypeValue] = useState(defaultFilterValue.searchType);
  const [searchText, setSearchTextValue] = useState(defaultFilterValue.searchText);
  const [datePickerValue, setDatePickerValue] = useState(defaultFilterValue.datePickerValue);
  const [filterValue, setFilterValue] = useState(defaultFilterValue.filterValue);
  const filterRef = useRef(null);

  const [debounceSearchText] = useDebounce(searchText, 1000);

  useEffect(() => {
    document.title = 'NEA | Query Form 3 Status';
    getQueryForm3StatusAction().then(() => {
      if (filterRef) filterRef.current.onClear();
    });
  }, [getQueryForm3StatusAction]);

  useEffect(() => {
    queryForm3StatusFilterAction({
      sortValue,
      searchType,
      searchText: debounceSearchText,
      filterValue,
      datePickerValue,
    });
  }, [debounceSearchText, searchType, sortValue, filterValue, datePickerValue, queryForm3StatusFilterAction]);

  const filterData = [
    {
      type: FilterType.SELECT,
      id: 'regionOfficeCode',
      title: 'RO',
      values: ['CRO', 'ERO', 'WRO'],
    },
    {
      type: FilterType.SEARCH,
      id: 'form3Status',
      title: 'Status',
      values: getFilterArrayOfListForKey(list, 'form3Status'),
    },
  ];

  const getTrProps = (state, rowInfo) => {
    if (rowInfo && rowInfo.row) {
      return {
        onClick: () => {
          // history.push(`/vector-inspection/query-rodent-inspection/detail?rccId=${rowInfo.row.rccId}`);
        },
      };
    }
    return {};
  };

  return (
    <>
      <Header />
      <div className="main-content workspace__main">
        <NavBar active="Query Form 3 Status" />
        <div className="contentWrapper">
          <div className="main-title">
            <h1>Query Form 3 Status</h1>
          </div>
          <div className="navbar navbar-expand filterMainWrapper">
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <SearchBox
                placeholder="Enter keywords"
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
            <DataTable data={filteredList || []} columns={columns} getTrProps={getTrProps} />
          </div>
          <InPageLoading isLoading={isLoading} />
          <Footer />
        </div>
      </div>
    </>
  );
};

const mapStateToProps = ({ global, vectorInspectionReducers: { queryForm3Status } }, ownProps) => ({
  ...ownProps,
  ...queryForm3Status,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  queryForm3StatusFilterAction,
  getQueryForm3StatusAction,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withRouter(QueryForm3Status));
