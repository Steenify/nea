import React, { Fragment, Component, useState, useEffect } from 'react';

import { Link, withRouter } from 'react-router-dom';
import { TabContent, TabPane, Nav, NavItem, NavLink } from 'reactstrap';
import { connect } from 'react-redux';
import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import Breadcrumb from 'components/ui/breadcrumb';
import Footer from 'components/ui/footer';
import { SingleDatePicker } from 'react-dates';

import './style.scss';

import { ReactComponent as SearchIcon } from 'assets/svg/search.svg';
import SingleDatePickerInput from 'components/common/singleDatePicker';
import { dateStringFromDate } from 'utils';
import moment from 'moment';
import { getBlockSummaryListAction } from '../action';
import InPageLoading from 'components/common/inPageLoading';

const searchOptions = [
  { label: 'Road Name', value: 'ROAD_NAME' },
  { label: 'Postal Code', value: 'POSTAL_CODE' },
];

const premiseOptions = [
  { label: 'HDB/Condo/Aptm', value: 'BLOCK' },
  { label: 'Landed, Construction site', value: 'LANDED' },
];

const roOptions = [
  { label: 'Central', value: 'CRO' },
  { label: 'Eastern', value: 'ERO' },
  { label: 'Western', value: 'WRO' },
];

const divisionOptions = [];
const inspectorOptions = [];

const BlockSummarySearch = ({ history }) => {
  const [showMore, setShowMore] = useState(false);
  const [searchText, setSearchTextValue] = useState('');
  const [searchType, setSearchTypeValue] = useState('ROAD_NAME');
  const [premiseType, setPremiseTypeValue] = useState('BLOCK');
  const [roType, setRoTypeValue] = useState('CRO');
  const [selectedDivisions, setSelectedDivisions] = useState([]);
  const [divisionSearchText, setDivisionSearchText] = useState('');
  const [inspectors, setInspectors] = useState([]);
  const [inspectorSearchText, setInspectorSearchText] = useState('');
  const [fromDate, setFromDate] = useState(moment().add(-30, 'days'));
  const [toDate, setToDate] = useState(moment());

  useEffect(() => {
    document.title = 'NEA | Block Search';
  }, []);

  const renderSelectOptions = options =>
    options.map((opt, index) => (
      <option key={`${index}`} value={opt?.value || ''}>
        {opt?.label || 'Option'}
      </option>
    ));

  const renderMultipleCheckBox = (options, onChecked, selectedList) => (
    <div className="chkboxCont shadow-sm" style={{ maxHeight: '120px' }}>
      {options
        .filter(item => item.toLowerCase().includes(divisionSearchText.toLowerCase()))
        .map((opt, index) => (
          <div className="custom-control custom-checkbox marginBottom15">
            <input
              type="checkbox"
              className="custom-control-input"
              id={`customCheck${index}${opt}`}
              checked={selectedList.includes(opt)}
              onChange={e => onChecked(opt)}
            />
            <label className="custom-control-label" htmlFor={`customCheck${index}${opt}`}>
              <p className="mb-0">{opt}</p>
            </label>
          </div>
        ))}
    </div>
  );

  const onSelectDivision = division => {
    if (selectedDivisions.includes(division)) {
      setSelectedDivisions(selectedDivisions.filter(item => item !== division));
    } else {
      setSelectedDivisions([...selectedDivisions, division]);
    }
  };

  const onSelectInspector = inspector => {
    if (inspectors.includes(inspector)) {
      setInspectors(inspectors.filter(item => item !== inspector));
    } else {
      setInspectors([...inspectors, inspector]);
    }
  };

  const onSearch = e => {
    e.preventDefault();

    const defaultValue = {
      searchTextDefault: searchText,
      searchTypeDefault: searchType,
      datePickerDefaultValue: {
        startDateValueOf: fromDate.valueOf(),
        endDateValueOf: toDate.valueOf(),
      },
      filterDefaultValue: {
        inspectors,
        divisions: selectedDivisions,
        regionOffices: [roType],
      },
      premiseType,
    };

    history.push('/vector-inspection/block-summary', { defaultValue });
  };
  return (
    <Fragment>
      <Header />
      <div className="main-content">
        <NavBar active={'Block Summary'} />
        <div className="contentWrapper">
          <Breadcrumb />
          <div className="main-title">
            <h1>Block Summary</h1>
          </div>
          <div className="block-summary filterMainWrapper" style={{ padding: '30px' }}>
            <form>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <div className="input-group align-items-center">
                  <div className="input-group-prepend">
                    <div className="nea-select-box navtab-select form-group" style={{ width: '254px' }}>
                      <select
                        className="form-control text-blue"
                        placeholder="Please select"
                        value={searchType}
                        onChange={e => setSearchTypeValue(e.target.value)}
                      >
                        {renderSelectOptions(searchOptions)}
                      </select>
                    </div>
                  </div>
                  <input
                    type="text"
                    className="form-control"
                    aria-label="Text input with dropdown button"
                    placeholder="Search by keywords"
                    onChange={e => setSearchTextValue(e.target.value)}
                  />
                  <div className="input-group-append marginLeft10">
                    {/* <button className="btn btn-outline-secondary" type="button">
                      Add from date
                    </button>
                    <button className="btn btn-outline-secondary" type="button">
                      Add to date
                    </button> */}
                  </div>

                  <SingleDatePickerInput
                    placeholder={'Add from date'}
                    date={fromDate}
                    onChangeDate={setFromDate}
                    isOutsideRange={toDate === null ? () => false : day => toDate.diff(day) < 1}
                  />
                  <SingleDatePickerInput
                    placeholder={'Add to date'}
                    date={toDate}
                    onChangeDate={setToDate}
                    isOutsideRange={fromDate === null ? () => false : day => day.diff(fromDate) < 1}
                  />
                </div>
                {!showMore && (
                  <div className="button-group text-right" style={{ marginLeft: '20px' }}>
                    <button type="submit" className="btn btn-pri" onClick={onSearch}>
                      Search
                    </button>
                  </div>
                )}
              </div>

              {showMore && (
                <div className="form-inline justify-content-between">
                  <div className="nea-select-box form-group form-group__stacked">
                    <label className="small-grey-text">Premise Type</label>
                    <select
                      className="form-control text-blue"
                      placeholder="Please select"
                      value={premiseType}
                      onChange={e => setPremiseTypeValue(e.target.value)}
                    >
                      {renderSelectOptions(premiseOptions)}
                    </select>
                  </div>
                  <div className="nea-select-box form-group form-group__stacked">
                    <label className="small-grey-text">RO</label>
                    <select
                      className="form-control text-blue"
                      placeholder="Please select"
                      value={roType}
                      onChange={e => setRoTypeValue(e.target.value)}
                    >
                      {renderSelectOptions(roOptions)}
                    </select>
                  </div>
                  <div className="form-group form-group__stacked">
                    <div className="searchToken show">
                      <div className="searchWrapper">
                        <label className="small-grey-text">Division</label>
                        <input
                          type="text"
                          className="searchTextfield"
                          placeholder="Division"
                          value={divisionSearchText}
                          onChange={e => setDivisionSearchText(e.target.value)}
                        />
                      </div>
                      {renderMultipleCheckBox(divisionOptions, onSelectDivision, selectedDivisions)}
                    </div>
                  </div>
                  <div className="form-group form-group__stacked">
                    <div className="searchToken show">
                      <div className="searchWrapper">
                        <label className="small-grey-text">Officer Name</label>
                        <input
                          type="text"
                          className="searchTextfield"
                          placeholder="Inspector"
                          value={inspectorSearchText}
                          onChange={e => setInspectorSearchText(e.target.value)}
                        />
                      </div>
                      {renderMultipleCheckBox(inspectorOptions, onSelectInspector, inspectors)}
                    </div>
                  </div>
                  {/* <div className="form-group form-group__stacked">
                    <label className="small-grey-text">Officer Name</label>
                    <input type="text" className="form-control" />
                    <SearchIcon className="searchIcon" />
                  </div> */}

                  <div className="button-group text-right">
                    <button type="submit" className="btn btn-pri marginTop30" onClick={onSearch}>
                      Search
                    </button>
                  </div>
                </div>
              )}
              <div className={`row ${showMore ? '' : 'marginTop30'}`}>
                <div className="col-md-12 text-right">
                  <button
                    // type="submit"
                    className="btn btn-outline text-blue"
                    style={{ textDecoration: 'underline' }}
                    onClick={e => {
                      e.preventDefault();
                      setShowMore(!showMore);
                    }}
                  >
                    {`Show ${showMore ? 'less' : 'more'} option`}
                  </button>
                </div>
              </div>
            </form>
          </div>
          <Footer />
        </div>
      </div>
    </Fragment>
  );
};

const mapStateToProps = ({ global }, ownProps) => ({});

const mapDispatchToProps = {};

export default connect(mapStateToProps, mapDispatchToProps)(withRouter(BlockSummarySearch));
