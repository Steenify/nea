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
import Filter, { FilterType } from 'components/common/filter';
import InPageLoading from 'components/common/inPageLoading';

import { latestInspectionListingFilterAction, getLatestInspectionListingAction, defaultFilterValue } from './action';

const searchData = [
  {
    label: 'Road Name',
    value: 'roadName',
  },
  {
    label: 'Postal Code',
    value: 'postalCode',
  },
];

const columns = [
  {
    Header: 'Road Name',
    accessor: 'roadName',
    width: 200,
  },
  {
    Header: 'Block',
    accessor: 'block',
    width: 100,
  },
  {
    Header: 'Postal Code',
    accessor: 'postalCode',
    width: 150,
  },
  {
    Header: 'Premise Type',
    accessor: 'premiseType',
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
    width: 150,
  },
  {
    Header: 'Officer Name',
    accessor: 'officerName',
    // width: 200,
  },
];

const mockData = [
  {
    roadName: 'Ang Mo Kio Ave 5',
    block: '300',
    postalCode: '550300',
    premiseType: 'HDB',
    ro: 'CRO',
    division: 'Ang Mo Kio',
    officerName: 'John Smith Anthony Cumberbatch',
  },
];

const LatestInspection = props => {
  const {
    getLatestInspectionListingAction,
    latestInspectionListingFilterAction,
    fontSize,
    history,
    ui: { isLoading },
    data: { filteredList, list },
  } = props;

  const [sortValue, setSortValue] = useState(defaultFilterValue.sortValue);
  const [searchType, setSearchTypeValue] = useState(defaultFilterValue.searchType);
  const [searchText, setSearchTextValue] = useState(defaultFilterValue.searchText);
  const [filterValue, setFilterValue] = useState(defaultFilterValue.filterValue);
  const filterRef = useRef(null);

  const [debounceSearchText] = useDebounce(searchText, 1000);

  useEffect(() => {
    document.title = 'NEA | Latest Inspection';
    getLatestInspectionListingAction().then(() => {
      if (filterRef) filterRef.current.onClear();
    });
  }, []);

  useEffect(() => {
    console.log('====================================');
    console.log('hmmmm');
    console.log('====================================');
    latestInspectionListingFilterAction({
      sortValue,
      searchType,
      searchText,
      filterValue,
    });
  }, [debounceSearchText, searchType, sortValue, filterValue, latestInspectionListingFilterAction]);

  const filterData = [
    {
      type: FilterType.SELECT,
      id: 'regionOfficeCode',
      title: 'RO',
      values: ['CRO', 'ERO', 'WRO'],
    },
    {
      type: FilterType.SEARCH,
      id: 'officerName',
      title: 'Officer Name',
      values: Array.from(new Set(list.map(item => item.officerName))),
    },
  ];

  const getTrProps = (state, rowInfo) => {
    if (rowInfo && rowInfo.row && rowInfo.original) {
      return {
        onClick: () => {
          // history.push(`/vector-inspection/query-rodent-inspection/detail?rccId=${rowInfo.row.rccId}`);
          history.push('/vector-inspection/latest-inspection/block-chart', {
            block: rowInfo.original,
            showMoreAction: true,
          });
        },
      };
    }
    return {};
  };

  return (
    <>
      <Header />
      <div className="main-content workspace__main">
        <NavBar active="Latest Inspection" />
        <div className="contentWrapper">
          <div className="main-title">
            <h1>Latest Inspection</h1>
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
            <DataTable data={mockData || []} columns={columns} getTrProps={getTrProps} />
          </div>
          <InPageLoading isLoading={isLoading} />
          <Footer />
        </div>
      </div>
    </>
  );
};

const mapStateToProps = ({ global, vectorInspectionReducers: { latestInspectionListing } }, ownProps) => ({
  ...ownProps,
  ...latestInspectionListing,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  latestInspectionListingFilterAction,
  getLatestInspectionListingAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(withRouter(LatestInspection));
