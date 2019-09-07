/* eslint-disable arrow-parens */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable no-script-url */
import React from 'react';
import { connect } from 'react-redux';

// import './style.scss';

const BreadCrumb = props => {
  const { className } = props;
  return (
    <nav className={`breadcrumb__main ${className || ''}`}>
      <div className="breadcrumbWrapper">
        <ul>
          <li>
            <a href="#">Home</a>
          </li>
          /
          <li>
            <a href="#">Vector Control System 2</a>
          </li>
          /
          <li>
            <a href="#">Sample Management</a>
          </li>
          /
          <li>
            <a href="#">Query Sample Status</a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

const mapStateToProps = () => ({});

const mapDispatchToProps = {};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(BreadCrumb);
