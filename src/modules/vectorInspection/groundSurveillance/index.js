import React, { Component } from 'react';
import { withRouter } from 'react-router-dom';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import Footer from 'components/ui/footer';
import Sort from 'components/common/sort';
import SearchBox from 'components/common/searchBox';
import InPageLoading from 'components/common/inPageLoading';
import BreadCrumb from 'components/ui/breadcrumb';
import { connect } from 'react-redux';
import DataTable from 'components/common/data-table';
import { debounce } from 'lodash';
import {
  getGroundSurveillanceListingAction,
  groundSurveillanceListingFilterAction,
  defaultFilterValue,
} from './action';

class GroundSurveillanceListing extends Component {
  constructor(props) {
    super(props);
    this.state = {
      ...defaultFilterValue,
    };

    this.filterCluster = debounce(this.filterCluster, 500);
  }

  componentDidMount() {
    document.title = 'NEA | Ground Surveillance for RCC';
    const { getGroundSurveillanceListingAction } = this.props;
    getGroundSurveillanceListingAction();
  }

  filterCluster = () => {
    const { groundSurveillanceListingFilterAction } = this.props;
    const { sortValue, searchType, searchText } = this.state;
    groundSurveillanceListingFilterAction({
      sortValue,
      searchType,
      searchText,
    });
  };

  onChangeSearchText = text => {
    this.setState(
      {
        searchText: text,
      },
      () => {
        this.filterCluster();
      },
    );
  };

  onChangeSort = sortValue => {
    this.setState(
      {
        sortValue,
      },
      () => {
        this.filterCluster();
      },
    );
  };

  navigateToDetail = rccId => {
    const { history } = this.props;
    history.push(`/vector-inspection/ground-surveillance-for-rcc/detail?rccId=${rccId}`);
  };

  getTrProps = (state, rowInfo) => {
    if (rowInfo && rowInfo.row) {
      return {
        onClick: () => {
          this.navigateToDetail(rowInfo.row.rccId);
        },
      };
    }
    return {};
  };

  render() {
    const { sortValue, searchText } = this.state;
    const {
      ui: { isLoading },
      data: { filteredClusters },
      fontSize,
    } = this.props;

    const sortData = [
      {
        Header: 'RCC ID',
        accessor: 'rccId',
      },
      {
        Header: 'Verification by RCU',
        accessor: 'dateOfInspection',
      },
    ];

    const columns = [
      {
        Header: 'RCC ID',
        accessor: 'rccId',
        width: 150,
      },
      {
        Header: 'Verification by RCU',
        width: 250,
        Cell: cellInfo => {
          const { dateOfInspection, noOfBurrows } = cellInfo.row._original;
          return (
            <div>
              <p>{dateOfInspection}</p>
              <p className="mb-0">No. of Burrows:</p>
              <p>Actual - {noOfBurrows}</p>
            </div>
          );
        },
      },
      {
        Header: '1st mth from date of verification',
        // width: 300,
        Cell: cellInfo => {
          const {
            firstMonthDate,
            firstMonthTargetNo,
            firstMonthActualNo,
            targetFirstFlag,
            // multipleRecordFirstFlag,
            firstExistFlag,
          } = cellInfo.row._original;
          if (!firstExistFlag) return <></>;
          return (
            <div>
              <p>{firstMonthDate}</p>
              <p className="mb-0">No. of Burrows:</p>
              <p className="mb-0">Target - {firstMonthTargetNo}</p>
              <strong>
                Actual - <span className={targetFirstFlag ? 'text-green' : 'text-red'}>{firstMonthActualNo}</span>
              </strong>
            </div>
          );
        },
      },
      {
        Header: '2nd mth from date of verification',
        // width: 300,
        Cell: cellInfo => {
          const {
            secondMonthDate,
            secondMonthTargetNo,
            secondMonthActualNo,
            targetSecondFlag,
            // multipleRecordSecondFlag,
            secondExistFlag,
          } = cellInfo.row._original;
          if (!secondExistFlag) return <></>;
          return (
            <div>
              <p>{secondMonthDate}</p>
              <p className="mb-0">No. of Burrows:</p>
              <p className="mb-0">Target - {secondMonthTargetNo}</p>
              <strong>
                Actual - <span className={targetSecondFlag ? 'text-green' : 'text-red'}>{secondMonthActualNo}</span>
              </strong>
            </div>
          );
        },
      },
      {
        Header: '3rd mth from date of verification',
        // width: 300,
        Cell: cellInfo => {
          const {
            thirdMonthDate,
            thirdMonthTargetNo,
            thirdMonthActualNo,
            targetThirdFlag,
            // multipleRecordThirdFlag,
            thirdExistFlag,
          } = cellInfo.row._original;
          if (!thirdExistFlag) return <></>;
          return (
            <div>
              <p>{thirdMonthDate}</p>
              <p className="mb-0">No. of Burrows:</p>
              <p className="mb-0">Target - {thirdMonthTargetNo}</p>
              <strong>
                Actual - <span className={targetThirdFlag ? 'text-green' : 'text-red'}>{thirdMonthActualNo}</span>
              </strong>
            </div>
          );
        },
      },
    ];
    return (
      <>
        <Header />
        <div className="main-content workspace__main">
          <NavBar active="Ground Surveillance for RCC" />
          <div className="contentWrapper">
            <BreadCrumb page="Ground Surveillance for RCC" parent="Inspection Management" />
            <div className="main-title">
              <h1>Ground Surveillance for RCC</h1>
            </div>
            <div className="navbar navbar-expand filterMainWrapper">
              <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <SearchBox
                  name="barcode"
                  placeholder="Search by RCC ID"
                  onChangeText={this.onChangeSearchText}
                  value={searchText}
                />
                <Sort
                  className="navbar-nav sortWrapper"
                  data={sortData}
                  value={sortValue}
                  desc={sortValue.desc}
                  onChange={this.onChangeSort}
                />
              </div>
            </div>
            <div className="paddingBottom50 tabsContainer">
              <div style={{ fontSize: `${fontSize}px` }}>
                <DataTable data={filteredClusters} columns={columns} getTrProps={this.getTrProps} />
              </div>
            </div>
            <InPageLoading isLoading={isLoading} />
            <Footer />
          </div>
        </div>
      </>
    );
  }
}

const mapStateToProps = ({ global, vectorInspectionReducers: { groundSurveillanceListing } }, ownProps) => ({
  ...ownProps,
  ...groundSurveillanceListing,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  getGroundSurveillanceListingAction,
  groundSurveillanceListingFilterAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(withRouter(GroundSurveillanceListing));
