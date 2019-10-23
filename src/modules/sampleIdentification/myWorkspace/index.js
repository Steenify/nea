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
import Paging from 'components/common/pagination';
import InPageLoading from 'components/common/inPageLoading';
import { connect } from 'react-redux';
import ReactTable from 'react-table';
import { debounce } from 'lodash';
import { sampleMyWorkspaceSearch, sampleMyWorkspaceFilter } from './action';

import './style.scss';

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
    const { history } = this.props;
    storeData('scanned_barcodeId', barcodeId);
    history.push(`/sample-identification/detail/${sampleId}`);
    this.setState({
      barcodeId: '',
    });
  };

  render() {
    const { page, pageSize } = this.state;
    const {
      ui: { isLoading },
      data: { filteredTaskList, scannedSample },
      fontSize,
    } = this.props;

    if (scannedSample) {
      this.navigateToDetail(scannedSample.sampleId, scannedSample.barcodeId);
    }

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
        accessor: 'regionOfficeCode',
        width: 200,
      },
      {
        Header: 'Officer Name',
        accessor: 'inspectorName',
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
      {
        Header: 'Status',
        accessor: 'sampleStatusCd',
      },
    ];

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
            </div>
            <InPageLoading isLoading={isLoading} />
            <Footer />
          </div>
        </div>
      </Fragment>
    );
  }
}

const mapStateToProps = ({ global, sampleIdentificationReducers: { myWorkspace } }, ownProps) => ({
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
