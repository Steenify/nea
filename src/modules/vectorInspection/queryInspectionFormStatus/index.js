import React, { useState, useEffect, useRef } from 'react';
import { withRouter } from 'react-router-dom';
import { useDebounce } from 'use-debounce';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import Footer from 'components/ui/footer';
import Sort from 'components/common/sort';
import SearchBox from 'components/common/searchBox';
import InPageLoading from 'components/common/inPageLoading';
import BreadCrumb from 'components/ui/breadcrumb';
import { connect } from 'react-redux';
import DataTable from 'components/common/data-table';
import DateRangePickerSelect from 'components/common/dateRangPickerSelect';
import Filter, { FilterType } from 'components/common/filter';
import { getFilterArrayOfListForKey } from 'utils';
import { formQueryStatusSearch, formQueryStatusFilter, defaultFilterValue } from './action';

import './style.scss';

const searchData = [
  {
    label: 'Inspection ID',
    value: 'inspectionId',
  },
  {
    label: 'Address',
    value: 'address',
  },
];

const dateSelectData = [
  {
    label: 'Date and Time Collected',
    value: 'breedingDetectionDateTime',
  },
  {
    label: 'Submitted as at',
    value: 'receivedDateTime',
  },
];

const QueryInspectionFormStatus = props => {
  const {
    formQueryStatusSearchAction,
    formQueryStatusFilterAction,
    ui: { isLoading },
    data: { filteredTaskList, taskList },
    history,
    fontSize,
  } = props;

  const [sortValue, setSortValue] = useState(defaultFilterValue.sortValue);
  const [searchType, setSearchTypeValue] = useState(defaultFilterValue.searchType);
  const [searchText, setSearchTextValue] = useState(defaultFilterValue.searchText);
  const [datePickerValue, setDatePickerValue] = useState(defaultFilterValue.datePickerValue);
  const [filterValue, setFilterValue] = useState(defaultFilterValue.filterValue);
  const filterRef = useRef(null);

  const [debounceSearchText] = useDebounce(searchText, 1000);

  useEffect(() => {
    document.title = 'NEA | Query Inspection Form Status';
    formQueryStatusSearchAction().then(() => {
      if (filterRef) filterRef.current.onClear();
    });
  }, [formQueryStatusSearchAction]);

  useEffect(() => {
    formQueryStatusFilterAction({
      sortValue,
      searchType,
      searchText: debounceSearchText,
      datePickerValue,
      filterValue,
    });
  }, [sortValue, searchType, debounceSearchText, datePickerValue, filterValue, formQueryStatusFilterAction]);

  const filterData = [
    {
      type: FilterType.SELECT,
      id: 'regionOfficeCode',
      title: 'RO',
      values: ['CRO', 'ERO', 'WRO'],
    },
    {
      type: FilterType.SELECT,
      id: 'inspectionFormStatus',
      title: 'Status',
      values: getFilterArrayOfListForKey(taskList, 'inspectionFormStatus'),
    },
  ];

  const columns = [
    {
      Header: 'Breeding Detection',
      accessor: 'breedingDetectionDateTime',
      width: 250,
    },
    {
      Header: 'RO',
      accessor: 'regionOfficeCode',
      width: 100,
    },
    {
      Header: 'Address',
      accessor: 'address',
      width: 250,
    },
    {
      Header: 'Inspection ID',
      accessor: 'inspectionId',
      Cell: cellInfo => (
        <a
          className="text-blue cursor-pointer"
          onClick={() =>
            history.push(
              `/vector-inspection/query-inspection-form-status/detail?inspectionId=${cellInfo.row.inspectionId}`,
            )
          }>
          {cellInfo.row.inspectionId}
        </a>
      ),
      width: 250,
    },
    {
      Header: 'Inspection Form Status',
      accessor: 'inspectionStatus',
      width: 250,
    },
    {
      Header: 'Last update as at',
      accessor: 'lastUpdateDate',
      width: 200,
    },
    {
      Header: 'Form3 ID',
      accessor: 'form3Id',
      Cell: cellInfo => (
        <a
          className="text-blue cursor-pointer"
          onClick={() => history.push(`/vector-inspection/query-form3-status/detail?form3Id=${cellInfo.row.form3Id}`)}>
          {cellInfo.row.form3Id}
        </a>
      ),
      width: 250,
    },
  ];

  return (
    <>
      <Header />
      <div className="main-content workspace__main">
        <NavBar active="Query Inspection Form Status" />
        <div className="contentWrapper">
          <BreadCrumb page="Query Inspection Form Status" parent="Vector Inspection" />
          <div className="main-title">
            <h1>Query Inspection Form Status</h1>
          </div>
          <div className="navbar navbar-expand filterMainWrapper">
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <SearchBox
                name="barcode"
                placeholder="Search for"
                onChangeText={setSearchTextValue}
                searchTypes={searchData}
                value={searchText}
                onChangeSearchType={setSearchTypeValue}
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
          <div className="paddingBottom50 tabsContainer">
            <div style={{ fontSize: `${fontSize}px` }}>
              <DataTable data={filteredTaskList} columns={columns} />
            </div>
          </div>
          <InPageLoading isLoading={isLoading} />
          <Footer />
        </div>
      </div>
    </>
  );
};

const mapStateToProps = ({ global, vectorInspectionReducers: { queryInspectionFormStatus } }, ownProps) => ({
  ...ownProps,
  ...queryInspectionFormStatus,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  formQueryStatusSearchAction: formQueryStatusSearch,
  formQueryStatusFilterAction: formQueryStatusFilter,
};

export default connect(mapStateToProps, mapDispatchToProps)(withRouter(QueryInspectionFormStatus));
