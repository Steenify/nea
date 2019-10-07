/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable no-unused-vars */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable no-underscore-dangle */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable react/jsx-fragments */
import React, { Fragment, Component } from 'react';
import { Link, withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import ReactTable from 'react-table';
import Moment from 'moment';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import Footer from 'components/ui/footer';
import SearchBox from 'components/common/searchBox';
import Paging from 'components/common/pagination';
import CustomModal from 'components/common/modal';
import InPageLoading from 'components/common/inPageLoading';
import Slider from 'components/common/carousel';
import DropBox from 'components/common/dropbox';
import { SampleRejectReasons } from 'constants/data-list';
import {
  receiveSampleFilter,
  receiveValidateBarcode,
  resetReceiveSampleReducer,
  rejectSample,
  reacceptSample,
  acceptUrgentSample,
} from './action';

import './style.scss';

class ReceiveSample extends Component {
  constructor(props) {
    super(props);
    this.state = {
      barcodeId: '',
      actionBarcodeId: '',
      page: 0,
      pageSize: 10,
      isShowConfirmModal: false,
      isReacceptSample: false,
      isShowRejectModal: false,
      rejReasonCd: 'Others',
      rejReasonOth: '',
      rejFileList: [],
      isReviewReason: false,
      modalStep: 1,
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
      this.setState({
        barcodeId: '',
      });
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

  onAcceptSample = () => {
    const {
      acceptUrgentSampleAction,
      data: { scannedSample },
    } = this.props;
    acceptUrgentSampleAction({ barcodeId: scannedSample.barcodeId });
    this.toggleConfirmModal();
  };

  onReacceptSample = () => {
    const { actionBarcodeId } = this.state;
    const { reacceptSampleAction } = this.props;
    reacceptSampleAction({
      barcodeId: actionBarcodeId,
      rejFileList: [],
      rejReasonOth: '',
      rejReasonCd: '',
    });
    this.toggleConfirmModal();
  };

  toggleConfirmModal = data => {
    const isReacceptSample = (data && data.isReacceptSample) || false;
    const barcodeId = (data && data.barcodeId) || '';
    this.setState(prevState => ({
      isShowConfirmModal: !prevState.isShowConfirmModal,
      isReacceptSample,
      actionBarcodeId: barcodeId,
    }));
  };

  toggleReasonModal = data => {
    const isReviewReason = data.isReviewReason || false;
    const isClearData = data.isClearData || false;
    this.setState(prevState => ({
      isShowRejectModal: !prevState.isShowRejectModal,
      isReviewReason,
      rejReasonOth: isClearData ? '' : prevState.rejReasonOth,
      rejReasonCd: isClearData ? 'Others' : prevState.rejReasonCd,
      modalStep: 1,
    }));
  };

  getTrProps = (state, rowInfo, instance) => {
    const {
      data: { scannedSample },
    } = this.props;
    let className = '';
    if (rowInfo) {
      if (rowInfo.row._original.isUrgentCase) {
        className += 'bg-urgent';
      } else {
        const today = Moment();
        const sendDateTime = new Date(rowInfo.row._original.sendDateTime);
        if (today.diff(sendDateTime, 'days', true) > 2) {
          className += '';
        }
      }
      if (scannedSample && rowInfo.row.barcodeId === scannedSample.barcodeId) {
        className += ' selected';
      }
    }
    return { className };
  };

  onNextReasonModal = () => {
    const {
      data: { scannedSample },
    } = this.props;
    const { modalStep, rejReasonCd, rejReasonOth, rejFileList } = this.state;
    if (modalStep === 1) {
      this.setState({
        modalStep: 2,
      });
    } else {
      this.onRejectSample({
        ...scannedSample,
        rejReasonCd,
        rejReasonOth,
        rejFileList,
      });
      this.toggleReasonModal({ isClearData: true });
    }
  };

  renderReasonModalStep1 = () => {
    const { rejReasonOth, rejReasonCd } = this.state;
    return (
      <form>
        <div className="form-nea__checkgroup">
          {SampleRejectReasons.map((value, i) => {
            const isChecked = rejReasonCd === value;
            const isOthers = value === 'Others';
            return (
              <div
                className="form-nea__block"
                key={`reject_reason__${i.toString()}`}
              >
                <div
                  className={`nea-chkbx form-group ${isOthers ? 'mb-0' : ''}`}
                >
                  <label className="custom-chckbbox">
                    {value}
                    <input
                      className={`form-control ${isChecked ? 'checked' : ''}`}
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => this.setState({ rejReasonCd: value })}
                    />
                    <span className="checkmark" />
                  </label>
                </div>
                {isOthers && (
                  <div className="form-nea__checkgroup-ul show">
                    <div className="form-group modal-others">
                      <label className="custom-textbox">
                        <input
                          className="form-control textField modal-reason"
                          type="text"
                          placeholder="Please state reason"
                          value={rejReasonOth}
                          readOnly={!isChecked}
                          onChange={e =>
                            this.setState({ rejReasonOth: e.target.value })
                          }
                        />
                      </label>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </form>
    );
  };

  onUploadImages = files => {
    const { rejFileList } = this.state;
    const temp = [...rejFileList];
    temp.push({
      id: '',
      fileName: files[0].name,
      file: files[0],
    });
    this.setState({
      rejFileList: temp,
    });
  };

  onDeleteImage = index => {
    const { rejFileList } = this.state;
    const temp = rejFileList;
    temp.splice(index, 1);
    this.setState({
      rejFileList: temp,
    });
  };

  renderReasonModalStep2 = () => {
    const { rejFileList } = this.state;
    return (
      <form>
        <DropBox onUpload={this.onUploadImages} />
        <div className="upload-drop-zone__file mt-4 mb-4">
          <ul className="">
            {rejFileList &&
              rejFileList.map((item, index) => (
                <li
                  className=""
                  id=""
                  key={`image_upload__${index.toString()}`}
                >
                  {`${item.fileName}`}
                  <div
                    className="remove-button"
                    onClick={() => this.onDeleteImage(index)}
                  />
                </li>
              ))}
          </ul>
        </div>
      </form>
    );
  };

  toggleReviewReasonModal = data => {
    const rejReasonCd = (data && data.rejReasonCd) || '';
    const rejReasonOth = (data && data.rejReasonOth) || '';
    const rejFileList = (data && data.rejFileList) || [];
    this.setState(prevState => ({
      isShowRejectModal: !prevState.isShowRejectModal,
      isReviewReason: !prevState.isReviewReason,
      rejReasonOth,
      rejReasonCd,
      rejFileList,
    }));
  };

  renderReviewReason = () => {
    const { rejReasonCd, rejReasonOth, rejFileList } = this.state;

    return (
      <div className="is-preview-upload">
        <p>{rejReasonCd}</p>
        <p>Others: {rejReasonOth}</p>
        <Slider />
      </div>
    );
  };

  render() {
    const {
      page,
      pageSize,
      isShowConfirmModal,
      isReacceptSample,
      isShowRejectModal,
      isReviewReason,
      modalStep,
      barcodeId,
    } = this.state;
    const {
      ui: { isLoading },
      data: { filteredTaskList, scannedSample },
      fontSize,
    } = this.props;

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
        Header: 'Action',
        headerClassName: 'th-center',
        width: 300,
        Cell: cellInfo => {
          const { barcodeId, _original, senderName } = cellInfo.row;
          if (_original.rejReasonCd) {
            return (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  flex: '1',
                  flexDirection: 'column',
                }}
              >
                <Link
                  className="text-blue"
                  onClick={() => this.toggleReviewReasonModal(_original)}
                >
                  View Reason
                </Link>
                <Link
                  className="text-blue"
                  onClick={() =>
                    this.toggleConfirmModal({
                      barcodeId,
                      isReacceptSample: true,
                    })
                  }
                >
                  Re-accept
                </Link>
              </div>
            );
          }
          if (scannedSample && scannedSample.barcodeId === barcodeId) {
            if (!senderName && !_original.isUrgentCase) {
              return (
                <div style={{ width: '100%' }}>
                  <button
                    type="button"
                    className="btn btn-sec-small half-width"
                    onClick={() =>
                      this.toggleConfirmModal({
                        barcodeId,
                        isReacceptSample: false,
                      })
                    }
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
          return <div />;
        },
      },
    ];

    return (
      <Fragment>
        <Header />
        <div className="main-content workspace__main">
          <NavBar active="receive-sample" />
          <div className="contentWrapper">
            <div className="main-title">
              <h1>Receive Sample</h1>
            </div>
            <div className="navbar navbar-expand filterMainWrapper">
              <div
                className="collapse navbar-collapse"
                id="navbarSupportedContent"
              >
                <SearchBox
                  name="barcode"
                  placeholder="Scan or enter Barcode ID (Must be exact Barcode ID: i.e. ERO-A200456-20)"
                  onSubmit={this.onSubmitBarcode}
                  value={barcodeId}
                  onChangeText={text => this.setState({ barcodeId: text })}
                />
              </div>
            </div>
            <div className="main-title">
              <h3 className="d-inline-block mr-3">
                Samples Accepted: {acceptedCount}
              </h3>
              <h3 className="d-inline-block">
                Samples Rejected: {rejectedCount}
              </h3>
            </div>
            {isLoading ? (
              <InPageLoading />
            ) : (
              <div style={{ fontSize: `${fontSize}px` }}>
                <ReactTable
                  className="react__table"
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
                <div className="text-center mb-5">
                  <button type="button" className="btn btn-pri">
                    Submit
                  </button>
                </div>
              </div>
            )}
            <Footer />
            <CustomModal
              isOpen={isShowRejectModal && !isReviewReason}
              type="action-modal"
              headerTitle={modalStep === 1 ? 'Reason' : 'Image (optional)'}
              cancelTitle="Cancel"
              onCancel={() => this.toggleReasonModal({ isClearData: true })}
              confirmTitle={modalStep === 1 ? 'Next' : 'Submit'}
              onConfirm={this.onNextReasonModal}
              content={
                modalStep === 1
                  ? this.renderReasonModalStep1()
                  : this.renderReasonModalStep2()
              }
            />
            <CustomModal
              isOpen={isShowRejectModal && isReviewReason}
              type="action-modal"
              headerTitle="Reason"
              cancelTitle="Cancel"
              onCancel={() => this.toggleReviewReasonModal()}
              confirmTitle="Edit reason"
              onConfirm={this.onNextReasonModal}
              content={this.renderReviewReason()}
            />
            <CustomModal
              isOpen={isShowConfirmModal}
              headerTitle={
                isReacceptSample
                  ? 'Do you want to re-accept'
                  : 'Is this an urgent case ?'
              }
              cancelTitle="Cancel"
              onCancel={this.toggleConfirmModal}
              confirmTitle="Accept"
              onConfirm={
                isReacceptSample ? this.onReacceptSample : this.onAcceptSample
              }
            />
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
  reacceptSampleAction: reacceptSample,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withRouter(ReceiveSample));
