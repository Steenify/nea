import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import TabNav from 'components/ui/tabnav';
import Footer from 'components/ui/footer';
import DataTable from 'components/common/data-table';
import InPageLoading from 'components/common/inPageLoading';

const sectionRequestColumn = [
  {
    Header: 'Submitted as at',
    accessor: 'submittedDateTime',
  },
  {
    Header: 'Approving Head',
    accessor: 'something',
  },
  {
    Header: 'Section',
    accessor: 'section',
  },
  {
    Header: 'Address of owner/occupier',
    accessor: 'address',
  },
  {
    Header: 'No. of units',
    accessor: 'something',
  },
  {
    Header: 'Premises inspection date',
    accessor: 'breedingDetectionDateTime',
  },
  {
    Header: 'Status',
    accessor: 'status',
  },
];

const form3PendingColumn = [
  {
    Header: 'Date and Time Collected',
    accessor: 'something',
  },
  {
    Header: 'RO',
    accessor: 'regionOfficeCode',
  },
  {
    Header: 'Address',
    accessor: 'address',
  },
  {
    Header: 'Form 3 ID',
    accessor: 'form3Id',
  },
  {
    Header: 'Form 3 Status',
    accessor: 'status',
  },
  {
    Header: 'Manager Name',
    accessor: 'managerName',
  },
  {
    Header: 'Reason for rejection',
    accessor: 'something',
  },
];

const MyWorkspace = props => {
  const {
    // ui: { isLoading },
    fontSize,
  } = props;
  const tabNavMenu = ['Inspection Managerment', 'Rodent Audit', 'Fogging Audit'];

  const [activeTabNav, toggleTabNav] = useState('0');

  useEffect(() => {
    console.log('something');
  });

  return (
    <>
      <Header />
      <div className="main-content workspace__main">
        <NavBar active="My Workspace" />
        <div className="contentWrapper">
          <div className="main-title">
            <h1>My Workspace</h1>
          </div>
          <nav className="tab__main">
            <div className="tabsContainer">
              <TabNav onToggleTab={toggleTabNav} activeTab={activeTabNav} menu={tabNavMenu} />
            </div>
          </nav>
          <div className="paddingBottom50 tabsContainer">
            <div style={{ fontSize: `${fontSize}px` }}>
              {activeTabNav === '0' && (
                <>
                  <DataTable
                    data={[]}
                    columns={sectionRequestColumn}
                    title="Request for S35/S35R/S36"
                    pageSizeHidden
                    pageSize={3}
                  />
                  <DataTable
                    data={[]}
                    columns={form3PendingColumn}
                    title="Form 3 pending actions"
                    pageSizeHidden
                    pageSize={3}
                  />
                </>
              )}
            </div>
          </div>
          {/* <InPageLoading isLoading={isLoading} /> */}
          <Footer />
        </div>
      </div>
    </>
  );
};

export default MyWorkspace;

// const mapStateToProps = ({ global, myWorkspaceReducers: { roTeamLeader } }, ownProps) => ({
//   ...ownProps,
//   ...roTeamLeader,
//   fontSize: global.ui.fontSize,
// });

// const mapDispatchToProps = {};

// export default connect(
//   mapStateToProps,
//   mapDispatchToProps,
// )(withRouter(MyWorkspace));
