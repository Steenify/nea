/* eslint-disable no-shadow */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable no-nested-ternary */
/* eslint-disable react/jsx-fragments */
import React, { Fragment, Component } from 'react';
import { withRouter } from 'react-router-dom';
import { storeData } from 'utils';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import ShowList from 'components/ui/showlist';
import Footer from 'components/ui/footer';
import Sort from 'components/common/sort';
import SearchBox from 'components/common/searchBox';
import Paging from 'components/common/pagination';
import InPageLoading from 'components/common/inPageLoading';
import { connect } from 'react-redux';
import ReactTable from 'react-table';
import { debounce } from 'lodash';
import {
  sampleTaskSearch,
  sampleTaskFilter,
  claimSampleAction,
  resetClaimTaskReducer,
} from './action';

import './style.scss';

class ClaimTask extends Component {
  constructor(props) {
    super(props);
    this.state = {
      barcodeId: '',
      page: 0,
      pageSize: 10,
      sortValue: {
        id: 'breedingDate',
        label: 'Breeding Detection',
        desc: false,
      },
      selectedRegion: 'All',
    };

    this.filterTaskList = debounce(this.filterTaskList, 500);
  }

  componentDidMount() {
    const { sampleTaskSearchAction } = this.props;
    sampleTaskSearchAction();
  }

  filterTaskList = () => {
    const { sampleTaskFilterAction } = this.props;
    const { sortValue, selectedRegion } = this.state;
    sampleTaskFilterAction({ sortValue, selectedRegion });
    this.setState({
      page: 0,
    });
  };

  onChangePageSize = event => {
    this.setState({
      pageSize: event.target.value,
    });
  };

  onSubmitBarcode = event => {
    event.preventDefault();
    const { barcodeId } = this.state;
    const { claimSampleAction } = this.props;

    if (barcodeId && barcodeId.trim()) {
      claimSampleAction({ barcodeId: barcodeId.trim() }).then(() => {
        // TODO: need to get Sample Id in order to push to detail
        this.navigateToDetail(barcodeId, barcodeId);
      });
    }
  };

  onChangePage = number => {
    this.setState({
      page: number,
    });
  };

  onChangeSort = sortValue => {
    this.setState(
      {
        sortValue,
      },
      () => {
        this.filterTaskList();
      },
    );
  };

  onSelectRegion = selectedRegion => {
    this.setState({ selectedRegion }, () => {
      this.filterTaskList();
    });
  };

  getTrProps = (state, rowInfo, instance) => {
    if (rowInfo) {
      if (rowInfo.row._original.isUrgentCase) {
        return { className: 'bg-urgent' };
      }
      if (rowInfo.row._original.isPrioritized) {
        return { className: 'bg-late' };
      }
    }
    return {};
  };

  navigateToDetail = (sampleId, barcodeId) => {
    const { resetClaimTaskReducerAction, history } = this.props;
    storeData('scanned_barcodeId', barcodeId);
    resetClaimTaskReducerAction();
    this.setState({
      barcodeId: '',
    });
    history.push(`/sample-identification/detail/${sampleId}`);
  };

  render() {
    const { page, pageSize, sortValue, selectedRegion, barcodeId } = this.state;
    const {
      ui: { isLoading },
      data: { filteredTaskList, taskList },
      fontSize,
    } = this.props;

    const allCount = taskList.length;
    const centralCount = taskList.filter(item => item.regionOfficeCode === 'CRO').length;
    const eastCount = taskList.filter(item => item.regionOfficeCode === 'ERO').length;
    const westCount = taskList.filter(item => item.regionOfficeCode === 'WRO').length;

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
        accessor: 'ro',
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
          <a
            href="#"
            className="text-blue"
            onClick={() =>
              this.navigateToDetail(cellInfo.row._original.sampleId, cellInfo.row.barcodeId)
            }
          >
            {cellInfo.row.barcodeId}
          </a>
        ),
      },
    ];

    return (
      <Fragment style={{ fontSize: `${fontSize}px` }}>
        <Header />
        <div className="main-content workspace__main">
          <NavBar active="task" />
          <div className="contentWrapper">
            <div className="main-title">
              <h1>Claim Task</h1>
            </div>
            <nav className="tab__main">
              <div className="tabsContainer">
                <ul>
                  <li
                    className={selectedRegion === 'All' ? 'active' : ''}
                    onClick={() => this.onSelectRegion('All')}
                  >
                    <a href="#">All ({allCount})</a>
                  </li>
                  <li
                    className={selectedRegion === 'CRO' ? 'active' : ''}
                    onClick={() => this.onSelectRegion('CRO')}
                  >
                    <a href="#">CRO ({centralCount})</a>
                  </li>
                  <li
                    className={selectedRegion === 'ERO' ? 'active' : ''}
                    onClick={() => this.onSelectRegion('ERO')}
                  >
                    <a href="#">ERO ({eastCount})</a>
                  </li>
                  <li
                    className={selectedRegion === 'WRO' ? 'active' : ''}
                    onClick={() => this.onSelectRegion('WRO')}
                  >
                    <a href="#">WRO ({westCount})</a>
                  </li>
                </ul>
              </div>
            </nav>
            <div className="navbar navbar-expand filterMainWrapper">
              <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <SearchBox
                  autoFocus
                  name="barcode"
                  placeholder="Please scan or enter Barcode ID"
                  value={barcodeId}
                  onSubmit={this.onSubmitBarcode}
                  onChangeText={text => this.setState({ barcodeId: text })}
                />
                <Sort
                  className="navbar-nav sortWrapper ml-auto"
                  data={columns}
                  value={sortValue}
                  desc={sortValue.desc}
                  onChange={this.onChangeSort}
                />
              </div>
            </div>
            <ShowList
              pageSize={pageSize}
              totalItems={filteredTaskList.length}
              onChangePageSize={this.onChangePageSize}
            />
            <div style={{ fontSize: `${fontSize}px` }}>
              <ReactTable
                className="react__table"
                data={filteredTaskList}
                columns={columns}
                page={page}
                pageSize={pageSize}
                showPagination={false}
                //sorted={[sortValue]}
                sortable={false}
                style={{ marginBottom: 16 }}
                getTrProps={this.getTrProps}
              />
              <Paging
                number={page}
                totalPages={filteredTaskList.length / pageSize}
                onClickPager={this.onChangePage}
              />
            </div>
            <InPageLoading isLoading={isLoading} />
            <Footer />
          </div>
        </div>
      </Fragment>
    );
  }
}

const mapStateToProps = ({ global, sampleIdentificationReducers: { claimTask } }, ownProps) => ({
  ...ownProps,
  ...claimTask,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  sampleTaskSearchAction: sampleTaskSearch,
  sampleTaskFilterAction: sampleTaskFilter,
  claimSampleAction,
  resetClaimTaskReducerAction: resetClaimTaskReducer,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withRouter(ClaimTask));
