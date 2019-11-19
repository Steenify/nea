import React, { useState, useEffect } from 'react';
import { withRouter } from 'react-router-dom';

import Header from 'components/ui/header';
import TabNav from 'components/ui/tabnav';
import NavBar from 'components/layout/navbar';
import Footer from 'components/ui/footer';
import Sort from 'components/common/sort';
import SearchBox from 'components/common/searchBox';
import BreadCrumb from 'components/ui/breadcrumb';
import InPageLoading from 'components/common/inPageLoading';
import { connect } from 'react-redux';
import DataTable from 'components/common/data-table';
import {
  sampleTaskSearch,
  sampleTaskFilter,
  claimSampleAction,
  resetClaimTaskReducer,
  defaultFilterValue,
} from './action';

import './style.scss';

const ClaimTask = props => {
  const {
    history,
    sampleTaskSearchAction,
    sampleTaskFilterAction,
    claimSampleAction,
    resetClaimTaskReducerAction,
    ui: { isLoading },
    data: { filteredTaskList, taskList },
    fontSize,
  } = props;

  const [sortValue, setSortValue] = useState(defaultFilterValue.sortValue);
  const [searchText, setSearchTextValue] = useState(defaultFilterValue.searchText);

  const [activeTabNav, setActiveTabNav] = useState('0');
  const [region, setRegion] = useState(defaultFilterValue.region);

  useEffect(() => {
    document.title = 'NEA | Claim Tasks';
    sampleTaskSearchAction();
  }, [sampleTaskSearchAction]);

  useEffect(() => {
    sampleTaskFilterAction({ sortValue, region });
  }, [sampleTaskFilterAction, sortValue, region]);

  const getTrProps = (state, rowInfo) => {
    if (rowInfo) {
      if (rowInfo.row._original.isUrgentCase) {
        return { className: 'bg-danger' };
      }
      if (rowInfo.row._original.isPrioritized) {
        return { className: 'bg-warning' };
      }
    }
    return {};
  };

  const navigateToDetail = barcodeId => {
    resetClaimTaskReducerAction();
    setSearchTextValue('');
    history.push(`/sample-identification/detail?barcodeId=${barcodeId}`);
  };

  const submitBarcode = e => {
    e.preventDefault();
    if (searchText && searchText.trim()) {
      const barcodeId = searchText.trim();
      claimSampleAction({ barcodeId }).then(() => {
        navigateToDetail(barcodeId);
      });
    }
  };

  const toggleTabNav = tab => {
    let selectedRegion = '';
    switch (tab) {
      case '1':
        selectedRegion = 'CRO';
        break;
      case '2':
        selectedRegion = 'ERO';
        break;
      case '3':
        selectedRegion = 'WRO';
        break;
      default:
        selectedRegion = '';
        break;
    }
    setActiveTabNav(tab);
    setRegion(selectedRegion);
  };

  const allCount = taskList.length;
  const centralCount = taskList.filter(item => item.regionOfficeCode === 'CRO').length;
  const eastCount = taskList.filter(item => item.regionOfficeCode === 'ERO').length;
  const westCount = taskList.filter(item => item.regionOfficeCode === 'WRO').length;
  const tabNavMenu = [`All (${allCount})`, `CRO (${centralCount})`, `ERO (${eastCount})`, `WRO (${westCount})`];

  const columns = [
    {
      Header: 'Breeding Detection',
      accessor: 'breedingDectionDate',
      headerClassName: 'header-right',
    },
    {
      Header: 'Received at',
      accessor: 'receivedDate',
    },
    {
      Header: 'RO',
      accessor: 'regionOfficeCode',
      width: 200,
    },
    {
      Header: 'Officer Name',
      accessor: 'officerName',
    },
    {
      Header: 'Barcode ID',
      accessor: 'barcodeId',
      Cell: cellInfo => (
        <a className="text-blue cursor-pointer" onClick={() => navigateToDetail(cellInfo.row.barcodeId)}>
          {cellInfo.row.barcodeId}
        </a>
      ),
    },
  ];

  return (
    <>
      <Header />
      <div className="main-content workspace__main" style={{ fontSize: `${fontSize}px` }}>
        <NavBar active="Claim Task" />
        <div className="contentWrapper">
          <BreadCrumb page="Claim Task" parent="Sample Management" />
          <div className="main-title">
            <h1>Claim Task</h1>
          </div>
          <nav className="tab__main">
            <div className="tabsContainer">
              <TabNav onToggleTab={toggleTabNav} activeTab={activeTabNav} menu={tabNavMenu} />
            </div>
          </nav>
          <div className="navbar navbar-expand filterMainWrapper">
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <SearchBox
                autoFocus
                name="barcode"
                placeholder="Please scan or enter Barcode ID"
                value={searchText}
                onSubmit={submitBarcode}
                onChangeText={setSearchTextValue}
              />
              <Sort
                className="navbar-nav sortWrapper ml-auto"
                data={columns}
                value={sortValue}
                desc={sortValue.desc}
                onChange={setSortValue}
              />
            </div>
          </div>

          <div className="paddingBottom50 tabsContainer">
            <div style={{ fontSize: `${fontSize}px` }}>
              <DataTable data={filteredTaskList} columns={columns} getTrProps={getTrProps} />
            </div>
          </div>
          <InPageLoading isLoading={isLoading} />
          <Footer />
        </div>
      </div>
    </>
  );
};

const mapStateToProps = ({ global, claimTaskReducers: { ehiAnalyst } }, ownProps) => ({
  ...ownProps,
  ...ehiAnalyst,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  sampleTaskSearchAction: sampleTaskSearch,
  sampleTaskFilterAction: sampleTaskFilter,
  claimSampleAction,
  resetClaimTaskReducerAction: resetClaimTaskReducer,
};

export default connect(mapStateToProps, mapDispatchToProps)(withRouter(ClaimTask));
