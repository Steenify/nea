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
import Slider from 'react-slick';
import { toast } from 'react-toastify';
import { UncontrolledDropdown, DropdownToggle, DropdownMenu, DropdownItem } from 'reactstrap';

import { ReactComponent as MeatballMenu } from 'assets/svg/meatball-menu.svg';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import Footer from 'components/ui/footer';
import SearchBox from 'components/common/searchBox';
import Paging from 'components/common/pagination';
import CustomModal from 'components/common/modal';
import BinaryImage from 'components/common/binaryImage';
import InPageLoading from 'components/common/inPageLoading';
import DropBox from 'components/common/dropbox';
import { SampleRejectReasons } from 'constants/data-list';
import {
  receiveSampleFilter,
  receiveValidateBarcode,
  resetReceiveSampleReducer,
  rejectSample,
  reacceptSample,
  acceptUrgentSample,
  getSysFileConfigurations,
  uploadRejectImage,
  deleteRejectImage,
  submitReceivedSamples,
} from './action';

import './style.scss';

class ReceiveSample extends Component {
  constructor(props) {
    super(props);
    this.state = {
      workingSample: null,
      barcodeId: '',
      page: 0,
      pageSize: 10,
      isShowConfirmModal: false,
      isReacceptSample: false,
      isShowRejectModal: false,
      rejReasonCdList: [],
      rejReasonOth: '',
      rejFileList: [],
      isReviewReason: false,
      modalStep: 1,
      uploadDisabled: false,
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

    if (barcodeId && barcodeId.trim()) {
      receiveValidateBarcodeAction({ barcodeId: barcodeId.trim() });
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
    const { workingSample } = this.state;
    const { reacceptSampleAction } = this.props;
    reacceptSampleAction({
      barcodeId: workingSample.barcodeId,
      rejFileList: [],
      rejReasonOth: '',
      rejReasonCdList: [],
    });
    this.setState({
      rejFileList: [],
      rejReasonOth: '',
      rejReasonCdList: [],
    });
    this.toggleConfirmModal();
  };

  toggleConfirmModal = data => {
    const isReacceptSample = (data && data.isReacceptSample) || false;
    const sample = (data && data.sample) || null;
    this.setState(prevState => ({
      isShowConfirmModal: !prevState.isShowConfirmModal,
      isReacceptSample,
      workingSample: sample,
    }));
  };

  toggleReasonModal = data => {
    const isReviewReason = data.isReviewReason || false;
    const isClearData = data.isClearData || false;
    const sample = data.sample || null;
    this.setState(prevState => ({
      isShowRejectModal: !prevState.isShowRejectModal,
      isReviewReason,
      rejReasonOth: isClearData ? '' : prevState.rejReasonOth,
      rejReasonCdList: isClearData ? [] : prevState.rejReasonCdList,
      rejFileList: isClearData ? [] : prevState.rejFileList,
      modalStep: 1,
      workingSample: sample,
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
      }
      if (scannedSample && rowInfo.row.barcodeId === scannedSample.barcodeId) {
        className += ' selected';
      }
    }
    return { className };
  };

  onNextReasonModal = () => {
    const { getSysFileConfigurationsAction } = this.props;
    const { modalStep, rejReasonCdList, rejReasonOth, rejFileList, workingSample } = this.state;
    if (modalStep === 1) {
      if (rejReasonCdList.length > 0 || rejReasonOth) {
        getSysFileConfigurationsAction(workingSample.sampleId).then(
          () => {
            this.setState({
              modalStep: 2,
            });
          },
          () => {
            this.setState({
              modalStep: 2,
              uploadDisabled: true,
            });
          },
        );
      } else {
        toast.error('Please select at least one reason');
      }
    } else {
      this.onRejectSample({
        ...workingSample,
        rejReasonCdList,
        rejReasonOth,
        rejFileList,
      });
      this.toggleReasonModal({ isClearData: true });
    }
  };

  onEditReason = () => {
    this.setState({
      modalStep: 1,
      isShowRejectModal: true,
      isReviewReason: false,
    });
  };

  onCheckReason = reason => {
    const { rejReasonCdList } = this.state;
    const temp = rejReasonCdList;
    const index = temp.indexOf(reason);
    if (index > -1) {
      temp.splice(index, 1);
    } else {
      temp.push(reason);
    }
    this.setState({
      rejReasonCdList: temp,
    });
  };

  renderReasonModalStep1 = () => {
    const { rejReasonOth, rejReasonCdList } = this.state;
    return (
      <form>
        <div className="form-nea__checkgroup">
          {SampleRejectReasons.map((value, i) => {
            const isChecked = rejReasonCdList.includes(value);
            const isOthers = value === 'Others';
            return (
              <div className="form-nea__block" key={`reject_reason__${i.toString()}`}>
                <div className={`nea-chkbx form-group ${isOthers ? 'mb-0' : ''}`}>
                  <label className="custom-chckbbox">
                    {value}
                    <input
                      className={`form-control ${isChecked ? 'checked' : ''}`}
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => this.onCheckReason(value)}
                    />
                    <span className="checkmark" />
                  </label>
                </div>
                {isOthers && (
                  <div className="form-nea__checkgroup-ul show">
                    <div className="form-group modal-others">
                      <label className="custom-textbox d-block">
                        <textarea
                          className="form-control textField modal-reason"
                          type="text"
                          placeholder="Please state reason"
                          value={rejReasonOth}
                          disabled={!isChecked}
                          onChange={e => this.setState({ rejReasonOth: e.target.value })}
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
    // TODO: check if send correct sample id
    const { rejFileList } = this.state;
    const {
      data: {
        fileSysConfiguration: { maxSingleFileSize },
        scannedSample: { sampleId },
      },
      uploadRejectImageAction,
    } = this.props;
    const selectedFile = files[0];
    if (selectedFile.size > maxSingleFileSize) {
      toast.error('Selected file exceed max single file size allowed');
      return;
    }
    uploadRejectImageAction(sampleId, selectedFile).then(() => {
      // TODO: Need to get file ID from store
      const temp = [...rejFileList];
      temp.push({
        fileId: '',
        fileName: selectedFile.name,
        file: selectedFile,
      });
      this.setState({
        rejFileList: temp,
      });
    });
  };

  onDownloadImage = fileId => {};

  onDeleteImage = index => {
    const { rejFileList } = this.state;
    const { deleteRejectImageAction } = this.props;
    const temp = rejFileList;

    deleteRejectImageAction(temp[index].fileId).then(() => {
      temp.splice(index, 1);
      this.setState({
        rejFileList: temp,
      });
    });
  };

  renderReasonModalStep2 = () => {
    const { rejFileList, uploadDisabled } = this.state;
    const {
      data: { fileSysConfiguration },
    } = this.props;
    let accept = '';
    if (!uploadDisabled) {
      fileSysConfiguration.allowedFileTypes.forEach(item => {
        accept += `.${item}, `;
      });
    }
    return (
      <form>
        <DropBox onUpload={this.onUploadImages} accept={accept} disabled={uploadDisabled} />
        <div className="upload-drop-zone__file mt-4 mb-4">
          <ul className="">
            {rejFileList &&
              rejFileList.map((item, index) => (
                <li className="" id="" key={`image_upload__${index.toString()}`}>
                  {`${item.fileName}`}
                  <div className="remove-button" onClick={() => this.onDeleteImage(index)} />
                </li>
              ))}
          </ul>
        </div>
      </form>
    );
  };

  toggleReviewReasonModal = data => {
    const rejReasonCdList = (data && data.rejReasonCdList) || [];
    const rejReasonOth = (data && data.rejReasonOth) || '';
    const rejFileList = (data && data.rejFileList) || [];
    this.setState(prevState => ({
      isShowRejectModal: !prevState.isShowRejectModal,
      isReviewReason: !prevState.isReviewReason,
      rejReasonOth,
      rejReasonCdList,
      rejFileList,
      workingSample: data,
    }));
  };

  renderReviewReason = () => {
    const { rejReasonCdList, rejReasonOth, rejFileList } = this.state;

    return (
      <div className="is-preview-upload">
        {rejReasonCdList &&
          rejReasonCdList.map((item, index) => {
            if (item === 'Others') {
              return <></>;
            }
            return <p key={`review_reason_${index.toString()}`}>• {item}</p>;
          })}
        {rejReasonCdList && rejReasonCdList.includes('Others') && <p>• Others: {rejReasonOth}</p>}
        <Slider dots={false} infinite={false} speed={500} slidesToScroll={1} slidesToShow={1}>
          {rejFileList.map((file, index) => (
            <div key={`review_reject_image_${index.toString()}`}>
              <BinaryImage fileId={file.fileId} />
              <p>
                {index + 1}. {file.fileName}
              </p>
            </div>
          ))}
        </Slider>
      </div>
    );
  };

  onSubmitReceivedSample = () => {
    const {
      submitReceivedSamplesAction,
      resetReceiveSampleReducerAction,
      data: { filteredTaskList },
      ui: { isSubmitted },
    } = this.props;

    if (isSubmitted) {
      resetReceiveSampleReducerAction().then(() => {
        if (this.searchBox.inputRef) this.searchBox.inputRef.focus();
      });
    } else {
      const receiveList = filteredTaskList.map(item => {
        if (item.rejReasonOth || (item.rejReasonCdList && item.rejReasonCdList.length > 0)) {
          return {
            barcodeId: item.barcodeId,
            rejReasonOth: item.rejReasonOth,
            rejReasonCdList: item.rejReasonCdList,
            rejFileList: item.rejFileList,
          };
        }
        return { barcodeId: item.barcodeId };
      });
      submitReceivedSamplesAction({ receiveList });
    }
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
      ui: { isLoading, loadingText, isSubmitted },
      data: { filteredTaskList, scannedSample },
      fontSize,
    } = this.props;

    const rejectedCount = filteredTaskList.filter(item => {
      if (isSubmitted) {
        return (
          (item.rejectReasonList && item.rejectReasonList.length > 0) || item.rejectReasonOther
        );
      }
      return (item.rejReasonCdList && item.rejReasonCdList.length > 0) || item.rejReasonOth;
    }).length;
    const acceptedCount = filteredTaskList.length - rejectedCount;

    const columnPreSubmit = [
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
        className: 'rt-overflow-visible justify-content-center',
        width: 300,
        Cell: cellInfo => {
          const { barcodeId, _original, senderName } = cellInfo.row;
          if (
            (_original.rejReasonCdList && _original.rejReasonCdList.length > 0) ||
            _original.rejReasonOth
          ) {
            return (
              <UncontrolledDropdown>
                <DropdownToggle tag="span">
                  <MeatballMenu height={32} />
                </DropdownToggle>
                <DropdownMenu>
                  <DropdownItem onClick={() => this.toggleReviewReasonModal(_original)}>
                    View Reason
                  </DropdownItem>
                  <DropdownItem divider />
                  <DropdownItem
                    onClick={() =>
                      this.toggleConfirmModal({
                        sample: _original,
                        isReacceptSample: true,
                      })
                    }
                  >
                    Reaccept
                  </DropdownItem>
                </DropdownMenu>
              </UncontrolledDropdown>
            );
          }
          if (scannedSample && scannedSample.barcodeId === barcodeId) {
            if (!senderName && !_original.isUrgentCase) {
              return (
                <UncontrolledDropdown>
                  <DropdownToggle tag="span">
                    <MeatballMenu height={32} />
                  </DropdownToggle>
                  <DropdownMenu>
                    <DropdownItem
                      onClick={() =>
                        this.toggleConfirmModal({
                          sample: _original,
                          isReacceptSample: false,
                        })
                      }
                    >
                      Accept
                    </DropdownItem>
                    <DropdownItem divider />
                    <DropdownItem
                      onClick={() =>
                        this.toggleReasonModal({
                          sample: _original,
                          isReviewReason: false,
                        })
                      }
                    >
                      Reject
                    </DropdownItem>
                  </DropdownMenu>
                </UncontrolledDropdown>
              );
            }
            return (
              <button
                type="button"
                className="btn btn-sec full-width"
                onClick={() =>
                  this.toggleReasonModal({
                    sample: _original,
                    isReviewReason: false,
                    isClearData: true,
                  })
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
    const columnPostSubmit = [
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
        Header: 'Received Date',
        accessor: 'receivedDate',
      },
      {
        Header: 'Received Time',
        accessor: 'receivedTime',
      },
      {
        Header: 'Reject Reason',
        width: 200,
        Cell: cellInfo => {
          const {
            _original: { rejectReasonList, rejectReasonOther },
          } = cellInfo.row;
          let reasons = '';
          if (rejectReasonList && rejectReasonList.length > 0) {
            reasons = rejectReasonList.join(', ');
          }
          if (rejectReasonOther) {
            reasons += rejectReasonOther;
          }
          return <span style={{ display: 'block', whiteSpace: 'normal' }}>{reasons}</span>;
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
              <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <SearchBox
                  name="barcode"
                  placeholder="Scan or enter Barcode ID (Must be exact Barcode ID: i.e. ERO-A200456-20)"
                  onSubmit={this.onSubmitBarcode}
                  value={barcodeId}
                  onChangeText={text => this.setState({ barcodeId: text })}
                  autoFocus
                  disabled={isSubmitted}
                  ref={ref => {
                    this.searchBox = ref;
                  }}
                />
              </div>
            </div>
            <div className="main-title">
              <div className="receive__numbers">
                <div className="receive__number receive__accepted">
                  <span className="receive__label">Samples Accepted:</span>
                  <span>{acceptedCount}</span>
                </div>

                <div className="receive__number receive__rejected">
                  <span className="receive__label"> Samples Rejected:</span>
                  <span>{rejectedCount}</span>
                </div>
              </div>
            </div>
            <div style={{ fontSize: `${fontSize}px` }}>
              <ReactTable
                className="react__table"
                data={filteredTaskList}
                columns={isSubmitted ? columnPostSubmit : columnPreSubmit}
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
              {(acceptedCount > 0 || rejectedCount > 0) && (
                <div className="text-center mb-5">
                  <button
                    type="button"
                    className="btn btn-pri"
                    onClick={this.onSubmitReceivedSample}
                  >
                    {isSubmitted ? 'OK' : 'Submit'}
                  </button>
                </div>
              )}
            </div>
            <InPageLoading isLoading={isLoading} text={loadingText} />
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
                modalStep === 1 ? this.renderReasonModalStep1() : this.renderReasonModalStep2()
              }
            />
            <CustomModal
              isOpen={isShowRejectModal && isReviewReason}
              type="action-modal"
              headerTitle="Reason"
              cancelTitle="Cancel"
              onCancel={() => this.toggleReviewReasonModal()}
              confirmTitle="Edit reason"
              onConfirm={this.onEditReason}
              content={this.renderReviewReason()}
            />
            <CustomModal
              isOpen={isShowConfirmModal}
              headerTitle={
                isReacceptSample ? 'Do you want to re-accept' : 'Is this an urgent case ?'
              }
              cancelTitle="Cancel"
              onCancel={this.toggleConfirmModal}
              confirmTitle="Accept"
              onConfirm={isReacceptSample ? this.onReacceptSample : this.onAcceptSample}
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
  getSysFileConfigurationsAction: getSysFileConfigurations,
  uploadRejectImageAction: uploadRejectImage,
  deleteRejectImageAction: deleteRejectImage,
  submitReceivedSamplesAction: submitReceivedSamples,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withRouter(ReceiveSample));
