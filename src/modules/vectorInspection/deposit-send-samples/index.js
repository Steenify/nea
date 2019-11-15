import React, { useRef, useState, useEffect, useMemo } from 'react';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { Nav, NavItem, NavLink } from 'reactstrap';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import Footer from 'components/ui/footer';
import DataTable from 'components/common/data-table';
import SearchBox from 'components/common/searchBox';
import DateRangePickerSelect from 'components/common/dateRangPickerSelect';
import InPageLoading from 'components/common/inPageLoading';
import FloatingNumber from 'components/common/floating-number';

import { ReactComponent as Arrow } from 'assets/svg/arrow-receive-number.svg';

import {
  getDepositListingAction,
  getSendListingAction,
  validateBarcodeDepositAction,
  validateBarcodeSendAction,
  submitDepositAction,
  submitSendAction,
  defaultFilterData,
  sampleFilterAction,
} from './action';

import './style.scss';

const depositDateSelectData = [
  {
    label: 'Breeding Detection',
    value: 'breedingDetectionDateTime',
  },
];
const sendDateSelectData = [
  {
    label: 'Breeding Detection',
    value: 'breedingDetectionDateTime',
  },
  {
    label: 'Deposited as at',
    value: 'depositedDateTime',
  },
];
const depositColumns = [
  {
    Header: 'Breeding Detection',
    accessor: 'breedingDetectionDateTime',
  },
  {
    Header: 'Inspection ID',
    accessor: 'inspectionId',
  },
  {
    Header: 'Barcode ID',
    accessor: 'barcodeId',
  },
  {
    Header: 'Action',
    className: 'th-center',
    accessor: 'action',
  },
];
const sendColumns = [
  {
    Header: 'Breeding Detection',
    accessor: 'breedingDetectionDateTime',
  },
  {
    Header: 'Inspection ID',
    accessor: 'inspectionId',
  },
  {
    Header: 'Barcode ID',
    accessor: 'barcodeId',
  },
  {
    Header: 'Deposited as at',
    accessor: 'depositedDateTime',
  },
  {
    Header: 'Action',
    className: 'th-center',
    accessor: 'action',
  },
];

const DepositSendSamples = props => {
  const {
    getDepositListingAction,
    getSendListingAction,
    validateBarcodeDepositAction,
    validateBarcodeSendAction,
    sampleFilterAction,
    ui: { isLoading },
    data: { filteredSamples, scannedSample },
    fontSize,
  } = props;

  const [listType, setListType] = useState('deposit');
  const [barcodeId, setBarcodeId] = useState('');
  const [datePickerValue, setDatePickerValue] = useState(defaultFilterData.datePickerValue);
  const searchBoxRef = useRef(null);
  const datePickerRef = useRef(null);

  useEffect(() => {
    document.title = 'NEA | Deposit - Send Samples';
    if (listType === 'deposit') {
      getDepositListingAction().then(() => {
        if (searchBoxRef?.current.inputRef) searchBoxRef.current.inputRef.focus();
      });
    } else {
      getSendListingAction().then(() => {
        if (searchBoxRef?.current.inputRef) searchBoxRef.current.inputRef.focus();
      });
    }
    if (datePickerRef && datePickerRef.current) datePickerRef.current.onClear();
  }, [listType, getDepositListingAction, getSendListingAction]);

  useEffect(() => {
    sampleFilterAction({ datePickerValue });
  }, [datePickerValue, sampleFilterAction]);

  const onSubmitBarcode = event => {
    event.preventDefault();
    if (barcodeId && barcodeId.trim()) {
      if (listType === 'deposit') {
        validateBarcodeDepositAction(barcodeId.trim());
      } else {
        validateBarcodeSendAction(barcodeId.trim());
      }
    }
  };

  const getTrProps = (state, rowInfo) => {
    let className = '';
    if (rowInfo) {
      if (rowInfo.row._original.isScanned) {
        className += ' bg-scanned';
      }
      if (scannedSample && rowInfo.row.barcodeId === scannedSample.barcodeId) {
        className += ' selected';
      }
      if (rowInfo.row._original.hasBottomDivider) {
        className += ' bottom-divider';
      }
    }
    return { className };
  };

  const isDepositType = useMemo(() => listType === 'deposit', [listType]);

  return (
    <>
      <Header />
      <div className="main-content workspace__main">
        <NavBar active="Deposit / Send Samples" />
        <div className="contentWrapper">
          <div className="main-title">
            <h1>Deposit / Send Samples</h1>
          </div>
          <div className="navbar navbar-expand filterMainWrapper">
            <div className="filterWrapper">
              <Nav tabs className="navtab-tabs">
                <NavItem>
                  <NavLink className={isDepositType ? 'active' : ''} onClick={() => setListType('deposit')}>
                    Deposit
                  </NavLink>
                </NavItem>
                <NavItem>
                  <NavLink className={!isDepositType ? 'active' : ''} onClick={() => setListType('send')}>
                    Sent to EHI
                  </NavLink>
                </NavItem>
              </Nav>
            </div>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <SearchBox
                autoFocus
                name="barcode"
                placeholder="Please scan or enter Barcode ID"
                onChangeText={setBarcodeId}
                value={barcodeId}
                onSubmit={onSubmitBarcode}
                ref={searchBoxRef}
              />
              <DateRangePickerSelect
                className="navbar-nav filterWrapper ml-auto"
                onChange={setDatePickerValue}
                selectData={isDepositType ? depositDateSelectData : sendDateSelectData}
                ref={datePickerRef}
              />
            </div>
          </div>
          <div className="main-title">
            <div className="receive__numbers">
              <FloatingNumber title="Total Sample Collected" number={30} />
              <Arrow className="receive__arrow" />
              <FloatingNumber title="Total Sample Deposited" number={20} />
              <Arrow className="receive__arrow" />
              <FloatingNumber title="Collected by Sender" number={20} />
              <Arrow className="receive__arrow" />
              <FloatingNumber title="Received by EHI" number={0} />
            </div>
          </div>
          <div className="tabsContainer" style={{ fontSize: `${fontSize}px` }}>
            <DataTable
              data={filteredSamples}
              columns={isDepositType ? depositColumns : sendColumns}
              getTrProps={getTrProps}
            />
          </div>
          <InPageLoading isLoading={isLoading} />
          <Footer />
        </div>
      </div>
    </>
  );
};

const mapStateToProps = ({ global, vectorInspectionReducers: { depositSendSamples } }, ownProps) => ({
  ...ownProps,
  ...depositSendSamples,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  getDepositListingAction,
  getSendListingAction,
  validateBarcodeDepositAction,
  validateBarcodeSendAction,
  submitDepositAction,
  submitSendAction,
  sampleFilterAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(withRouter(DepositSendSamples));
