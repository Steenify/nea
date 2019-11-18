/* eslint-disable no-nested-ternary */
/* eslint-disable react/jsx-fragments */
import React, { Fragment, Component, useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { connect } from 'react-redux';
import ReactTable from 'react-table';
import { debounce, difference } from 'lodash';
import { Button, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap';
import { useDebounce } from 'use-debounce';
import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import ShowList from 'components/common/showlist';
import Footer from 'components/ui/footer';
import Sort from 'components/common/sort';
import Paging from 'components/common/pagination';
import InPageLoading from 'components/common/inPageLoading';
import AuditTaskFilter from 'components/common/audit-task-filter';
import DataTable from 'components/common/data-table';
import Filter, { FilterType } from 'components/common/filter';
import SearchBox from 'components/common/searchBox';
import { toast } from 'react-toastify';

import { ReactComponent as SearchIcon } from 'assets/svg/search.svg';
import { commonPoolSearch, commonPoolFilter, commonPoolClaim, hideClaimModal } from './action';

import './style.scss';
import { getFilterArrayOfListForKey } from 'utils';

const searchData = [
  {
    label: 'Task ID',
    value: 'vcs2CaseId',
  },
  {
    label: 'Address',
    value: 'roadName',
  },
];

const defaultFilterValue = {
  searchText: '',
  searchType: 'vcs2CaseId',
  datePickerValue: {},
  filterValue: {
    regionOffice: [],
    premisesType: [],
    inspectors: [],
    divisions: [],
  },
  sortValue: {
    id: 'inspectionDateFrom',
    label: 'Inspection Date From',
    desc: false,
  },
};

const ClaimTask = ({
  commonPoolSearchAction,
  commonPoolClaimAction,
  commonPoolFilterAction,
  hideClaimModalAction,
  ui: { isLoading, showClaimModal },
  data: { filteredTaskList, claimFailedTasks, taskList },
  fontSize,
}) => {
  const [sortValue, setSortValue] = useState(defaultFilterValue.sortValue);
  const [searchType, setSearchTypeValue] = useState(defaultFilterValue.searchType);
  const [searchText, setSearchTextValue] = useState(defaultFilterValue.searchText);
  const [filterValue, setFilterValue] = useState(defaultFilterValue.filterValue);
  const [selectedTask, setSelectedTasks] = useState([]);
  const [isSelectingAllTask, setIsSelectingAllTask] = useState([0]);
  const filterRef = useRef(null);
  const [debounceSearchText] = useDebounce(searchText, 1000);

  useEffect(() => {
    document.title = 'NEA | Claim Task';
    commonPoolSearchAction().then(() => {
      if (filterRef) filterRef.current.onClear();
    });
  }, [commonPoolSearchAction]);

  useEffect(() => {
    commonPoolFilterAction({ sortValue, searchText, searchType, filterValue });
  }, [debounceSearchText, searchText, searchType, filterValue, commonPoolFilterAction]);

  const columns = [
    {
      width: 64,
      Cell: cellInfo => (
        <div style={{ textAlign: 'center' }}>
          <input
            type="checkbox"
            className="checkbox"
            checked={selectedTask.includes(cellInfo.row.vcs2CaseId)}
            onChange={() => onCheckTaskId(cellInfo.row.vcs2CaseId)}
          />
        </div>
      ),
      Header: () => {
        return (
          <input
            type="checkbox"
            className="checkbox"
            checked={doubleCheckSelectingAll === 1}
            onChange={() => onCheckAllTask()}
          />
        );
      },
    },
    {
      Header: 'Premise',
      accessor: 'premise',
    },
    {
      Header: 'Division',
      accessor: 'divisionCd',
    },
    {
      Header: 'Task ID',
      accessor: 'vcs2CaseId',
      Cell: cellInfo => (
        <Link className="text-blue" to={`/gravitrap-audit/task/${cellInfo.row.vcs2CaseId}`}>
          {cellInfo.row.vcs2CaseId}
        </Link>
      ),
      width: 150,
    },
    {
      Header: 'Address',
      accessor: 'roadName',
      width: 200,
    },
    {
      Header: 'Trap Code',
      accessor: 'trapCd',
    },
    {
      Header: 'Eweek',
      accessor: 'eweek',
    },
    {
      Header: 'Sample Bottles',
      accessor: 'analystBottleCnt',
    },
    {
      Header: 'Specimen',
      accessor: 'analystSpecimentCnt',
    },
  ];
  const filterData = [
    {
      type: FilterType.SEARCH,
      id: 'premise',
      title: 'Premise',
      values: getFilterArrayOfListForKey(taskList, 'premise'),
    },
    {
      type: FilterType.SEARCH,
      id: 'divisionCd',
      title: 'Division',
      values: getFilterArrayOfListForKey(taskList, 'divisionCd'),
    },
  ];

  const onCheckTaskId = taskId => {
    const tasks = new Set(selectedTask);
    if (tasks.has(taskId)) {
      tasks.delete(taskId);
    } else {
      tasks.add(taskId);
    }
    setSelectedTasks(Array.from(tasks));
    setIsSelectingAllTask(checkSelectAll(tasks, filteredTaskList));
  };

  const onCheckAllTask = () => {
    const setTasks = new Set(selectedTask);
    if (isSelectingAllTask === 1) {
      filteredTaskList.forEach(e => {
        setTasks.delete(e.vcs2CaseId);
      });
      setSelectedTasks(Array.from(setTasks));
      setIsSelectingAllTask(0);
    } else {
      filteredTaskList.forEach(e => {
        setTasks.add(e.vcs2CaseId);
      });
      setSelectedTasks(Array.from(setTasks));
      setIsSelectingAllTask(1);
    }
  };

  const onClaimTasks = () => {
    if (selectedTask.length === 0) {
      toast.error('Please select any tasks first.');
    } else {
      commonPoolClaimAction(selectedTask);
    }
  };

  const checkSelectAll = (selectedTaskInput, tasks) => {
    if (selectedTaskInput.length === 0) {
      return 0;
    }
    const selectedArray = Array.from(selectedTaskInput).sort();
    const array = Array.from(tasks.map(item => item.vcs2CaseId)).sort();
    return difference(array, selectedArray).length === 0 ? 1 : 0;
  };

  let doubleCheckSelectingAll = checkSelectAll(selectedTask, filteredTaskList);
  doubleCheckSelectingAll =
    doubleCheckSelectingAll === isSelectingAllTask ? isSelectingAllTask : doubleCheckSelectingAll;

  return (
    <Fragment>
      <Header />
      <div className="main-content workspace__main">
        <NavBar active={'Claim Task'} />
        <div className="contentWrapper">
          <div className="main-title">
            <h1>My Workspace</h1>
          </div>

          <div className="navbar navbar-expand filterMainWrapper">
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <SearchBox
                name="barcode" // TODO: change it
                placeholder="Search by keyword"
                onChangeText={setSearchTextValue}
                searchTypes={searchData}
                value={searchText}
                onChangeSearchType={e => setSearchTypeValue(e.target.value)}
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
            <DataTable data={filteredTaskList} columns={columns} title={'List'} />
            <div className="workspace__claim_button_container">
              <Button className="claimButton" outline size="lg" color="primary" onClick={onClaimTasks}>
                Claim Tasks
              </Button>
            </div>
          </div>
          <InPageLoading isLoading={isLoading} />
          <Footer />
        </div>
        <Modal isOpen={showClaimModal} toggle={hideClaimModalAction}>
          <ModalHeader toggle={hideClaimModalAction}>Claim Result</ModalHeader>
          <ModalBody>
            {claimFailedTasks.length === 0 ? (
              'Successfully claimed selected tasks'
            ) : (
              <div>
                Some tasks are failed to claim:
                <ul>
                  {claimFailedTasks.map((task, index) => (
                    <li key={`failed_task__${index}`}>
                      - {task.taskId} : {task.message}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </ModalBody>
          <ModalFooter>
            <Button color="primary" size="lg" onClick={hideClaimModalAction}>
              Close
            </Button>
          </ModalFooter>
        </Modal>
      </div>
    </Fragment>
  );
};

const mapStateToProps = ({ global, gravitrapAuditReducers: { claimTask } }, ownProps) => ({
  ...ownProps,
  ...claimTask,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  commonPoolSearchAction: commonPoolSearch,
  commonPoolFilterAction: commonPoolFilter,
  commonPoolClaimAction: commonPoolClaim,
  hideClaimModalAction: hideClaimModal,
};

export default connect(mapStateToProps, mapDispatchToProps)(ClaimTask);
