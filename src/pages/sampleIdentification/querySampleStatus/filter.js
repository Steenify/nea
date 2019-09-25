/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable react/sort-comp */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable no-script-url */
import React, { Component } from 'react';
import { connect } from 'react-redux';
import { ReactComponent as FiltersIcon } from 'assets/svg/filter.svg';
import { ReactComponent as SearchIcon } from 'assets/svg/search.svg';
import { debounce } from 'lodash';

import {
  Button,
  Modal,
  // ModalHeader,
  ModalBody,
  ModalFooter,
  // Form,
  FormGroup,
  Label,
  Input,
  // FormText,
} from 'reactstrap';

// import './style.scss';

const Regions = ['All', 'Central', 'Eastern', 'Western'];

const OfficerNames = ['Ang Mo Kio', 'Aljunied', 'Eunos'];

const LabAnalystNames = ['Ang Mo Kio', 'Aljunied', 'Eunos'];

const Statuses = [
  'All',
  'Sending to EHI',
  'Received by EHI',
  'Pending ID',
  'ID Completed',
  'Rejected',
];

class QuerySampleStatusFilter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      regions: [],
      officerNames: [],
      labAnalystNames: [],
      statuses: [],
      filteredLabAnalystNames: LabAnalystNames,
      filteredOfficerNames: OfficerNames,
    };

    this.filterLabAnalystNames = debounce(this.filterLabAnalystNames, 500);
    this.filterOfficerNames = debounce(this.filterOfficerNames, 500);
  }

  filterLabAnalystNames = event => {
    const text = event.target.value;
    const filteredLabAnalystNames = LabAnalystNames.filter(item =>
      item.toLowerCase().includes(text.toLowerCase()),
    );

    this.setState({
      filteredLabAnalystNames,
    });
  };

  filterOfficerNames = event => {
    const text = event.target.value;
    const filteredOfficerNames = OfficerNames.filter(item =>
      item.toLowerCase().includes(text.toLowerCase()),
    );

    this.setState({
      filteredOfficerNames,
    });
  };

  onChangeRegion = id => {
    const { regions } = this.state;
    const temp = regions;
    const i = temp.indexOf(id);
    if (i >= 0) {
      temp.splice(i, 1);
    } else {
      temp.push(id);
    }
    this.setState({
      regions: temp,
    });
  };

  onChangeOfficerName = id => {
    const { officerNames } = this.state;
    const temp = officerNames;
    const i = temp.indexOf(id);
    if (i >= 0) {
      temp.splice(i, 1);
    } else {
      temp.push(id);
    }
    this.setState({
      officerNames: temp,
    });
  };

  onChangeLabAnalystName = id => {
    const { labAnalystNames } = this.state;
    const temp = labAnalystNames;
    const i = temp.indexOf(id);
    if (i >= 0) {
      temp.splice(i, 1);
    } else {
      temp.push(id);
    }
    this.setState({
      labAnalystNames: temp,
    });
  };

  onChangeStatus = id => {
    const { statuses } = this.state;
    const temp = statuses;
    const i = temp.indexOf(id);
    if (i >= 0) {
      temp.splice(i, 1);
    } else {
      temp.push(id);
    }
    this.setState({
      statuses: temp,
    });
  };

  onClear = () => {
    const { onChange, toggle } = this.props;
    const data = {
      regions: [],
      officerNames: [],
      labAnalystNames: [],
      statuses: [],
    };
    this.setState({
      ...data,
      filteredLabAnalystNames: LabAnalystNames,
      filteredOfficerNames: OfficerNames,
    });
    toggle();
    onChange(data);
  };

  onApply = () => {
    const { onChange, toggle } = this.props;
    const { regions, officerNames, labAnalystNames, statuses } = this.state;
    toggle();
    onChange({ regions, officerNames, labAnalystNames, statuses });
    this.setState({
      filteredLabAnalystNames: LabAnalystNames,
      filteredOfficerNames: OfficerNames,
    });
  };

  render() {
    const { className, isShowFilter, toggle, statusFilter } = this.props;
    const {
      regions,
      officerNames,
      labAnalystNames,
      statuses,
      filteredLabAnalystNames,
      filteredOfficerNames,
    } = this.state;
    return (
      <div className={`filterCont ${className}`}>
        <div id="FilterPopover" onClick={toggle}>
          Filter
          <FiltersIcon />
        </div>
        <Modal isOpen={isShowFilter} toggle={toggle} size="xl">
          {/* <ModalHeader toggle={toggle}>Modal title</ModalHeader> */}
          <ModalBody>
            <div className="row">
              <div className="col-md-2">
                RO
                {Regions.map((item, index) => (
                  <FormGroup check key={`region__${index.toString()}`}>
                    <Label check>
                      <Input
                        type="checkbox"
                        checked={regions.includes(item)}
                        onChange={() => this.onChangeRegion(item)}
                      />
                      {item}
                    </Label>
                  </FormGroup>
                ))}
              </div>
              <div className="col-md-4">
                Officer Name
                <div className="searchWrapper">
                  <input
                    type="text"
                    className="searchTextfield"
                    placeholder="Keyword"
                    onChange={this.filterOfficerNames}
                  />
                  <SearchIcon className="searchIcon" />
                </div>
                <div style={{ height: 150, overflowY: 'scroll' }}>
                  {filteredOfficerNames.map((item, index) => (
                    <FormGroup check key={`officer_name__${index.toString()}`}>
                      <Label check>
                        <Input
                          type="checkbox"
                          checked={officerNames.includes(item)}
                          onChange={() => this.onChangeOfficerName(item)}
                        />
                        {item}
                      </Label>
                    </FormGroup>
                  ))}
                </div>
              </div>
              <div className="col-md-4">
                Lab Analyst Name
                <div className="searchWrapper">
                  <input
                    type="text"
                    className="searchTextfield"
                    placeholder="Keyword"
                    onChange={this.filterLabAnalystNames}
                  />
                  <SearchIcon className="searchIcon" />
                </div>
                <div style={{ height: 150, overflowY: 'scroll' }}>
                  {filteredLabAnalystNames.map((item, index) => (
                    <FormGroup
                      check
                      key={`lab_analyst_name__${index.toString()}`}
                    >
                      <Label check>
                        <Input
                          type="checkbox"
                          checked={labAnalystNames.includes(item)}
                          onChange={() => this.onChangeLabAnalystName(item)}
                        />
                        {item}
                      </Label>
                    </FormGroup>
                  ))}
                </div>
              </div>
              <div className="col-md-2">
                Status
                {Statuses.map((item, index) => (
                  <FormGroup check key={`status__${index.toString()}`}>
                    <Label check>
                      <Input
                        type="checkbox"
                        checked={statuses.includes(item)}
                        onChange={() => this.onChangeStatus(item)}
                      />
                      {item}
                    </Label>
                  </FormGroup>
                ))}
              </div>
            </div>
          </ModalBody>
          <ModalFooter>
            <Button color="secondary" onClick={this.onClear} size="lg">
              Clear
            </Button>
            <Button color="primary" onClick={this.onApply} size="lg">
              Apply
            </Button>
          </ModalFooter>
        </Modal>
      </div>
    );
  }
}

QuerySampleStatusFilter.defaultProps = {
  statusFilter: true,
};

const mapStateToProps = () => ({});

const mapDispatchToProps = {};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(QuerySampleStatusFilter);
