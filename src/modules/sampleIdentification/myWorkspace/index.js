/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable no-nested-ternary */
/* eslint-disable react/jsx-fragments */
import React, { Fragment, Component } from 'react';
import { Link, withRouter } from 'react-router-dom';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import ShowList from 'components/ui/showlist';
import Footer from 'components/ui/footer';
import Paging from 'components/common/pagination';
import InPageLoading from 'components/common/inPageLoading';
import { connect } from 'react-redux';
import ReactTable from 'react-table';
import Moment from 'moment';
import { debounce } from 'lodash';
import { sampleMyWorkspaceSearch, sampleMyWorkspaceFilter } from './action';

import './style.scss';

const columns = [
  {
    Header: 'Breeding Detection',
    accessor: 'breedingDate',
    headerClassName: 'header-right',
  },
  {
    Header: 'Received at',
    accessor: 'receivedDate',
  },
  {
    Header: 'RO',
    accessor: 'depositedBy',
    width: 200,
  },
  {
    Header: 'Officer Name',
    accessor: 'sendBy',
  },
  {
    Header: 'Barcode ID',
    accessor: 'barcodeId',
    Cell: cellInfo => (
      <Link
        className="text-blue"
        to={`/sample-identification/detail/${cellInfo.row.barcodeId}`}
      >
        {cellInfo.row.barcodeId}
      </Link>
    ),
  },
  {
    Header: 'Status',
    accessor: 'sampleStatusCd',
  },
];

class MyWorkspace extends Component {
  constructor(props) {
    super(props);
    this.state = {
      barcodeId: '',
      isShowSort: false,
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
    const { sampleMyWorkspaceSearchAction } = this.props;
    sampleMyWorkspaceSearchAction();
  }

  filterTaskList = () => {
    const { sampleMyWorkspaceFilterAction } = this.props;
    const { sortValue, selectedRegion } = this.state;
    sampleMyWorkspaceFilterAction({ sortValue, selectedRegion });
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
    const { validateBarcodeAction } = this.props;

    if (barcodeId) {
      validateBarcodeAction({ barcodeId });
    }
  };

  onChangePage = number => {
    this.setState({
      page: number,
    });
  };

  toggleSort = () => {
    this.setState(preState => ({
      isShowSort: !preState.isShowSort,
    }));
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
      if (rowInfo.row._original.isUrgentCase === 'True') {
        return {
          style: {
            background: 'rgba(255, 102, 102, 1)',
          },
        };
      }
      const today = Moment();
      const breedingDate = new Date(rowInfo.row._original.breedingDate);
      if (today.diff(breedingDate, 'days', true) > 2) {
        return {
          style: {
            background: 'rgba(255, 255, 204, 1)',
          },
        };
      }
    }
    return {};
  };

  render() {
    const { page, pageSize, barcodeId } = this.state;
    const {
      ui: { isLoading },
      data: { filteredTaskList, scannedSample },
      fontSize,
      history,
      resetClaimTaskReducerAction,
    } = this.props;

    if (scannedSample) {
      history.push(`/sample-identification/detail/${barcodeId}`);
      resetClaimTaskReducerAction();
    }

    return (
      <Fragment>
        <Header />
        <div className="main-content workspace__main">
          <NavBar active="workspace" />
          <div className="contentWrapper">
            <div className="main-title">
              <h1>My Workspace</h1>
            </div>
            <ShowList
              pageSize={pageSize}
              totalItems={filteredTaskList.length}
              onChangePageSize={this.onChangePageSize}
            />
            {isLoading ? (
              <InPageLoading />
            ) : (
              <div
                className="workspace__table"
                style={{ fontSize: `${fontSize}px` }}
              >
                <ReactTable
                  data={filteredTaskList}
                  columns={columns}
                  page={page}
                  pageSize={pageSize}
                  showPagination={false}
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
            )}
            <Footer />
          </div>
        </div>
      </Fragment>
    );
  }
}

const mapStateToProps = (
  { global, sampleIdentificationReducers: { myWorkspace } },
  ownProps,
) => ({
  ...ownProps,
  ...myWorkspace,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  sampleMyWorkspaceSearchAction: sampleMyWorkspaceSearch,
  sampleMyWorkspaceFilterAction: sampleMyWorkspaceFilter,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withRouter(MyWorkspace));
