/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react';
import { connect } from 'react-redux';

// import './style.scss';

const ShowList = props => {
  const { className } = props;

  return (
    <div className={`showlist__main ${className || ''}`}>
      <div className="showListCont">
        <div className="showingTxt"> Showing 10 of 50 </div>
        <div className="form-group showList">
          <select className="form-control" id="sel1">
            <option>Show 10</option>
            <option>Show 20</option>
            <option>Show 30</option>
            <option>Show 40</option>
          </select>
        </div>
      </div>
    </div>
  );
};

const mapStateToProps = () => ({});

const mapDispatchToProps = {};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(ShowList);
