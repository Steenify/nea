import React, { useState } from 'react';

import Header from 'components/ui/header';
import NavBar from 'components/ui/navbar';
import Breadcrumb from 'components/ui/breadcrumb';
import SearchBox from 'components/common/searchBox';
import Sort from 'components/common/sort';
import Filter, { FilterType } from 'components/common/filter';
import DataTable from 'components/common/data-table';
import Footer from 'components/ui/footer';

import './style.scss';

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
    accessor: 'breedingDectionDate',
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
    accessor: 'depositedBy',
  },
  {
    Header: 'Sender Name',
    accessor: 'senderName',
  },
  {
    Header: 'Sent as at',
    accessor: 'sentAsAt',
  },
  {
    Header: 'Received by EHI as at',
    accessor: 'receivedByEHIAsAt',
  },
  {
    Header: 'Identification Status',
    accessor: 'identificationStatus',
  },
];

const data = [
  {
    type: FilterType.SELECT,
    id: 'regions',
    title: 'RO',
    values: ['CRO', 'ERO', 'WRO'],
  },
  {
    type: FilterType.SEARCH,
    id: 'officerNames',
    title: 'Officer Name',
    values: ['Sending to EHI', 'Received by EHI', 'Pending Identification', 'Identified', 'Rejected'],
  },
  {
    type: FilterType.SEARCH,
    id: 'labAnalystNames',
    title: 'Lab Analyst Name',
    values: ['Sending to EHI', 'Received by EHI', 'Pending Identification', 'Identified', 'Rejected'],
  },
  {
    type: FilterType.SELECT,
    id: 'statuses',
    title: 'Status',
    values: ['Sending to EHI', 'Received by EHI', 'Pending Identification', 'Identified', 'Rejected'],
  },
];

const TrackSampleStatus = () => {
  const [filterValue, setFilterValue] = useState();

  const [sortValue, setSortValue] = useState({
    id: 'breedingDectionDate',
    label: 'Breeding Detection',
    desc: false,
  });

  const onChangeFilter = async data => {
    await setFilterValue(data);

    console.log(filterValue);
  };

  const onChangeSort = value => {
    setSortValue(value);
  };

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
              <SearchBox placeholder="Search by keyword" searchTypes={searchData} />
              <Filter className="navbar-nav filterWrapper" data={data} onChange={onChangeFilter} />
              <Sort
                className="navbar-nav sortWrapper"
                data={columns}
                value={sortValue}
                desc={sortValue.desc}
                onChange={onChangeSort}
              />
            </div>
          </div>
          <div>
            <DataTable data={[]} columns={columns} />
          </div>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default TrackSampleStatus;
