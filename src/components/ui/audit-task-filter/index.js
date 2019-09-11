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
  ModalHeader,
  ModalBody,
  ModalFooter,
  Form,
  FormGroup,
  Label,
  Input,
  FormText,
} from 'reactstrap';

// import './style.scss';

const Premises = [
  {
    id: 'all',
    label: 'All',
  },
  {
    id: 'apartment',
    label: 'Apartment (condominium, private flat)',
  },
];

const Divisions = [
  {
    id: 'ang-mo-kio',
    label: 'Ang Mo Kio',
  },
  {
    id: 'aljunied',
    label: 'Aljunied',
  },
];

const Statuses = [
  {
    id: 'all',
    label: 'All',
  },
  {
    id: 'pending-audit',
    label: 'Pending Audit',
  },
  {
    id: 'show-cause',
    label: 'Show Cause',
  },
];

class AuditTaskFilter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      premises: [],
      divisions: [],
      statuses: [],
      filteredPremises: Premises,
      filteredDivisions: Divisions,
    };
  }

  filterPremises = debounce(text => {
    this.setState({
      filteredPremises: Premises.filter(item =>
        item.label.toLowerCase().includes(text.toLowerCase()),
      ),
    });
  }, 500);

  filterDivisions = debounce(text => {
    this.setState({
      filteredDivisions: Divisions.filter(item =>
        item.label.toLowerCase().includes(text.toLowerCase()),
      ),
    });
  }, 500);

  onChangePremise = id => {
    const { premises } = this.state;
    var temp = premises;
    var i = temp.indexOf(id);
    if (i >= 0) {
      temp.splice(i, 1);
    } else {
      temp.push(id);
    }
    this.setState({
      premises: temp,
    });
  };

  onChangeDivision = id => {
    const { divisions } = this.state;
    var temp = divisions;
    var i = temp.indexOf(id);
    if (i >= 0) {
      temp.splice(i, 1);
    } else {
      temp.push(id);
    }
    this.setState({
      divisions: temp,
    });
  };

  onChangeStatus = id => {
    const { statuses } = this.state;
    var temp = statuses;
    var i = temp.indexOf(id);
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
      premises: [],
      divisions: [],
      statuses: [],
    };
    this.setState({
      ...data,
      filteredPremises: Premises,
      filteredDivisions: Divisions,
    });
    toggle();
    onChange(data);
  };

  onApply = () => {
    const { onChange, toggle } = this.props;
    const { premises, divisions, statuses } = this.state;
    toggle();
    onChange({ premises, divisions, statuses });
    this.setState({
      filteredPremises: Premises,
      filteredDivisions: Divisions,
    });
  };

  render() {
    const { className, value, isShowFilter, toggle } = this.props;
    const {
      premises,
      divisions,
      statuses,
      filteredPremises,
      filteredDivisions,
    } = this.state;
    return (
      <div className="filterCont">
        <div id="FilterPopover" onClick={toggle}>
          Filter
          <FiltersIcon />
        </div>
        <Modal isOpen={isShowFilter} toggle={toggle} size="lg">
          {/* <ModalHeader toggle={toggle}>Modal title</ModalHeader> */}
          <ModalBody>
            <div className="row">
              <div className="col-md-4">
                Premise
                <div className="searchWrapper">
                  <input
                    type="text"
                    className="searchTextfield"
                    placeholder="Keyword for premise"
                    onChange={e => this.filterPremises(e.target.value)}
                  />
                  <SearchIcon className="searchIcon" />
                </div>
                <div style={{ height: 150, overflowY: 'scroll' }}>
                  {filteredPremises.map((item, index) => (
                    <FormGroup check key={index}>
                      <Label check>
                        <Input
                          type="checkbox"
                          checked={premises.includes(item.id)}
                          onChange={() => this.onChangePremise(item.id)}
                        />{' '}
                        {item.label}
                      </Label>
                    </FormGroup>
                  ))}
                </div>
              </div>
              <div className="col-md-4">
                Division
                <div className="searchWrapper">
                  <input
                    type="text"
                    className="searchTextfield"
                    placeholder="Keyword for division"
                    onChange={e => this.filterDivisions(e.target.value)}
                  />
                  <SearchIcon className="searchIcon" />
                </div>
                <div style={{ height: 150, overflowY: 'scroll' }}>
                  {filteredDivisions.map((item, index) => (
                    <FormGroup check key={index}>
                      <Label check>
                        <Input
                          type="checkbox"
                          checked={divisions.includes(item.id)}
                          onChange={() => this.onChangeDivision(item.id)}
                        />{' '}
                        {item.label}
                      </Label>
                    </FormGroup>
                  ))}
                </div>
              </div>
              <div className="col-md-4">
                Status
                {Statuses.map((item, index) => (
                  <FormGroup check key={index}>
                    <Label check>
                      <Input
                        type="checkbox"
                        checked={statuses.includes(item.id)}
                        onChange={() => this.onChangeStatus(item.id)}
                      />{' '}
                      {item.label}
                    </Label>
                  </FormGroup>
                ))}
              </div>
            </div>
          </ModalBody>
          <ModalFooter>
            <Button color="secondary" onClick={this.onClear} size="lg">
              Clear
            </Button>{' '}
            <Button color="primary" onClick={this.onApply} size="lg">
              Apply
            </Button>
          </ModalFooter>
        </Modal>
      </div>
    );
  }
}

const mapStateToProps = () => ({});

const mapDispatchToProps = {};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(AuditTaskFilter);
