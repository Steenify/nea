import React, { useState, useEffect, useRef } from 'react';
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
import TabNav from 'components/ui/tabnav';
import InPageLoading from 'components/common/inPageLoading';
import CustomModal from 'components/common/modal';
import { getFilterArrayOfListForKey } from 'utils';

import ClusterLocality from 'assets/img/cluster-locality.png';

import { myWorkspaceFilterAction, myWorkspaceSearchAction, defaultFilterValue } from './action';

const searchData = [
  {
    label: 'Cluster ID',
    value: 'clusterId',
  },
  {
    label: 'Case ID',
    value: 'caseId',
  },
  {
    label: 'Cluster locality',
    value: 'clusterLocality',
  },
  {
    label: 'Residential address',
    value: 'residentialAddress',
  },
];

const MyWorkspace = props => {
  const {
    myWorkspaceSearchAction,
    myWorkspaceFilterAction,
    history,
    ui: { isLoading },
    data: { filteredList, list },
    fontSize,
  } = props;

  const [sortValue, setSortValue] = useState(defaultFilterValue.sortValue);
  const [searchType, setSearchTypeValue] = useState(defaultFilterValue.searchType);
  const [searchText, setSearchTextValue] = useState(defaultFilterValue.searchText);
  const [filterValue, setFilterValue] = useState(defaultFilterValue.filterValue);
  const filterRef = useRef(null);

  const [debounceSearchText] = useDebounce(searchText, 1000);

  const [isShowModal, setIsShowModal] = useState(false);
  const [modalData, setModalData] = useState({});

  useEffect(() => {
    document.title = 'NEA | My Workspace';
    myWorkspaceSearchAction().then(() => {
      if (filterRef) filterRef.current.onClear();
    });
  }, [myWorkspaceSearchAction]);

  useEffect(() => {
    myWorkspaceFilterAction({
      sortValue,
      searchType,
      searchText: debounceSearchText,
      filterValue,
    });
  }, [debounceSearchText, searchType, sortValue, filterValue, myWorkspaceFilterAction]);

  const getTrProps = (state, rowInfo) => {
    if (rowInfo) {
      return {
        onClick: e => {
          console.log('Row');
        },
      };
    }
    return {};
  };

  const columns = [
    {
      Header: 'Disease',
      accessor: 'caseType',
      headerClassName: 'header-right',
    },
    {
      Header: 'Cluseter ID',
      accessor: 'clusterId',
    },
    {
      Header: 'Case ID',
      accessor: 'caseId',
      width: 200,
    },
    {
      Header: 'Cluster Locality',
      accessor: 'clusterLocality',
      Cell: cellInfo => (
        <a
          className="text-blue cursor-pointer"
          onClick={e => {
            e.stopPropagation();
            setModalData({ clusterId: cellInfo.row.clusterId, clusterLocality: cellInfo.row.clusterLocality });
            setIsShowModal(true);
          }}>
          {cellInfo.row.clusterLocality}
        </a>
      ),
    },
    {
      Header: 'Residential Adrress',
      accessor: 'residentialAddress',
    },
    {
      Header: 'NEA Onset Date',
      accessor: 'neaOnsetDate',
    },
    {
      Header: 'Division',
      accessor: 'division',
    },
    {
      Header: 'Town Council',
      accessor: 'townCouncil',
    },
  ];

  const filterData = [
    {
      type: FilterType.SELECT,
      id: 'caseType',
      title: 'Case Type',
      values: getFilterArrayOfListForKey(list, 'caseType'),
    },
    {
      type: FilterType.SEARCH,
      id: 'division',
      title: 'Division',
      values: getFilterArrayOfListForKey(list, 'division'),
    },
    {
      type: FilterType.SEARCH,
      id: 'townCouncil',
      title: 'Town Council',
      values: getFilterArrayOfListForKey(list, 'townCouncil'),
    },
  ];

  const tabNavMenu = [
    'Outside Cluster (5)',
    'Without Address (5)',
    'Without Contact No. (3)',
    'Without Address & Contact No. (1)',
    'In Cluster (6)',
    'Imported Cases (2)',
  ];
  const [activeTabNav, toggleTabNav] = useState('0');

  return (
    <>
      <Header />
      <div className="main-content workspace__main">
        <NavBar active="My Workspace" />
        <div className="contentWrapper">
          <div className="main-title">
            <h1>My Workspace</h1>
          </div>
          <div className="navbar navbar-expand filterMainWrapper">
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <SearchBox
                placeholder="Enter keywords"
                onChangeText={setSearchTextValue}
                searchTypes={searchData}
                value={searchText}
                onChangeSearchType={setSearchTypeValue}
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
              <TabNav onToggleTab={toggleTabNav} activeTab={activeTabNav} menu={tabNavMenu} />
            </div>
          </nav>
          <div className="paddingBottom50 tabsContainer">
            <div style={{ fontSize: `${fontSize}px` }}>
              <DataTable data={filteredList} columns={columns} getTrProps={getTrProps} />
            </div>
          </div>
          <InPageLoading isLoading={isLoading} />
          <Footer />
          <CustomModal
            isOpen={isShowModal}
            onCancel={() => setIsShowModal(false)}
            content={
              <div className="p-4">
                <p>Cluster ID: {modalData.clusterId}</p>
                <p>Cluster Locality: {modalData.clusterLocality}</p>
                <img className="w-100" src={ClusterLocality} alt="cluster-locality" />
              </div>
            }
          />
        </div>
      </div>
    </>
  );
};

const mapStateToProps = ({ global, myWorkspaceReducers: { epiCOB1 } }, ownProps) => ({
  ...ownProps,
  ...epiCOB1,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  myWorkspaceSearchAction,
  myWorkspaceFilterAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(withRouter(MyWorkspace));
