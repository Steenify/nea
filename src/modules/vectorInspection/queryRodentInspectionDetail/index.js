import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';
import queryString from 'query-string';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import BreadCrumb from 'components/ui/breadcrumb';
import Footer from 'components/ui/footer';
import DataTable from 'components/common/data-table';
import InPageLoading from 'components/common/inPageLoading';

import { getRodentInspectionDetailAction } from './action';

const columns = [
  {
    Header: 'S/No.',
    accessor: 'sNo',
    width: 100,
  },
  {
    Header: 'Street Name',
    accessor: 'streetName',
    width: 200,
  },
  {
    Header: 'Postal Code',
    accessor: 'postalCode',
    width: 150,
  },
  {
    Header: 'Location of Burrows',
    accessor: 'burrowLocation',
    width: 200,
  },
  {
    Header: 'Defects',
    accessor: 'defects',
    width: 150,
  },
  {
    Header: 'Burrows',
    accessor: 'burrows',
    width: 150,
  },
  {
    Header: 'Dead Rats',
    accessor: 'deadRats',
    width: 150,
  },
  {
    Header: 'Droppings',
    width: 150,
    Cell: cellInfo => <div> {cellInfo.row.something ? 'X' : ''}</div>,
  },
  {
    Header: 'Soil dug-out',
    width: 150,
    Cell: cellInfo => <div> {cellInfo.row.something ? 'X' : ''}</div>,
  },
  {
    Header: 'Rub marks',
    width: 150,
    Cell: cellInfo => <div> {cellInfo.row.something ? 'X' : ''}</div>,
  },
  {
    Header: 'Gnaw marks',
    width: 150,
    Cell: cellInfo => <div> {cellInfo.row.something ? 'X' : ''}</div>,
  },
  {
    Header: 'Poor housekeeping',
    width: 150,
    Cell: cellInfo => <div> {cellInfo.row.something ? 'X' : ''}</div>,
  },
  {
    Header: 'Poor waste management',
    width: 150,
    Cell: cellInfo => <div> {cellInfo.row.something ? 'X' : ''}</div>,
  },
  {
    Header: 'Remarks',
    accessor: 'remarks',
    width: 300,
  },
];

const QueryRodentInspectionDetail = props => {
  const {
    getRodentInspectionDetailAction,
    fontSize,
    history,
    location: { search },
    ui: { isLoading },
    data: { filteredList },
  } = props;

  const { rccId } = queryString.parse(search);

  useEffect(() => {
    document.title = 'NEA | Query Rodent Inspection Detail';
    if (rccId) {
      getRodentInspectionDetailAction({ rccId });
    }
  }, []);

  const handleBack = () => {
    history.goBack();
  };

  return (
    <>
      <Header />
      <div className="main-content workspace__main">
        <NavBar active="Query Rodent Inspection Detail" />
        <div className="contentWrapper">
          <BreadCrumb page="Detail" parent="Query Rodent Inspection" />
          <div className="paddingBottom50">
            <div className="go-back">
              <a href="#" onClick={handleBack}>
                RCCID: {rccId}
              </a>
            </div>
            <div className="tabsContainer" style={{ fontSize: `${fontSize}px` }}>
              <DataTable data={filteredList || []} columns={columns} />
            </div>
          </div>

          <InPageLoading isLoading={isLoading} />
          <Footer />
        </div>
      </div>
    </>
  );
};

const mapStateToProps = ({ global, vectorInspectionReducers: { queryRodentInspectionDetail } }, ownProps) => ({
  ...ownProps,
  ...queryRodentInspectionDetail,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  getRodentInspectionDetailAction,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withRouter(QueryRodentInspectionDetail));
