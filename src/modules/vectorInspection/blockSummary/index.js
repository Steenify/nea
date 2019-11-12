import React, { Fragment, Component, useState, useEffect, useRef } from 'react';
import { withRouter } from 'react-router-dom';
import { storeData, getFilterArrayOfListForKey } from 'utils';
import { useDebounce } from 'use-debounce';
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
import { filterBlockSummaryAction, getBlockSummaryListAction, sortBlockSummaryAction } from './action';
const searchData = [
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
    label: 'Inspection Date From',
    value: 'inspectionDateFrom',
  },
  {
    label: 'Inspection Date To',
    value: 'inspectionDateTo',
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
    width: 150,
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
const defaultFilterValue = {
  searchText: '',
  searchType: 'ROAD_NAME',
  datePickerValue: null,
  filterValue: {
    regionOffice: [],
    premisesType: [],
    inspectors: [],
    divisions: [],
  },
  sortValue: {
    id: 'foggingDate',
    label: 'Fogging Date',
    desc: false,
  },
};

const BlockSummary = ({
  getBlockSummaryListAction,
  filterBlockSummaryAction,
  sortBlockSummaryAction,
  fontSize,
  ui: { isLoading },
  data: { filteredList, list },
  history,
}) => {
  const [sortValue, setSortValue] = useState(defaultFilterValue.sortValue);
  const [searchType, setSearchTypeValue] = useState(defaultFilterValue.searchType);
  const [searchText, setSearchTextValue] = useState(defaultFilterValue.searchText);
  const [filterValue, setFilterValue] = useState(defaultFilterValue.filterValue);
  const [datePickerValue, setDatePickerValue] = useState(defaultFilterValue.datePickerValue);
  const filterRef = useRef(null);
  const [debounceSearchText] = useDebounce(searchText, 1000);

  useEffect(() => {
    console.log('TCL: searchType', searchType);
    console.log('TCL: searchText', searchText);
    console.log('TCL: datePickerValue', datePickerValue);
    console.log('TCL: filterValue', filterValue);
    getBlockSummaryListAction({
      searchType,
      searchKeyword: searchText,
      inspectionDateFrom: 'string',
      inspectionDateTo: 'string',
      propertyType: 'BLOCK',
      regionOffice: 'string',
      divisions: ['string'],
      inspectors: ['string'],
      sortValue,
    });
  }, [debounceSearchText, searchType, filterValue, datePickerValue, getBlockSummaryListAction]);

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
    storeData('selectedBlock', block);
    const path =
      index === 1 ? '/vector-inspection/block-summary-landed-list' : '/vector-inspection/block-summary/block-chart';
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
      type: FilterType.SELECT,
      id: 'premisesType',
      title: 'Premise Type',
      values: getFilterArrayOfListForKey(list, 'premisesType'),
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
          <div className="tabsContainer" style={{ fontSize: `${fontSize}px` }}>
            <DataTable data={[...filteredList, ...filteredList]} columns={columns} getTrProps={getTrProps} />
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
  filterBlockSummaryAction,
  sortBlockSummaryAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(withRouter(BlockSummary));
