import React, { useState, useEffect, useRef } from 'react';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';
import { useDebounce } from 'use-debounce';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import Breadcrumb from 'components/ui/breadcrumb';
import SearchBox from 'components/common/searchBox';
import Sort from 'components/common/sort';
import Filter, { FilterType } from 'components/common/filter';
import DataTable from 'components/common/data-table';
import InPageLoading from 'components/common/inPageLoading';
import Footer from 'components/ui/footer';

import './style.scss';

import { getTrackListingAction, getTrackListingFilterAction, defaultFilterValue } from './action';

const searchData = [
  {
    label: 'Inspection ID',
    value: 'inspectionId',
  },
  {
    label: 'Barcode ID',
    value: 'barcodeId',
  },
  {
    label: 'Sample ID',
    value: 'sampleId',
  },
  {
    label: 'RO Officer',
    value: 'roOfficer',
  },
];

const columns = [
  {
    Header: 'Breeding Detection',
    accessor: 'breedingDetectionDateTime',
  },
  {
    Header: 'Inspection ID',
    accessor: 'inspectionId',
  },
  {
    Header: 'Barcode ID',
    accessor: 'barcodeId',
    Cell: cellInfo => (
      <a href="#" className="text-blue" onClick={() => this.navigateToDetail(cellInfo.row.barcodeId)}>
        {cellInfo.row.barcodeId}
      </a>
    ),
  },
  {
    Header: 'Sample ID',
    accessor: 'sampleId',
  },
  {
    Header: 'Deposited by',
    accessor: 'depositorName',
  },
  {
    Header: 'Sender Name',
    accessor: 'senderName',
  },
  {
    Header: 'Sent as at',
    accessor: 'sendDateTime',
  },
  {
    Header: 'Received by EHI as at',
    accessor: 'receivedDateTime',
  },
  {
    Header: 'Identification Status',
    accessor: 'sampleStatusDesc',
  },
];

const filterData = [
  {
    type: FilterType.SELECT,
    title: 'Sample Status',
    id: 'receivedDateTime',
    values: [
      'Collected by Officer',
      'Deposited by Officer',
      'Rejected by Sender',
      'Sent to EHI',
      'Received by EHI',
      'Rejected by EHI',
    ],
  },
  {
    type: FilterType.SELECT,
    title: 'Identification Status',
    id: 'sampleStatusDesc',
    values: ['ID Pending', 'ID Completed'],
  },
];

const TrackSampleStatus = props => {
  const {
    getTrackListingAction,
    getTrackListingFilterAction,
    global: {
      ui: { fontSize },
    },
    trackStatus: {
      ui: { isLoading },
      data: { filteredSamples },
    },
  } = props;

  const [sortValue, setSortValue] = useState(defaultFilterValue.sortValue);
  const [searchType, setSearchTypeValue] = useState(defaultFilterValue.searchType);
  const [searchText, setSearchTextValue] = useState(defaultFilterValue.searchText);
  const [filterValue, setFilterValue] = useState(defaultFilterValue.filterValue);
  const filterRef = useRef(null);

  const [debounceSearchText] = useDebounce(searchText, 1000);

  useEffect(() => {
    document.title = 'NEA | Track Sample Status';
    getTrackListingAction({
      startDate: 'string',
      endDate: 'string',
    }).then(() => {
      if (filterRef) filterRef.current.onClear();
    });
  }, [getTrackListingAction]);

  useEffect(() => {
    getTrackListingFilterAction({
      sortValue,
      searchType,
      debounceSearchText,
      filterValue,
    });
  }, [debounceSearchText, searchType, sortValue, filterValue, getTrackListingFilterAction]);

  return (
    <>
      <Header />

      <div className="main-content">
        <NavBar active="Track Sample Status" />

        <div className="contentWrapper">
          <Breadcrumb parent="Sample Management" page="Track Sample Status" />

          <div className="main-title">
            <h1>Track Sample Status</h1>
          </div>

          <div className="navbar navbar-expand filterMainWrapper">
            <div className="collapse navbar-collapse">
              <SearchBox
                placeholder="Search by keyword"
                searchTypes={searchData}
                value={searchText}
                onChangeText={setSearchTextValue}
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
            <DataTable data={filteredSamples} columns={columns} />
          </div>
          <InPageLoading isLoading={isLoading} />
          <Footer />
        </div>
      </div>
    </>
  );
};

const mapStateToProps = ({ global, vectorInspectionReducers: { trackStatus } }) => ({
  global,
  trackStatus,
});

const mapDispatchToProps = {
  getTrackListingAction,
  getTrackListingFilterAction,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withRouter(TrackSampleStatus));
