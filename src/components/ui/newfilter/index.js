import React from 'react';
import FilterToggle from '../filtertoggle';
import Searh from '../search';

import './style.scss';

const Newfilter = () => (
  <div className="navbar navbar-expand filterMainWrapper">
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav searchFilter">
        <li>
          <Searh />
        </li>
      </ul>
      <FilterToggle className="navbar-nav filterWrapper ml-auto" />
      <ul className="navbar-nav sortWrapper">
        <li className="nav-item dropdown position-static">
          <a
            className="nav-link dropdown-toggle"
            href="#"
            id="navbarDropdown"
            role="button"
            data-toggle="dropdown"
            aria-haspopup="true"
            aria-expanded="false"
          >
            Sort: Sent as at
          </a>
          <div className="dropdown-menu" aria-labelledby="navbarDropdown">
            <div className="clearfix">
              <div className="sortList">
                <ul>
                  <li>
                    <a href="#">Premise</a>
                  </li>
                  <li>
                    <a href="#">Division</a>
                  </li>
                  <li className="active">
                    <a href="#">Task ID</a>
                  </li>
                  <li>
                    <a href="#">Address</a>
                  </li>
                  <li>
                    <a href="#">Trap Code</a>
                  </li>
                  <li>
                    <a href="#">Eweek</a>
                  </li>
                  <li>
                    <a href="#">Sample Bottles</a>
                  </li>
                  <li>
                    <a href="#">Specimen</a>
                  </li>
                  <li>
                    <a href="#">Status</a>
                  </li>
                </ul>
              </div>
              <div className="sortBtnsCont clearfix">
                <div className="sortBtns">
                  <a href="#" className="btn btn-pri">
                    Ascending
                  </a>
                </div>
                <div className="sortBtns">
                  <a href="#" className="btn btn-sec">
                    Descending
                  </a>
                </div>
              </div>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </div>
);

export default Newfilter;
