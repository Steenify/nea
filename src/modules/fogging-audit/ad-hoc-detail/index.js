import React, { useState, useEffect, useRef } from 'react';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';
import queryString from 'query-string';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import Footer from 'components/ui/footer';
import BreadCrumb from 'components/ui/breadcrumb';
import Sort from 'components/common/sort';
import DataTable from 'components/common/data-table';
import TabNav from 'components/ui/tabnav';
import InPageLoading from 'components/common/inPageLoading';
import CustomModal from 'components/common/modal';
import FloatingNumber from 'components/common/floating-number';

import {
  upcomingListFilterAction,
  adHocFoggingAuditSearchAction,
  defaultFilterValue,
  pastListFilterAction,
} from './action';

const AdHocDetail = props => {
  const {
    adHocFoggingAuditSearchAction,
    upcomingListFilterAction,
    pastListFilterAction,
    history,
    location: { search },
    ui: { isLoading },
    data: { filteredUpcomingList, upcomingList, filteredPastList, pastList },
    fontSize,
  } = props;

  const { companyUen } = queryString.parse(search);

  const [sortValue, setSortValue] = useState(defaultFilterValue.sortValue);

  const [scheduleIds, setscheduleIds] = useState([]);
  const isSelectAll = scheduleIds.length > 0 && scheduleIds.length === filteredUpcomingList.length;

  const [isShowModal, setIsShowModal] = useState(false);
  const [modalData, setModalData] = useState({});

  const tabNavMenu = [`Upcoming Fogging (${filteredUpcomingList.length})`, `Past Fogging (${filteredPastList.length})`];
  const [activeTabNav, toggleTabNav] = useState('0');

  useEffect(() => {
    document.title = 'NEA | Ad Hoc Fogging Audit Detail';
    adHocFoggingAuditSearchAction({ companyUen });
  }, [companyUen, adHocFoggingAuditSearchAction]);

  useEffect(() => {
    if (activeTabNav === '0') {
      upcomingListFilterAction({
        sortValue,
      });
    } else {
      pastListFilterAction({
        sortValue,
      });
    }
  }, [activeTabNav, sortValue, upcomingListFilterAction, pastListFilterAction]);

  const downloadDetail = () => {};

  const submitAudit = () => {
    // caseClaimAction({ scheduleIdList: scheduleIds }).then(() => {
    //   history.push('/my-workspace');
    // });
    // setscheduleIds([]);
  };

  const randomSelection = () => {};

  const onCheckSample = scheduleId => {
    const index = scheduleIds.findIndex(id => id === scheduleId);
    if (index > -1) {
      scheduleIds.splice(index, 1);
    } else {
      scheduleIds.push(scheduleId);
    }
    setscheduleIds([...scheduleIds]);
  };

  const onCheckAllSample = () => {
    if (isSelectAll) {
      filteredUpcomingList.forEach(cluster => {
        const index = scheduleIds.findIndex(id => id === cluster.scheduleId);
        if (index > -1) scheduleIds.splice(index, 1);
      });
      setscheduleIds([...scheduleIds]);
    } else {
      filteredUpcomingList.forEach(cluster => {
        const index = scheduleIds.findIndex(id => id === cluster.scheduleId);
        if (index < 0) scheduleIds.push(cluster.scheduleId);
      });
      setscheduleIds([...scheduleIds]);
    }
  };

  const getTrProps = (state, rowInfo) => {
    if (rowInfo) {
      return {
        onClick: () => {
          history.push(`/fogging-audit/ad-hoc/upcoming-fogging?scheduleId=${rowInfo.row._original.shceduleId}`);
        },
      };
    }
    return {};
  };

  const upcomingColumns = [
    {
      fixed: 'left',
      width: 64,
      Cell: cellInfo => {
        const { selectable, scheduleId } = cellInfo.row._original;
        if (selectable) {
          return (
            <div style={{ textAlign: 'center' }}>
              <div className="custom-control custom-checkbox">
                <input
                  type="checkbox"
                  className="custom-control-input"
                  id={`custom_search_check__${scheduleId}`}
                  checked={scheduleIds.includes(scheduleId)}
                  onChange={() => onCheckSample(scheduleId)}
                />
                <label className="custom-control-label" htmlFor={`custom_search_check__${scheduleId}`} />
              </div>
            </div>
          );
        }
        return <></>;
      },
      // Header: () => (
      //   <div style={{ textAlign: 'center' }}>
      //     <div className="custom-control custom-checkbox">
      //       <input
      //         type="checkbox"
      //         className="custom-control-input"
      //         id="custom_search_check_all"
      //         checked={isSelectAll}
      //         onChange={() => onCheckAllSample()}
      //       />
      //       <label className="custom-control-label" htmlFor="custom_search_check_all" />
      //     </div>
      //   </div>
      // ),
    },
    {
      Header: 'Fogging Date',
      accessor: 'foggingDate',
    },
    {
      Header: 'Fogging Period',
      accessor: 'foggingPeriod',
    },
    {
      Header: 'Address',
      accessor: 'address',
    },
    {
      Header: 'RO',
      accessor: 'regionOffice',
    },
    {
      Header: 'Division',
      accessor: 'division',
    },
    {
      Header: 'Building Name',
      accessor: 'buildingName',
    },
    {
      Header: 'Premises Type',
      accessor: 'premisesType',
    },
    {
      Header: 'Source Reduction',
      accessor: 'sourceReduction',
    },
    {
      Header: 'Notification',
      accessor: 'notification',
    },
    {
      Header: 'Submitted For Audit',
      accessor: 'submittedForAudit',
    },
  ];

  const pastColumns = [
    {
      Header: 'Fogging Date',
      accessor: 'foggingDate',
    },
    {
      Header: 'Fogging Period',
      accessor: 'foggingPeriod',
    },
    {
      Header: 'Address',
      accessor: 'address',
    },
    {
      Header: 'RO',
      accessor: 'regionOffice',
    },
    {
      Header: 'Division',
      accessor: 'division',
    },
    {
      Header: 'Building Name',
      accessor: 'buildingName',
    },
    {
      Header: 'Premises Type',
      accessor: 'premisesType',
    },
    {
      Header: 'Source Reduction',
      accessor: 'sourceReduction',
    },
    {
      Header: 'Notification',
      accessor: 'notification',
    },
    {
      Header: 'Audited',
      accessor: 'audited',
    },
    {
      Header: 'Non Compliant',
      accessor: 'nonCompliant',
    },
  ];

  return (
    <>
      <Header />
      <div className="main-content workspace__main">
        <NavBar active="Ad Hoc Fogging Audit Detail" />
        <div className="contentWrapper">
          <BreadCrumb page="Inspection Form Detail" parent="Vector Inspection" />
          <div className="go-back">
            <a onClick={() => history.goBack()}>Company UEN: {companyUen}</a>
          </div>
          <nav className="tab__main">
            <div className="tabsContainer">
              <TabNav onToggleTab={toggleTabNav} activeTab={activeTabNav} menu={tabNavMenu} />
            </div>
          </nav>
          <div className="navbar navbar-expand filterMainWrapper">
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <button type="button" className="btn btn-sec ml-auto" onClick={downloadDetail}>
                Download
              </button>
              <Sort
                className="navbar-nav sortWrapper"
                data={activeTabNav === '0' ? upcomingColumns : pastColumns}
                value={sortValue}
                desc={sortValue.desc}
                onChange={setSortValue}
              />
            </div>
          </div>
          <div className="paddingBottom50 tabsContainer">
            <div className="d-flex mt-3 mb-3">
              <div className="receive__numbers">
                <FloatingNumber title="Tasks Selected:" number={scheduleIds.length} />
              </div>
              <div className="d-flex align-items-center ml-auto">
                <button type="button" className="btn btn-sec" onClick={randomSelection}>
                  Random Selection
                </button>
              </div>
              <div className="d-flex align-items-center ml-3">
                <button type="button" className="btn btn-pri" disabled={scheduleIds.length === 0} onClick={submitAudit}>
                  Submit for Audit
                </button>
              </div>
            </div>
            <div style={{ fontSize: `${fontSize}px` }}>
              <DataTable
                data={activeTabNav === '0' ? filteredUpcomingList : filteredPastList}
                columns={activeTabNav === '0' ? upcomingColumns : pastColumns}
                getTrProps={getTrProps}
              />
            </div>
          </div>
          <InPageLoading isLoading={isLoading} />
          <Footer />
          <CustomModal
            isOpen={isShowModal}
            onCancel={() => setIsShowModal(false)}
            content={
              <div className="p-4">
                {/* <p>Cluster ID: {modalData.clusterId}</p>
                <p>Cluster Locality: {modalData.clusterLocality}</p>
                <img className="w-100" src={ClusterLocality} alt="cluster-locality" /> */}
              </div>
            }
          />
        </div>
      </div>
    </>
  );
};

const mapStateToProps = ({ global, foggingAuditReducers: { adHocFoggingAuditDetail } }, ownProps) => ({
  ...ownProps,
  ...adHocFoggingAuditDetail,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  adHocFoggingAuditSearchAction,
  pastListFilterAction,
  upcomingListFilterAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(withRouter(AdHocDetail));
