import React from 'react';
import { Field, ErrorMessage, useField } from 'formik';

import SingleDatePicker from 'components/common/singleDatePicker';
import TimePicker from 'components/common/timePicker';

import { dateFromString, dateStringFromDate } from 'utils';

import './style.scss';

const ValidationField = props => {
  const {
    name,
    placeholder,
    children,
    inputClassName,
    inputComponent,
    errorComponent,
    errorClassName,
    hideError,
    // onChange,
    rows,
  } = props;

  const [fieldInput, meta] = useField(name);

  const TimePickerComponent = ({
    field, // { name, value, onChange, onBlur }
    form: { setFieldValue }, // also touched, errors, values, setXXXX, handleXXXX, dirty, isValid, status, etc.
  }) => {
    return (
      <TimePicker
        inputClassName={`form-control ${inputClassName} ${meta.error ? 'form-error' : ''} m-1`}
        time={field.value}
        onChangeTime={time => {
          if (setFieldValue) setFieldValue(name, time);
        }}
      />
    );
  };

  const SingleDatePickerComponent = ({
    field, // { name, value, onChange, onBlur }
    form: { setFieldValue }, // also touched, errors, values, setXXXX, handleXXXX, dirty, isValid, status, etc.
  }) => {
    const date = field.value ? dateFromString(field.value) : null;
    return (
      <div className={`${inputClassName} ${meta.error ? 'form-error' : ''} m-1`}>
        <SingleDatePicker
          date={date}
          onChangeDate={date => {
            if (setFieldValue) setFieldValue(name, date ? dateStringFromDate(date) : '');
          }}
        />
      </div>
    );
  };

  const field = (
    <Field
      name={name}
      className={`form-control ${inputClassName} ${meta.error ? 'form-error' : ''} m-1`}
      placeholder={placeholder}
      component={inputComponent}
      rows={rows}
    >
      {children}
    </Field>
  );

  const renderField = () => {
    if (inputComponent === 'select') {
      return <div className="form-group showList m-1">{field}</div>;
    }

    if (inputComponent === 'timePicker') {
      return <Field name={name} component={TimePickerComponent} placeholder={placeholder} />;
    }

    if (inputComponent === 'singleDatePicker') {
      return <Field name={name} component={SingleDatePickerComponent} placeholder={placeholder} />;
    }

    return field;
  };

  return (
    <>
      {renderField()}
      {!hideError && (
        <ErrorMessage
          className={`col-form-error-label ${errorClassName}`}
          name={name}
          component={errorComponent || 'div'}
        />
      )}
    </>
  );
};

export default ValidationField;
