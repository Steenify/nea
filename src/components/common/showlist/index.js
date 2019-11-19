/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react';
import { connect } from 'react-redux';

import './style.scss';

const ShowList = props => {
  const { className, pageSize, totalItems, onChangePageSize, title, showListHidden, showListPosition } = props;

  return (
    <div className={`showlist__main ${className || ''}`}>
      <div className="showListCont d-flex align-items-center">
        {title && (
          <div className="showingTxt">
            <h3 className="d-inline mr-1">{title}</h3>
          </div>
        )}
        {!showListHidden && (
          <div className={`d-flex align-items-center justify-content-${showListPosition}`} style={{ flex: 1 }}>
            <div className="showingTxt">
              Showing {pageSize > totalItems ? totalItems : pageSize} of {totalItems}{' '}
            </div>
            <div className="form-group showList">
              <select className="form-control" id="sel1" onChange={onChangePageSize}>
                <option value={10}>Show 10</option>
                <option value={20}>Show 20</option>
                <option value={50}>Show 50</option>
              </select>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const mapStateToProps = () => ({});

const mapDispatchToProps = {};

export default connect(mapStateToProps, mapDispatchToProps)(ShowList);
