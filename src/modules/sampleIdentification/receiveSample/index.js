/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable no-underscore-dangle */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable no-nested-ternary */
/* eslint-disable react/jsx-fragments */
import React, { Fragment, Component } from 'react';
import { Link, withRouter } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  Button,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  // Form,
  FormGroup,
  Label,
  Input,
  // FormText,
} from 'reactstrap';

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
import { ReactComponent as SearchIcon } from 'assets/svg/search.svg';
import {
  receiveSampleFilter,
  receiveValidateBarcode,
  resetReceiveSampleReducer,
  rejectSample,
  acceptUrgentSample,
} from './action';

import './style.scss';

const rejectReasons = [
  'Unofficial seal',
  'Tempered / broken seal',
  'Damaged / broken / defaced barcode',
  'Cracked vial with leakage of water',
  'Broken vial',
  'Empty with cracked / damaged vial',
];

class ReceiveSample extends Component {
  constructor(props) {
    super(props);
    this.state = {
      barcodeId: '',
      page: 0,
      pageSize: 10,
      isShowModal: false,
      selectedReasons: [],
      otherReason: '',
      isReviewReason: false,
    };
  }

  componentDidMount() {
    const { resetReceiveSampleReducerAction } = this.props;
    resetReceiveSampleReducerAction();
  }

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

  onAcceptUrgentSample = barcodeId => {
    const { acceptUrgentSampleAction } = this.props;
    const check = window.confirm('Is this an urgent case ?');
    if (check) {
      acceptUrgentSampleAction({ barcodeId });
    }
  };

  onCheckReason = reason => {
    const { selectedReasons } = this.state;
    const index = selectedReasons.indexOf(reason);
    const temp = selectedReasons;
    if (index >= 0) {
      temp.splice(index, 1);
    } else {
      temp.push(reason);
    }
    this.setState({ selectedReasons: temp });
  };

  toggleReasonModal = data => {
    const barcodeId = data.barcodeId || null;
    const isReviewReason = data.isReviewReason || false;
    const isClearData = data.isClearData || false;
    this.setState(prevState => ({
      isShowModal: !prevState.isShowModal,
      barcodeId,
      isReviewReason,
      otherReason: isClearData ? '' : prevState.otherReason,
      selectedReasons: isClearData ? [] : prevState.selectedReasons,
    }));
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
    const {
      page,
      pageSize,
      isShowModal,
      isReviewReason,
      selectedReasons,
      otherReason,
    } = this.state;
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
        width: 150,
      },
      {
        Header: 'Send Time',
        accessor: 'sendTime',
        width: 150,
      },
      {
        Header: 'RO',
        accessor: 'regionOfficeCode',
        width: 100,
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
        width: 300,
        Cell: cellInfo => {
          const { barcodeId, _original, senderName } = cellInfo.row;
          if (scannedSample && scannedSample.barcodeId === barcodeId) {
            if (!senderName && !_original.isUrgentCase) {
              return (
                <div style={{ width: '100%' }}>
                  <button
                    type="button"
                    className="btn btn-sec-small half-width"
                    onClick={() => this.onAcceptUrgentSample(barcodeId)}
                  >
                    Accept
                  </button>
                  <button
                    type="button"
                    className="btn btn-sec-small  half-width"
                    onClick={() =>
                      this.toggleReasonModal({
                        barcodeId,
                        isReviewReason: false,
                      })
                    }
                  >
                    Reject
                  </button>
                </div>
              );
            }
            return (
              <button
                type="button"
                className="btn btn-sec full-width"
                onClick={() =>
                  this.toggleReasonModal({ barcodeId, isReviewReason: false })
                }
              >
                Reject
              </button>
            );
          }
          if (_original.rejReasonCd) {
            return (
              <div>
                <Link
                  className="text-blue"
                  onClick={() =>
                    this.toggleReasonModal({ barcodeId, isReviewReason: true })
                  }
                >
                  View Reason
                </Link>
                <Link className="text-blue">Re-accept</Link>
              </div>
            );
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
                            placeholder="Scan or enter Barcode ID (Must be exact Barcode ID: i.e. ERO-A200456-20)"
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
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    width: '100%',
                  }}
                >
                  <button type="button" className="btn btn-pri">
                    Submit
                  </button>
                </div>
              </div>
            )}
            <Footer />
            <Modal
              isOpen={isShowModal && !isReviewReason}
              toggle={() => this.toggleReasonModal({ isClearData: true })}
            >
              <ModalHeader
                toggle={() => this.toggleReasonModal({ isClearData: true })}
              >
                Reason
              </ModalHeader>
              <ModalBody>
                <div className="col-md-12">
                  {rejectReasons.map((value, i) => (
                    <FormGroup check key={`reject_reason__${i}`}>
                      <Label check>
                        <Input
                          type="checkbox"
                          checked={selectedReasons.includes(value)}
                          onChange={() => this.onCheckReason(value)}
                        />
                        {value}
                      </Label>
                    </FormGroup>
                  ))}
                  <FormGroup check key={`reject_reason__other`}>
                    <Label check style={{ display: 'flex' }}>
                      <Input
                        type="checkbox"
                        checked={selectedReasons.includes('Others')}
                        onChange={() => this.onCheckReason('Others')}
                      />
                      Others :{' '}
                      <textarea
                        style={{ margin: 4 }}
                        value={otherReason}
                        onChange={e =>
                          this.setState({ otherReason: e.target.value })
                        }
                      />
                    </Label>
                  </FormGroup>
                </div>
              </ModalBody>
              <ModalFooter>
                <Button
                  color="secondary"
                  onClick={() => this.toggleReasonModal({ isClearData: true })}
                  size="lg"
                >
                  Cancel
                </Button>
                <Button
                  color="primary"
                  onClick={this.onNextReasonModal}
                  size="lg"
                >
                  Next
                </Button>
              </ModalFooter>
            </Modal>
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
  acceptUrgentSampleAction: acceptUrgentSample,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withRouter(ReceiveSample));
