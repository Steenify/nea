/* eslint-disable react/jsx-wrap-multilines */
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
import DateRangePickerSelect from 'components/common/dateRangPickerSelect';
import DataTable from 'components/common/data-table';
import InPageLoading from 'components/common/inPageLoading';
import CustomModal from 'components/common/modal';
import Footer from 'components/ui/footer';
import FloatingNumber from 'components/common/floating-number';

import { ReactComponent as Arrow } from 'assets/svg/arrow-receive-number.svg';

import { dateFormatString, getFilterArrayOfListForKey } from 'utils';

import './style.scss';

import { getTrackListingAction, getTrackListingFilterAction, saveUrgentAction, defaultFilterValue } from './action';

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
    value: 'depositorName',
  },
];

const dateSelectData = [
  {
    label: 'Date and Time Collected',
    value: 'breedingDetectionDateTime',
  },
];

const TrackSampleStatus = props => {
  const {
    getTrackListingAction,
    getTrackListingFilterAction,
    saveUrgentAction,
    global: {
      ui: { fontSize },
    },
    trackSampleStatus: {
      ui: { isLoading },
      data: { filteredSamples, samples, totalCollected, totalDeposited, totalSent, totalReceived },
    },
    history,
  } = props;

  const [sortValue, setSortValue] = useState(defaultFilterValue.sortValue);
  const [searchType, setSearchTypeValue] = useState(defaultFilterValue.searchType);
  const [searchText, setSearchTextValue] = useState(defaultFilterValue.searchText);
  const [filterValue, setFilterValue] = useState(defaultFilterValue.filterValue);
  const [datePickerValue, setDatePickerValue] = useState(defaultFilterValue.datePickerValue);
  const filterRef = useRef(null);

  const [debounceSearchText] = useDebounce(searchText, 1000);

  const [barcodeIds, setBarcodeIds] = useState([]);
  const isSelectAll = barcodeIds.length > 0 && barcodeIds.length === filteredSamples.length;
  const [urgentReason, setUrgentReason] = useState('');
  const [isModalOpen, toggleModal] = useState(false);

  const getSamples = () => {
    getTrackListingAction({
      startDate: datePickerValue.startDate.format(dateFormatString),
      endDate: datePickerValue.endDate.format(dateFormatString),
    }).then(() => {
      if (filterRef) filterRef.current.onClear();
    });
  };

  const saveUrgentSample = () => {
    setBarcodeIds([]);
    setUrgentReason('');
    toggleModal(false);
    saveUrgentAction({ barcodeIds, urgentReason }).then(() => {
      getSamples();
    });
  };

  useEffect(() => {
    document.title = 'NEA | Track Sample Status';
    getSamples();
  }, [datePickerValue]);

  useEffect(() => {
    getTrackListingFilterAction({
      sortValue,
      searchType,
      searchText: debounceSearchText,
      filterValue,
    });
  }, [debounceSearchText, searchType, sortValue, filterValue, getTrackListingFilterAction]);

  const getTrProps = (_, rowInfo) => {
    const props = {};
    if (rowInfo) {
      if (rowInfo.row._original.isUrgentCase) {
        props.className = 'bg-danger';
      }
      if (rowInfo.row._original.isPrioritized) {
        props.className = 'bg-warning';
      }
    }
    return props;
  };

  const onCheckSample = barcodeId => {
    const index = barcodeIds.findIndex(id => id === barcodeId);
    if (index > -1) {
      barcodeIds.splice(index, 1);
    } else {
      barcodeIds.push(barcodeId);
    }
    setBarcodeIds([...barcodeIds]);
  };

  const onCheckAllSample = () => {
    if (isSelectAll) {
      filteredSamples.forEach(sample => {
        const index = barcodeIds.findIndex(id => id === sample.barcodeId);
        if (index > -1) barcodeIds.splice(index, 1);
      });
      setBarcodeIds([...barcodeIds]);
    } else {
      filteredSamples.forEach(sample => {
        const index = barcodeIds.findIndex(id => id === sample.barcodeId);
        if (index < 0) barcodeIds.push(sample.barcodeId);
      });
      setBarcodeIds([...barcodeIds]);
    }
  };

  const columns = [
    {
      fixed: 'left',
      width: 64,
      Cell: cellInfo => (
        <div style={{ textAlign: 'center' }}>
          <div className="custom-control custom-checkbox">
            <input
              type="checkbox"
              className="custom-control-input"
              id={`custom_search_check__${cellInfo.row.barcodeId}`}
              checked={barcodeIds.includes(cellInfo.row.barcodeId)}
              onChange={() => onCheckSample(cellInfo.row.barcodeId)}
            />
            <label className="custom-control-label" htmlFor={`custom_search_check__${cellInfo.row.barcodeId}`} />
          </div>
        </div>
      ),
      Header: () => (
        <div style={{ textAlign: 'center' }}>
          <div className="custom-control custom-checkbox">
            <input
              type="checkbox"
              className="custom-control-input"
              id="custom_search_check_all"
              checked={isSelectAll}
              onChange={() => onCheckAllSample()}
            />
            <label className="custom-control-label" htmlFor="custom_search_check_all" />
          </div>
        </div>
      ),
    },
    {
      Header: 'Breeding Detection',
      accessor: 'breedingDetectionDateTime',
      width: 250,
    },
    {
      Header: 'Inspection ID',
      accessor: 'inspectionId',
      Cell: cellInfo => (
        <a
          className="text-blue"
          onClick={() =>
            history.push(
              `/vector-inspection/query-inspection-form-status/detail?inspectionId=${cellInfo.row._original.inspectionId}`,
            )
          }>
          {cellInfo.row.inspectionId}
        </a>
      ),
      width: 200,
    },
    {
      Header: 'Barcode ID',
      accessor: 'barcodeId',
      width: 200,
    },
    {
      Header: 'Sample ID',
      accessor: 'sampleId',
      width: 200,
    },
    {
      Header: 'Deposited by',
      accessor: 'depositorName',
      width: 200,
    },
    {
      Header: 'Sender Name',
      accessor: 'senderName',
      width: 200,
    },
    {
      Header: 'Sent as at',
      accessor: 'sendDateTime',
      width: 250,
    },
    {
      Header: 'Received by EHI as at',
      accessor: 'receivedDateTime',
      width: 250,
    },
    {
      Header: 'Identification Status',
      accessor: 'sampleStatusDesc',
      width: 250,
    },
  ];

  const filterData = [
    {
      type: FilterType.SELECT,
      title: 'Identification Status',
      id: 'sampleStatusDesc',
      values: getFilterArrayOfListForKey(samples, 'sampleStatusDesc'),
    },
  ];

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
                onChangeSearchType={setSearchTypeValue}
              />
              <DateRangePickerSelect
                className="navbar-nav filterWrapper ml-auto"
                onChange={setDatePickerValue}
                selectData={dateSelectData}
                data={datePickerValue}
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

          <div className="main-title">
            <div className="receive__numbers">
              <FloatingNumber title="Total Sample Collected" number={totalCollected} />
              <Arrow className="receive__arrow" />
              <FloatingNumber title="Total Sample Deposited" number={totalDeposited} />
              <Arrow className="receive__arrow" />
              <FloatingNumber title="Collected by Sender" number={totalSent} />
              <Arrow className="receive__arrow" />
              <FloatingNumber title="Received by EHI" number={totalReceived} />
            </div>
          </div>

          <div className="tabsContainer" style={{ fontSize: `${fontSize}px` }}>
            {barcodeIds.length > 0 && (
              <div className="d-flex mt-3 mb-3">
                <div className="receive__numbers">
                  <FloatingNumber title="Samples Selected:" number={barcodeIds.length} />
                </div>
                <div className="d-flex align-items-center ml-auto">
                  <button type="button" className="btn btn-pri" onClick={() => toggleModal(true)}>
                    Urgent Sample
                  </button>
                </div>
              </div>
            )}
            <DataTable data={filteredSamples} columns={columns} getTrProps={getTrProps} />
          </div>
          <InPageLoading isLoading={isLoading} />
          <Footer />
          <CustomModal
            isOpen={isModalOpen}
            type="action-modal"
            headerTitle="Urgent Reason"
            cancelTitle="Cancel"
            onCancel={() => {
              toggleModal(!isModalOpen);
              setUrgentReason('');
            }}
            confirmTitle="Save"
            onConfirm={saveUrgentSample}
            content={
              <div className="form-nea__checkgroup-ul show">
                <div className="form-group modal-others">
                  <label className="custom-textbox d-block">
                    <textarea
                      className="form-control textField modal-reason"
                      type="text"
                      placeholder="Please state reason"
                      value={urgentReason}
                      onChange={e => setUrgentReason(e.target.value)}
                      rows="5"
                    />
                  </label>
                </div>
              </div>
            }
          />
        </div>
      </div>
    </>
  );
};

const mapStateToProps = ({ global, sampleIdentificationReducers: { trackSampleStatus } }) => ({
  global,
  trackSampleStatus,
});

const mapDispatchToProps = {
  getTrackListingAction,
  getTrackListingFilterAction,
  saveUrgentAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(withRouter(TrackSampleStatus));
