/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable react/sort-comp */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable no-script-url */
import React, { Component } from 'react';
import { connect } from 'react-redux';
import { ReactComponent as FiltersIcon } from 'assets/svg/filter.svg';
import { DateRangePicker } from 'react-dates';
import Moment from 'moment';
import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  // ModalHeader,
} from 'reactstrap';

// import './style.scss';

class DateRangePickerSelect extends Component {
  constructor(props) {
    super(props);
    const { selectData } = this.props;
    this.state = {
      startDate: null,
      endDate: null,
      selectedValue:
        selectData && selectData.length > 0 ? selectData[0].value : '',
      focusedInput: 'startDate',
    };
  }

  onChangeSelect = event => {
    this.setState({
      selectedValue: event.target.value,
    });
  };

  onDatesChange = ({ startDate, endDate }) => {
    this.setState({ startDate, endDate });
  };

  onClear = () => {
    const { onChange, toggle, selectData } = this.props;
    const data = {
      startDate: null,
      endDate: null,
      selectedValue:
        selectData && selectData.length > 0 ? selectData[0].value : '',
    };
    this.setState({
      ...data,
    });
    toggle();
    onChange(data);
  };

  onApply = () => {
    const { onChange, toggle } = this.props;
    const { startDate, endDate, selectedValue } = this.state;
    toggle();
    onChange({ startDate, endDate, selectedValue });
  };

  render() {
    const { className, isShown, toggle, selectData } = this.props;
    const { startDate, endDate, selectedValue, focusedInput } = this.state;
    const today = Moment();
    return (
      <div className={`filterCont ${className}`}>
        <div onClick={toggle}>
          Custom Date Range
          <FiltersIcon />
        </div>
        <Modal isOpen={isShown} toggle={toggle} size="lg">
          {/* <ModalHeader toggle={toggle}>Modal title</ModalHeader> */}
          <ModalBody>
            <div className="row">
              <div className="form-group showList">
                <select
                  className="form-control"
                  id="sel1"
                  onChange={this.onChangeSelect}
                  value={selectedValue}
                >
                  {selectData.map((item, index) => (
                    <option
                      value={item.value}
                      key={`date_picker_select__${index}`}
                    >
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="row" style={{ marginBottom: '364px' }}>
              <DateRangePicker
                startDate={startDate}
                startDateId="your_unique_start_date_id"
                endDate={endDate}
                endDateId="your_unique_end_date_id"
                isOutsideRange={day => today.diff(day) < 1}
                initialVisibleMonth={() => today.subtract(1, 'months')}
                showDefaultInputIcon
                inputIconPosition="after"
                displayFormat="DD/MM/YYYY"
                firstDayOfWeek={1}
                onDatesChange={this.onDatesChange}
                focusedInput={focusedInput}
                onFocusChange={focusedInput =>
                  focusedInput && this.setState({ focusedInput })
                }
              />
            </div>
            <div className="row">
              Days selected:{' '}
              {endDate && startDate && endDate.diff(startDate, 'days')}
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

DateRangePickerSelect.defaultProps = {
  statusFilter: true,
};

const mapStateToProps = () => ({});

const mapDispatchToProps = {};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(DateRangePickerSelect);
