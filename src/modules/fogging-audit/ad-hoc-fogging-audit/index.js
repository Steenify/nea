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
import InPageLoading from 'components/common/inPageLoading';

import { listFilterAction, adHocFoggingAuditSearchAction, defaultFilterValue } from './action';

const searchData = [
  {
    label: 'UEN',
    value: 'companyUen',
  },
  {
    label: 'Company Name',
    value: 'companyName',
  },
];

const AdHocFoggingAudit = props => {
  const {
    adHocFoggingAuditSearchAction,
    listFilterAction,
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

  useEffect(() => {
    document.title = 'NEA | Ad Hoc Fogging Audit';
    adHocFoggingAuditSearchAction().then(() => {
      if (filterRef) filterRef.current.onClear();
    });
  }, [adHocFoggingAuditSearchAction]);

  useEffect(() => {
    listFilterAction({
      sortValue,
      searchType,
      searchText: debounceSearchText,
      filterValue,
    });
  }, [debounceSearchText, searchType, sortValue, filterValue, listFilterAction]);

  const getTrProps = (state, rowInfo) => {
    if (rowInfo) {
      return {
        onClick: () => {
          history.push(`/fogging-audit/ad-hoc/detail?companyUen=${rowInfo.row._original.companyUen}`);
        },
      };
    }
    return {};
  };

  const columns = [
    {
      Header: 'UEN',
      accessor: 'companyUen',
      headerClassName: 'header-right',
      width: 200,
    },
    {
      Header: 'Company Name',
      accessor: 'companyName',
      width: 300,
    },
    {
      Header: 'Last Audit Date',
      accessor: 'lastAuditedDate',
      width: 150,
    },
    {
      Header: 'Last Audit Time',
      accessor: 'lastAuditedTime',
      width: 150,
    },
    {
      Header: 'Latest Fogging Completion Date',
      accessor: 'latestFoggingCompletionDate',
      width: 200,
    },
    {
      Header: 'Latest Upcoming Fogging Date',
      accessor: 'latestUpcomingFoggingDate',
      width: 200,
    },
    {
      Header: 'Audits in Past 12 mths',
      accessor: 'numOfAuditInPast12Months',
      width: 200,
    },
    {
      Header: 'Failed Audits in Past 12 mths',
      accessor: 'numOfAuditFailedInPast12Months',
      width: 200,
    },
  ];

  const filterData = [
    {
      type: FilterType.COMPARE,
      id: 'numOfAuditInPast12Months',
      title: 'No. of Audits in Past 12 mths',
      values: [
        {
          title: 'Less than/equal to 5',
          comparision: '<= 5',
        },
        {
          title: 'More than 5',
          comparision: '> 5',
        },
      ],
    },
    {
      type: FilterType.COMPARE,
      id: 'numOfAuditFailedInPast12Months',
      title: 'No. of Failed Audits in Past 12 mths',
      values: [
        {
          title: 'Less than/equal to 5',
          comparision: '<= 5',
        },
        {
          title: 'More than 5',
          comparision: '> 5',
        },
      ],
    },
  ];

  const selectRandom = () => {
    const randomIndex = parseInt(Math.random() % filteredList.length);
    history.push(`/fogging-audit/ad-hoc/detail?companyUen=${filteredList[randomIndex].companyUen}`);
  };

  return (
    <>
      <Header />
      <div className="main-content workspace__main">
        <NavBar active="Ad Hoc Fogging Audit" />
        <div className="contentWrapper">
          <div className="main-title">
            <h1>Ad Hoc Fogging Audit</h1>
            <button
              type="button"
              className="btn btn-pri ml-auto"
              onClick={selectRandom}
              disabled={filteredList.length === 0}>
              Select random company to audit
            </button>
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
          <div className="paddingBottom50 tabsContainer">
            <div style={{ fontSize: `${fontSize}px` }}>
              <DataTable data={filteredList} columns={columns} getTrProps={getTrProps} />
            </div>
          </div>
          <InPageLoading isLoading={isLoading} />
          <Footer />
        </div>
      </div>
    </>
  );
};

const mapStateToProps = ({ global, foggingAuditReducers: { adHocFoggingAudit } }, ownProps) => ({
  ...ownProps,
  ...adHocFoggingAudit,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  adHocFoggingAuditSearchAction,
  listFilterAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(withRouter(AdHocFoggingAudit));
