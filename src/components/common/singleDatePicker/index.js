/* eslint-disable react/no-find-dom-node */
import React, { useState, useEffect, useRef } from 'react';
import { findDOMNode } from 'react-dom';
import { SingleDatePicker } from 'react-dates';
import moment from 'moment';

import { randomString } from 'utils';

import { ReactComponent as CalendarIcon } from 'assets/svg/calendar.svg';

const SingleDatePickerInput = props => {
  const { date, onChangeDate, placeholder, isOutsideRange = day => moment().diff(day) < 1 } = props;

  const [selectedDate, setDate] = useState(date);
  const [focused, setFocused] = useState(false);
  const datePickerRef = useRef(null);

  const today = moment();

  useEffect(() => {
    const handleDocumentClick = event => {
      if (focused) {
        if (!findDOMNode(datePickerRef.current).contains(event.target)) {
          setFocused(false);
        }
      }
    };
    document.addEventListener('click', handleDocumentClick, false);

    return function cleanup() {
      document.removeEventListener('click', handleDocumentClick, false);
    };
  });

  const handleDateChange = date => {
    if (!date) {
      console.log('TCL: date hehe', date);
      return;
    }
    setDate(date);
    if (onChangeDate) onChangeDate(date);
  };

  return (
    <SingleDatePicker
      date={selectedDate}
      onDateChange={handleDateChange}
      focused={focused}
      onFocusChange={({ focused }) => setFocused(focused)}
      id={randomString()}
      ref={datePickerRef}
      noBorder
      displayFormat="DD/MM/YYYY"
      firstDayOfWeek={1}
      numberOfMonths={1}
      isOutsideRange={isOutsideRange}
      customInputIcon={<CalendarIcon />}
      inputIconPosition="after"
      placeholder={placeholder}
    />
  );
};

export default SingleDatePickerInput;
