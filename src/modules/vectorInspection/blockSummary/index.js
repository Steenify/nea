import React, { Fragment, Component, useState, useEffect, useRef } from 'react';
import { withRouter, Redirect } from 'react-router-dom';
import { storeData, getFilterArrayOfListForKey, dateStringFromDate, dateFromString, dateFormatString } from 'utils';
import { useDebounce } from 'use-debounce';
import Header from 'components/ui/header';
import TabNav from 'components/ui/tabnav';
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
import moment from 'moment';
import { getBlockSummaryListAction, sortBlockSummaryAction } from './action';
const searchDataDefault = [
  {
    label: 'Road Name',
    value: 'ROAD_NAME',
  },
  {
    label: 'Postal Code',
    value: 'POSTAL_CODE',
  },
];

const dateSelectData = [
  {
    label: 'Inspection Date',
    value: 'inspectionDateFrom',
  },
];

const columns = [
  {
    Header: 'Inspection Date From',
    accessor: 'inspectionDateFrom',
    width: 150,
  },
  {
    Header: 'Inspection Date To',
    accessor: 'inspectionDateTo',
    width: 150,
  },
  {
    Header: 'Road name',
    accessor: 'roadName',
    width: 200,
  },
  {
    Header: 'Block',
    accessor: 'blockHouseNo',
    width: 100,
  },
  {
    Header: 'Postal Code',
    accessor: 'postalCode',
    width: 150,
  },
  {
    Header: 'Premise Type',
    accessor: 'premisesType',
  },
  {
    Header: 'RO',
    accessor: 'regionOffice',
    width: 100,
  },

  {
    Header: 'Division',
    accessor: 'division',
    width: 200,
  },
  {
    Header: 'Officer Name',
    accessor: 'inspector',
  },
];

const sortDefaultValue = {
  id: 'inspectionDateFrom',
  label: 'Inspection Date From',
  desc: false,
};

const BlockSummary = ({
  getBlockSummaryListAction,
  sortBlockSummaryAction,
  fontSize,
  ui: { isLoading },
  data: { filteredList = [], list = [] },
  history,
  location: { state },
}) => {
  const defaultValue = {
    searchText: '',
    searchType: 'ROAD_NAME',
    datePickerValue: {},
    filterValue: {
      regionOffice: [],
      inspectors: [],
      divisions: [],
    },
  };

  const { searchTextDefault, searchTypeDefault, datePickerDefaultValue, filterDefaultValue, premiseType } =
    state?.defaultValue || {};
  const searchData = searchDataDefault.sort(a => (a.value === searchTypeDefault ? -1 : 1));
  const [sortValue, setSortValue] = useState(sortDefaultValue);
  const [searchType, setSearchTypeValue] = useState(searchTypeDefault);
  const [searchText, setSearchTextValue] = useState(searchTextDefault);
  const [filterValue, setFilterValue] = useState(filterDefaultValue);
  const [datePickerValue, setDatePickerValue] = useState({
    startDate: moment(datePickerDefaultValue?.startDateValueOf) || fromDateDefault,
    endDate: moment(datePickerDefaultValue?.endDateValueOf) || toDateDefault,
  });
  const [activeTab, setActiveTab] = useState(premiseType === 'BLOCK' ? '0' : '1');
  const filterRef = useRef(null);
  const [debounceSearchText] = useDebounce(searchText, 1000);

  const fromDateDefault = moment().add(-30, 'days');
  const toDateDefault = moment();

  useEffect(() => {
    console.log('TCL: searchType', searchType);
    console.log('TCL: searchText', searchText);
    console.log('TCL: datePickerValue', datePickerValue);
    console.log('TCL: filterValue', filterValue);

    const searchTextParam =
      searchText === ''
        ? {}
        : {
            searchType,
            searchKeyword: searchText,
          };
    getBlockSummaryListAction(
      {
        ...searchTextParam,
        inspectionDateFrom: dateStringFromDate(datePickerValue?.startDate || fromDateDefault),
        inspectionDateTo: dateStringFromDate(datePickerValue?.endDate || toDateDefault),
        propertyType: activeTab === '1' ? 'LANDED' : 'BLOCK',
        // regionOffice: 'CRO',
        // divisions: [],
        // inspectors: [],
      },
      sortValue,
    );
  }, [debounceSearchText, searchType, filterValue, datePickerValue, getBlockSummaryListAction, activeTab]);

  useEffect(() => {
    sortBlockSummaryAction(sortValue);
  }, [sortValue]);

  const getTrProps = (state, rowInfo, instance) => {
    return {
      onClick: debounce(() => onRowClick(rowInfo), 500),
    };
  };

  const onRowClick = rowInfo => {
    const block = rowInfo?.original;
    const index = rowInfo?.index || 0;
    if (!block) return;
    // storeData('selectedBlock', block);
    const path =
      activeTab === '0'
        ? '/vector-inspection/block-summary/block-chart'
        : '/vector-inspection/block-summary/landed-detail';
    history.push(path, { block });
  };

  const filterData = [
    {
      type: FilterType.SELECT,
      id: 'regionOffice',
      title: 'RO',
      values: getFilterArrayOfListForKey(list, 'regionOffice'),
    },
    {
      type: FilterType.SEARCH,
      id: 'inspectors',
      title: 'inspector',
      values: getFilterArrayOfListForKey(list, 'inspector'),
    },
    {
      type: FilterType.SEARCH,
      id: 'divisions',
      title: 'Division',
      values: getFilterArrayOfListForKey(list, 'division'),
    },
  ];

  const tabNavMenu = ['Block', 'Landed'];

  const tableTitle = `Inspection date: ${dateStringFromDate(
    datePickerValue?.startDate || fromDateDefault,
  )} to ${dateStringFromDate(datePickerValue?.endDate || toDateDefault)}`;

  if (!premiseType) {
    return <Redirect to={'/vector-inspection/block-summary/search'} />;
  }

  return (
    <Fragment>
      <Header />
      <div className="main-content workspace__main">
        <NavBar active={'Block Summary'} />
        <div className="contentWrapper">
          <div className="main-title">
            <h1>Block Summary</h1>
          </div>
          <div className="navbar navbar-expand filterMainWrapper">
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <SearchBox
                name="barcode" // TODO: change it
                placeholder="Search by keyword"
                onChangeText={setSearchTextValue}
                searchTypes={searchData}
                value={searchText}
                onChangeSearchType={e => setSearchTypeValue(e.target.value)}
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
          <nav className="tab__main">
            <div className="tabsContainer">
              <TabNav onToggleTab={setActiveTab} activeTab={activeTab} menu={tabNavMenu} />
            </div>
          </nav>
          <div className="tabsContainer" style={{ fontSize: `${fontSize}px` }}>
            <DataTable data={list} columns={columns} getTrProps={getTrProps} title={tableTitle} />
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
  getBlockSummaryListAction,
  sortBlockSummaryAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(withRouter(BlockSummary));
