import React, { Fragment, Component, useEffect } from 'react';
import { withRouter, Redirect } from 'react-router-dom';
import { storeData, dateStringFromDate } from 'utils';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import Footer from 'components/ui/footer';
import Sort from 'components/common/sort';
import SearchBox from 'components/common/searchBox';
import DataTable from 'components/common/data-table';
import { connect } from 'react-redux';
import { debounce } from 'lodash';
import DateRangePickerSelect from 'components/common/dateRangPickerSelect';
import Filter, { FilterType } from 'components/common/filter';
import InPageLoading from 'components/common/inPageLoading';
import { getBreedingSummaryAction } from './action';
import Breadcrumb from 'components/ui/breadcrumb';
import moment from 'moment';

const columns = [
  {
    Header: 'Inspection as at',
    accessor: 'inspectionDateTime',
  },
  {
    Header: 'Unit',
    accessor: 'unit',
    // width: 200,
  },
  {
    Header: 'Specimen Type',
    accessor: 'specimenType',
    // width: 250,
  },
  {
    Header: 'Officer Name',
    accessor: 'inspector',
  },
];

const BreedingSummary = ({
  history: { goBack },
  location: { state, pathname },
  fontSize,
  ui: { isLoading },
  getBreedingSummaryAction,
  data: {
    blockHouseNo = 'BLK',
    roadName = '',
    postalCode = '',
    inspectionDateFrom = '',
    inspectionDateTo = '',
    breedingSummary = [],
  },
}) => {
  const block = state?.block;

  useEffect(() => {
    document.title = 'NEA | Breeding Summary';
    if (!block) return;
    const { inspectionDateFrom, inspectionDateTo, postalCode, blockHouseNo } = block;
    getBreedingSummaryAction({
      inspectionDateFrom,
      inspectionDateTo, //: inspectionDateTo || dateStringFromDate(moment()),
      postalCode,
      blockHouseNo,
    });
  }, []);

  if (!block) {
    return <Redirect to={pathname.slice(0, pathname.lastIndexOf('/'))} />;
  }

  return (
    <Fragment>
      <Header />
      <div className="main-content workspace__main">
        <NavBar active={'Block Summary'} />
        <div className="contentWrapper">
          <Breadcrumb page={'Breeding Summary'} parent={'Block Summary'} />
          <div className="go-back">
            <a onClick={goBack}>{`Back to ${[blockHouseNo, roadName, postalCode].filter(i => i).join(', ')}`}</a>
          </div>

          {/* <div className="paddingLeft30">{`Inspection Date: ${inspectionDateFrom} to ${inspectionDateTo}`}</div> */}
          <div className="tabsContainer" style={{ fontSize: `${fontSize}px` }}>
            <DataTable
              data={breedingSummary}
              columns={columns}
              title={`Inspection Date: ${inspectionDateFrom} to ${inspectionDateTo}`}
            />
          </div>
          <InPageLoading isLoading={isLoading} />
          <Footer />
        </div>
      </div>
    </Fragment>
  );
};

const mapStateToProps = ({ global, vectorInspectionReducers: { blockBreedingSummary } }, ownProps) => ({
  ...ownProps,
  ...blockBreedingSummary,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  getBreedingSummaryAction,
};

export default connect(mapStateToProps, mapDispatchToProps)(withRouter(BreedingSummary));
