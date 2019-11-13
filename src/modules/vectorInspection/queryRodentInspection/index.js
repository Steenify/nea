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

import { filterQueryRodentInspectionAction, getRodentInspectionListAction, defaultFilterValue } from './action';

const searchData = [
  {
    label: 'Address of premise',
    value: 'addressOfPremise',
  },
  {
    label: 'Signs of infestation',
    value: 'signsOfInfestation',
  },
  {
    label: 'Breeding habitats',
    value: 'breedingHabitats',
  },
  {
    label: 'Preventive measures',
    value: 'preventiveMeasures',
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
    Header: 'RCC ID',
    accessor: 'rccId',
    width: 100,
  },
  {
    Header: 'Inspection Date',
    accessor: 'inspectionDate',
    width: 150,
  },
  {
    Header: 'Inspection Time',
    accessor: 'inspectionTime',
    width: 150,
  },
  {
    Header: 'RO',
    accessor: 'regionOfficeCode',
    width: 100,
  },
  {
    Header: 'Division',
    accessor: 'division',
    width: 200,
  },
  {
    Header: 'Address of premise',
    accessor: 'addressOfPremise',
    width: 300,
  },
  {
    Header: 'Inspection Type',
    accessor: 'inspectionType',
    width: 150,
  },
  {
    Header: 'Premise Type',
    accessor: 'premiseType',
    width: 300,
  },
  {
    Header: 'Land Owner',
    accessor: 'landOwner',
    width: 200,
  },
  {
    Header: 'TC Inspection Type',
    accessor: 'tcInspectionType',
    width: 150,
  },
  {
    Header: 'Burrows',
    accessor: 'burrows',
    width: 150,
  },
  {
    Header: 'Signs of Infestation',
    accessor: 'signsOfInfestation',
    width: 300,
  },
  {
    Header: 'Breeding Habitats',
    accessor: 'breedingHabitats',
    width: 300,
  },
  {
    Header: 'Preventive Measures',
    accessor: 'preventiveMeasures',
    width: 300,
  },
];

const QueryRodentInspection = props => {
  const {
    getRodentInspectionListAction,
    filterQueryRodentInspectionAction,
    fontSize,
    history,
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
    document.title = 'NEA | Query Rodent Inspection';
    getRodentInspectionListAction().then(() => {
      if (filterRef) filterRef.current.onClear();
    });
  }, [getRodentInspectionListAction]);

  useEffect(() => {
    filterQueryRodentInspectionAction({
      sortValue,
      searchType,
      searchText: debounceSearchText,
      datePickerValue,
      filterValue,
    });
  }, [debounceSearchText, searchType, sortValue, filterValue, datePickerValue, filterQueryRodentInspectionAction]);

  const filterData = [
    {
      type: FilterType.SELECT,
      id: 'regionOfficeCode',
      title: 'RO',
      values: ['CRO', 'ERO', 'WRO'],
    },
    {
      type: FilterType.SEARCH,
      id: 'division',
      title: 'Division',
      values: getFilterArrayOfListForKey(list, 'division'),
    },
    {
      type: FilterType.SELECT,
      id: 'inspectionType',
      title: 'Inspection Type',
      values: getFilterArrayOfListForKey(list, 'inspectionType'),
    },
    {
      type: FilterType.SELECT,
      id: 'premiseType',
      title: 'Premise Type',
      values: getFilterArrayOfListForKey(list, 'premiseType'),
    },
    {
      type: FilterType.SEARCH,
      id: 'landOwner',
      title: 'Land Owner',
      values: getFilterArrayOfListForKey(list, 'landOwner'),
    },
    {
      type: FilterType.SELECT,
      id: 'tcInspectionType',
      title: 'TC Inspection Type',
      values: getFilterArrayOfListForKey(list, 'tcInspectionType'),
    },
    {
      type: FilterType.SELECT,
      id: 'signsOfInfestation',
      title: 'Signs of Infestation',
      values: getFilterArrayOfListForKey(list, 'signsOfInfestation'),
    },
    {
      type: FilterType.SELECT,
      id: 'breedingHabitats',
      title: 'Breeding Habitats',
      values: getFilterArrayOfListForKey(list, 'breedingHabitats'),
    },
    {
      type: FilterType.SELECT,
      id: 'preventiveMeasures',
      title: 'Preventive Measures',
      values: getFilterArrayOfListForKey(list, 'preventiveMeasures'),
    },
  ];

  const getTrProps = (state, rowInfo) => {
    if (rowInfo && rowInfo.row) {
      return {
        onClick: () => {
          history.push(`/vector-inspection/query-rodent-inspection/detail?rccId=${rowInfo.row.rccId}`);
        },
      };
    }
    return {};
  };
  return (
    <>
      <Header />
      <div className="main-content workspace__main">
        <NavBar active="Query Rodent Inspection" />
        <div className="contentWrapper">
          <div className="main-title">
            <h1>Query Rodent Inspection</h1>
          </div>
          <div className="navbar navbar-expand filterMainWrapper">
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <SearchBox
                name="barcode" // TODO: change it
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

const mapStateToProps = ({ global, vectorInspectionReducers: { queryRodentInspection } }, ownProps) => ({
  ...ownProps,
  ...queryRodentInspection,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  filterQueryRodentInspectionAction,
  getRodentInspectionListAction,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withRouter(QueryRodentInspection));
