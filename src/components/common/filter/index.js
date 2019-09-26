/* eslint-disable react/no-array-index-key */
/* eslint-disable consistent-return */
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

export const FilterType = {
  SELECT: 'SELECT',
  // SELECT_ALL: 'SELECT_ALL',
  SEARCH: 'SEARCH',
  // SEARCH_ALL: 'SEARCH_ALL'
};

class Filter extends Component {
  constructor(props) {
    super(props);
    const { data } = props;
    const filteredDataValues = data.map(item => {
      if (item.type === FilterType.SEARCH) {
        return item.values;
      }
      return null;
    });
    const selectedValues = data.map(item => []);
    this.state = {
      data,
      filteredDataValues,
      selectedValues,
    };

    this.filterSearch = debounce(this.filterSearch, 500);
  }

  filterSearch = (index, text) => {
    const { data, filteredDataValues } = this.state;
    const filteredValues = data[index].values.filter(item =>
      item.toLowerCase().includes(text.toLowerCase()),
    );
    const newDataValues = filteredDataValues;
    newDataValues[index] = filteredValues;
    this.setState({
      filteredDataValues: newDataValues,
    });
  };

  onChangeValue = (index, value) => {
    const { selectedValues } = this.state;
    const temp = selectedValues;
    const i = temp[index].indexOf(value);
    if (i >= 0) {
      temp[index].splice(i, 1);
    } else {
      temp[index].push(value);
    }
    this.setState({
      selectedValues: temp,
    });
  };

  onClear = () => {
    const { onChange, toggle, data } = this.props;
    const returnData = {};
    const selectedValues = [];
    const filteredDataValues = [];

    data.map(item => {
      selectedValues.push([]);
      filteredDataValues.push(
        item.type === FilterType.SEARCH ? item.values : null,
      );
      returnData[item.id] = [];
    });

    this.setState({
      ...data,
      selectedValues,
      filteredDataValues,
    });
    toggle();
    onChange(returnData);
  };

  onApply = () => {
    const { onChange, toggle } = this.props;
    const { selectedValues, data } = this.state;
    const returnData = {};
    const filteredDataValues = [];
    data.map((item, index) => {
      filteredDataValues.push(
        item.type === FilterType.SEARCH ? item.values : null,
      );
      returnData[item.id] = selectedValues[index];
    });
    toggle();
    onChange(returnData);
    this.setState({
      filteredDataValues,
    });
  };

  render() {
    const { className, isShowFilter, toggle, size } = this.props;
    const { data, filteredDataValues, selectedValues } = this.state;
    return (
      <div className={`filterCont ${className}`}>
        <div onClick={toggle}>
          Filter
          <FiltersIcon />
        </div>
        <Modal isOpen={isShowFilter} toggle={toggle} size={size || 'xl'}>
          {/* <ModalHeader toggle={toggle}>Modal title</ModalHeader> */}
          <ModalBody>
            <div className="row">
              {data.map((item, index) => (
                <div
                  className={`col-md-${12 / data.length}`}
                  key={`filter_item__${index}`}
                >
                  {item.title}
                  {item.type === FilterType.SEARCH && (
                    <div>
                      <div className="searchWrapper">
                        <input
                          type="text"
                          className="searchTextfield"
                          placeholder="Keyword"
                          onChange={e =>
                            this.filterSearch(index, e.target.value)
                          }
                        />
                        <SearchIcon className="searchIcon" />
                      </div>
                      <div style={{ height: 150, overflowY: 'scroll' }}>
                        {filteredDataValues[index].map((value, i) => (
                          <FormGroup check key={`filter_search_value__${i}`}>
                            <Label check>
                              <Input
                                type="checkbox"
                                checked={selectedValues[index].includes(value)}
                                onChange={() =>
                                  this.onChangeValue(index, value)
                                }
                              />
                              {value}
                            </Label>
                          </FormGroup>
                        ))}
                      </div>
                    </div>
                  )}
                  {item.type === FilterType.SELECT &&
                    item.values.map((value, i) => (
                      <FormGroup check key={`filter_select_value__${i}`}>
                        <Label check>
                          <Input
                            type="checkbox"
                            checked={selectedValues[index].includes(value)}
                            onChange={() => this.onChangeValue(index, value)}
                          />
                          {value}
                        </Label>
                      </FormGroup>
                    ))}
                </div>
              ))}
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

Filter.defaultProps = {
  statusFilter: true,
};

const mapStateToProps = () => ({});

const mapDispatchToProps = {};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(Filter);
