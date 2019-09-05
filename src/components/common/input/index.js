import React from 'react';
import { ReactComponent as DateIcon } from 'assets/img/date.svg';
import './style.scss';

const Input = (props) => {
  const {
    onChange, className, name, id, type, label, placeholder, tag, value,
  } = props;
  const handleChange = (e) => {
    onChange(e.target.value);
  };
  return (
    <div className="form-group form-group--custom">
      {label && (
        <label htmlFor={id}>
          {label}
          {tag && <span>{tag}</span>}
        </label>
      )}
      <input
        {...props}
        name={name}
        id={id}
        type={type}
        placeholder={placeholder}
        onChange={handleChange}
        className={`form-control ${className} ${value === '' ? 'form-error' : ''}`}
      />
      {value === '' && (
        <span
          style={{
            color: 'red',
            fontSize: '13px',
            fontWeight: '500',
            lineHeight: '18px',
          }}
        >
          This is a mandatory field
        </span>
      )}
      {type === 'date' && <DateIcon className="form-icon" />}
    </div>
  );
};

Input.defaultProps = {
  onChange: () => {},
  className: '',
  name: '',
  id: '',
  type: 'text',
};

export default Input;
