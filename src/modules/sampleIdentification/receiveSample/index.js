/* eslint-disable no-underscore-dangle */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable no-nested-ternary */
/* eslint-disable react/jsx-fragments */
import React, { Fragment, Component } from 'react';
import { Link, withRouter } from 'react-router-dom';
import { toast } from 'react-toastify';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import ShowList from 'components/ui/showlist';
import Footer from 'components/ui/footer';
import Sort from 'components/common/sort';
import Paging from 'components/common/pagination';
import InPageLoading from 'components/common/inPageLoading';
import { connect } from 'react-redux';
import ReactTable from 'react-table';
import Moment from 'moment';
import { debounce } from 'lodash';
import { ReactComponent as SearchIcon } from 'assets/svg/search.svg';
import {
  receiveSampleFilter,
  receiveValidateBarcode,
  resetReceiveSampleReducer,
  rejectSample,
} from './action';

import './style.scss';

class ReceiveSample extends Component {
  constructor(props) {
    super(props);
    this.state = {
      barcodeId: '',
      isShowSort: false,
      page: 0,
      pageSize: 10,
      sortValue: {
        id: 'sendDateTime',
        desc: false,
      },
    };

    this.filterTaskList = debounce(this.filterTaskList, 500);
  }

  componentDidMount() {
    const { resetReceiveSampleReducerAction } = this.props;
    resetReceiveSampleReducerAction();
  }

  filterTaskList = () => {
    const { receiveSampleFilterAction } = this.props;
    const { sortValue, selectedRegion } = this.state;
    receiveSampleFilterAction({ sortValue, selectedRegion });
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
    const { receiveValidateBarcodeAction } = this.props;

    if (barcodeId) {
      receiveValidateBarcodeAction({ barcodeId });
    }
  };

  onChangePage = number => {
    this.setState({
      page: number,
    });
  };

  onRejectSample = data => {
    const { rejectSampleAction } = this.props;
    rejectSampleAction(data);
  };

  getTrProps = (state, rowInfo, instance) => {
    const {
      data: { scannedSample },
    } = this.props;
    const result = { style: {} };
    if (rowInfo) {
      if (rowInfo.row._original.isUrgentCase) {
        result.style.background = '#FFF5F6';
      } else {
        const today = Moment();
        const sendDateTime = new Date(rowInfo.row._original.sendDateTime);
        if (today.diff(sendDateTime, 'days', true) > 2) {
          result.style.background = 'rgba(255, 255, 204, 1)';
        }
      }
      if (scannedSample && rowInfo.row.barcodeId === scannedSample.barcodeId) {
        result.style.border = '3px solid rgba(121, 121, 121, 1)';
      }
    }
    return result;
  };

  render() {
    const { page, pageSize } = this.state;
    const {
      ui: { isLoading, errorMessage },
      data: { filteredTaskList, scannedSample },
      fontSize,
    } = this.props;

    if (errorMessage) {
      toast.error(errorMessage);
    }

    const acceptedCount = filteredTaskList.filter(item => !item.rejReasonCd)
      .length;
    const rejectedCount = filteredTaskList.length - acceptedCount;

    const columns = [
      {
        Header: 'Send Date',
        accessor: 'sendDate',
      },
      {
        Header: 'Send Time',
        accessor: 'sendTime',
      },
      {
        Header: 'RO',
        accessor: 'regionOfficeCode',
      },
      {
        Header: 'Sender Name',
        accessor: 'senderName',
      },
      {
        Header: 'Contact',
        accessor: 'senderContactNo',
      },
      {
        Header: 'Barcode ID',
        accessor: 'barcodeId',
      },
      {
        Header: 'Status',
        accessor: 'sampleStatusDesc',
      },
      {
        Header: '',
        Cell: cellInfo => {
          const { barcodeId } = cellInfo.row;
          if (scannedSample && scannedSample.barcodeId === barcodeId) {
            return (
              <button
                type="button"
                className="btn btn-sec full-width"
                onClick={() =>
                  this.onRejectSample({
                    barcodeId,
                    rejReasonCd: 'Damaged / broken / defaced barcode',
                  })
                }
              >
                Reject
              </button>
            );
          }
          if (cellInfo.row._original.rejReasonCd) {
            return <Link className="text-blue">View Reason</Link>;
          }
          return <div />;
        },
      },
    ];

    return (
      <Fragment>
        <Header />
        <div className="main-content workspace__main">
          <NavBar active="task" />
          <div className="contentWrapper">
            <div className="main-title">
              <h1>Receive Sample</h1>
            </div>
            <div className="workspace__filter">
              <div className="filterWrapper">
                <div className="row">
                  <div className="col-lg-7">
                    <form
                      className="commentForm"
                      onSubmit={this.onSubmitBarcode}
                    >
                      <div className="workspace__search">
                        <div className="searchWrapper">
                          <input
                            type="text"
                            name="barcode"
                            className="searchTextfield"
                            placeholder="Please scan or enter Barcode ID"
                            onChange={e => {
                              this.setState({ barcodeId: e.target.value });
                            }}
                          />
                          <SearchIcon className="searchIcon" />
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
            <div className="row main-title">
              <div className="col-lg-2">
                <h3>Samples Accepted: {acceptedCount}</h3>
              </div>
              <div className="col-lg-2">
                <h3>Samples Rejected: {rejectedCount}</h3>
              </div>
            </div>
            {/* <ShowList
              pageSize={pageSize}
              totalItems={filteredTaskList.length}
              onChangePageSize={this.onChangePageSize}
            /> */}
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
  { global, sampleIdentificationReducers: { receiveSample } },
  ownProps,
) => ({
  ...ownProps,
  ...receiveSample,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  receiveSampleFilterAction: receiveSampleFilter,
  receiveValidateBarcodeAction: receiveValidateBarcode,
  resetReceiveSampleReducerAction: resetReceiveSampleReducer,
  rejectSampleAction: rejectSample,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withRouter(ReceiveSample));
