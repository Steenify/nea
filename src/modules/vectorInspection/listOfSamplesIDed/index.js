import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';
import { Button } from 'reactstrap';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import Breadcrumb from 'components/ui/breadcrumb';
import SearchBox from 'components/common/searchBox';
import Sort from 'components/common/sort';
import Filter, { FilterType } from 'components/common/filter';
import DataTable from 'components/common/data-table';
import InPageLoading from 'components/common/inPageLoading';
import Footer from 'components/ui/footer';
import DateRangPickerSelect from 'components/common/dateRangPickerSelect';
import CustomModal from 'components/common/modal';

import './style.scss';
import * as action from './action';

const columns = [
  {
    Header: 'Breeding Date',
    accessor: 'breedingDetectionDateTime',
  },
  {
    Header: 'RO',
    accessor: 'ro',
  },
  {
    Header: 'TC',
    accessor: 'tc',
  },
  {
    Header: 'Division',
    accessor: 'division',
  },
  {
    Header: 'Address',
    accessor: 'address',
  },
  {
    Header: 'Premises Type',
    accessor: 'premisesType',
  },
  {
    Header: 'Survey Type',
    accessor: 'surveyType',
  },
  {
    Header: 'Inspection ID',
    accessor: 'inspectionID',
  },
  {
    Header: 'Specimen Type',
    accessor: 'specimenType',
  },
  {
    Header: 'Sample ID',
    accessor: 'sampleID',
  },
  {
    Header: 'Vector?',
    accessor: 'vector',
  },
];

const filterValues = [
  {
    type: FilterType.SELECT,
    title: 'RO',
    id: 'receivedDateTime',
    values: ['CRO', 'ERO', 'WRO'],
  },
  {
    type: FilterType.SEARCH,
    title: 'TC',
    id: 'sampleStatusDesc',
    values: ['Ang Mo Kio', 'Aljunied', 'East Coast', 'Holland-Bukit Panjang', 'Jurong'],
  },
  {
    type: FilterType.SEARCH,
    title: 'Division',
    id: 'division',
    values: ['Ang Mo Kio', 'Aljunied', 'East Coast', 'Holland-Bukit Panjang', 'Jurong'],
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

const ListOfSamplesIDed = props => {
  const {
    global: {
      ui: { fontSize },
    },
    listOfSamplesIDed: {
      ui: { isLoading },
    },
  } = props;

  console.log(props);

  const [sortValue, setSortValue] = useState({
    id: 'breedingDectionDate',
    label: 'Breeding Detection',
    desc: false,
  });

  const [filterValue, setFilterValue] = useState();

  const [searchText, setSearchText] = useState('');

  const [datePickerValue, setDatePickerValue] = useState();

  const [isShowModal, setIsShowModal] = useState(false);

  const onChangeText = text => {
    setSearchText(text);
  };

  const onChangeFilter = value => {
    setFilterValue(value);
  };

  const onChangeSort = value => {
    setSortValue(value);
  };

  const onChangeDatePicker = value => {
    setDatePickerValue(value);
  };

  const toggleModal = () => setIsShowModal(!isShowModal);

  useEffect(() => {
    document.title = 'NEA | List of Samples ID-ed';
  }, []);

  return (
    <>
      <Header />

      <div className="main-content">
        <NavBar active="List of Samples ID-ed" />

        <div className="contentWrapper">
          <Breadcrumb parent="Sample Management" page="List of Samples ID-ed" />

          <div className="main-title">
            <h1>List of Samples ID-ed</h1>
          </div>

          <div className="navbar navbar-expand filterMainWrapper">
            <div className="collapse navbar-collapse">
              <SearchBox placeholder="Search by address" value={searchText} onChangeText={onChangeText} />
              <DateRangPickerSelect
                className="navbar-nav filterWrapper ml-auto"
                selectData={dateSelectData}
                onChange={onChangeDatePicker}
              />
              <Filter className="navbar-nav filterWrapper" data={filterValues} onChange={onChangeFilter} />
              <Sort
                className="navbar-nav sortWrapper"
                data={columns}
                value={sortValue}
                desc={sortValue.desc}
                onChange={onChangeSort}
              />
            </div>
          </div>

          <div className="tabsContainer" style={{ fontSize: `${fontSize}px` }}>
            <DataTable data={[]} columns={columns} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Button color="primary" outline style={{ margin: '10px' }} onClick={toggleModal}>
              No Further Action
            </Button>
            <Button color="primary" outline style={{ margin: '10px' }}>
              Create Form 3
            </Button>
          </div>

          <CustomModal
            headerTitle="Reason for not recommending to continue with enforcement"
            confirmTitle="Submit to manager"
            cancelTitle="Cancel"
            isOpen={isShowModal}
            onConfirm={toggleModal}
            onCancel={toggleModal}
            type="action-modal"
            content={
              <form className="form-group">
                <div className="row paddingBottom20">
                  <div className="col-lg-12">
                    <textarea className="textareaField" />
                  </div>
                </div>
                <div className="row">
                  <div className="col-lg-12">
                    <div className="uploadBtn">
                      <a href="#">Upload Document</a>
                    </div>
                  </div>
                </div>
              </form>
            }
          />

          <InPageLoading isLoading={isLoading} />
          <Footer />
        </div>
      </div>
    </>
  );
};

const mapStateToProps = ({ global, vectorInspectionReducers: { listOfSamplesIDed } }) => ({
  global,
  listOfSamplesIDed,
});

const mapDispatchToProps = {};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withRouter(ListOfSamplesIDed));
