/* eslint-disable react/jsx-fragments */
import React, { Fragment, useEffect } from 'react';
import Header from 'components/ui/header';
import NavBar from 'components/ui/navbar';
import BreadCrumb from 'components/ui/breadcrumb';
import TabNav from 'components/ui/tabnav';
import Filter from 'components/ui/filter';
import ShowList from 'components/ui/showlist';
import Tables from 'components/ui/tables';
import Footer from 'components/ui/footer';
// import './style.scss';
import { connect } from 'react-redux';
import ReactTable from 'react-table';
import 'react-table/react-table.css';
import { fetchListTasksClaim } from './action';

const columns = [
  {
    Header: 'Premise',
    accessor: 'premise',
  },
  {
    Header: 'Division',
    accessor: 'divisionCd',
  },
  {
    Header: 'Task ID',
    accessor: 'vcs2CaseId',
  },
  {
    Header: 'Address',
    accessor: 'roadName',
  },
  {
    Header: 'Trap Code',
    accessor: 'trapCd',
  },
  {
    Header: 'Eweek',
    accessor: 'eweek',
  },
  {
    Header: 'Sample Bottles',
    accessor: 'conBottleCnt',
  },
  {
    Header: 'Specimen',
    accessor: 'analystSpecimentCnt',
  },
];

const Ui = (props) => {
  const { uiReducer } = props;

  const { listTasksClaim } = uiReducer;

  console.log(props);

  useEffect(() => {
    props.fetchListTasksClaim();
  }, []);

  return (
    <Fragment>
      <Header />
      <div className="main-content">
        <NavBar />
        <div className="contentWrapper">
          <BreadCrumb />
          <div className="main-title">
            <h1>Identity Samples</h1>
          </div>
          <TabNav />
          <Filter />
          <ShowList />
          {/* <Tables /> */}
          <ReactTable data={listTasksClaim} columns={columns} />
          <Footer />
        </div>
      </div>
    </Fragment>
  );
};

const mapStateToProps = (state) => ({
  uiReducer: state.uiReducer,
});

const mapDispatchToProps = (dispatch) => ({
  fetchListTasksClaim: () => fetchListTasksClaim()(dispatch),
});

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(Ui);
