import React, { Fragment, Component } from 'react';

import { Link, withRouter } from 'react-router-dom';
import { TabContent, TabPane, Nav, NavItem, NavLink } from 'reactstrap';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import Breadcrumb from 'components/ui/breadcrumb';
import Footer from 'components/ui/footer';

import 'rc-time-picker/assets/index.css';
import moment from 'moment';
import TimePicker from 'rc-time-picker';
import TimePickerIcon from 'assets/img/time-picker-icon.png';

import './style.scss';

const format = 'h:mm';

const now = moment()
  .hour(0)
  .minute(0);

function onChange(value) {
  console.log(value && value.format(format));
}

class PrintCallLetter extends Component {
  render() {
    return(
      <>
        <Header />

        <div className="main-content">
          <NavBar active="task" />
          <div className="contentWrapper">
            <Breadcrumb />
            <div className="go-back">
              <a className="cursor-pointer" onClick={this.handleBack}>
                Back to Call Letter
              </a>
            </div>

            <div className="mainBox">
              <div className="row paddingBottom20">
                <div className="col-lg-3 bold-font">Address of owner/occupier</div>
                <div className="col-lg-9 bold-font text-blue">Blk 300, Ang Mo Kio Ave 5, S550300</div>
              </div>
              <div className="row">
                <div className="col-md-3 col-lg-2">
                  <div className="owner-info">
                    <div className="owner-info__head">
                      <div className="row">
                        <div className="col-md-12">Unit</div>
                      </div>
                    </div>
                    <div className="owner-info__body">
                      <div className="row">
                        <div className="col-md-12">01-101</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="row paddingBottom20">
                  <div className="col-lg-3 col-md-3 small-grey-text mr-0">Select Call Letter</div>
                  <div className="col-lg-5 col-md-9">
                    <div className="nea-select-box navtab-select form-group">
                      <select className="form-control" defaultValue="" placeholder="Please select">
                        <option>Cluster</option>
                        <option>Non cluster</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="row paddingBottom20">
                  <div className="col-lg-3 col-md-3 small-grey-text mr-0">Disease Type</div>
                  <div className="col-lg-5 col-md-9">
                    <div className="nea-select-box navtab-select form-group">
                      <select className="form-control" defaultValue="" placeholder="Please select">
                        <option>Dengue</option>
                        <option>Zika</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
              <div className="title bold-font paddingTop10 paddingBottom20">Next round of inspection (optional)</div>
              <div>
                <div className="row paddingBottom20">
                  <div className="col-lg-3 small-grey-text mr-0">Date</div>
                  <div className="col-lg-9 "></div>
                </div>
                <div className="row paddingBottom20">
                  <div className="col-lg-3 col-md-2 small-grey-text mr-0">Time</div>
                  <div className="col-lg-9 col-md-10 ">
                    <div className="time-picker-box">
                      <span className="marginRight20">From</span>
                      <TimePicker
                        showSecond={false}
                        defaultValue={now}
                        className="xxx"
                        onChange={onChange}
                        format={format}
                        clearText=""
                        use24Hours
                        inputReadOnly
                      />
                      <span className="marginRight20 marginLeft30">To</span>
                      <TimePicker
                        showSecond={false}
                        defaultValue={now}
                        className="xxx"
                        onChange={onChange}
                        format={format}
                        clearText=""
                        use24Hours
                        inputReadOnly
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center paddingLeft30 marginTop10 marginBottom50">
              <a href="#" className="btn btn-pri">
                Download
              </a>
            </div>
            <Footer />
          </div>
        </div>
      </>
    );
  }
}

export default PrintCallLetter;
