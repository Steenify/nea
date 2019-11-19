import React, { Component } from 'react';

import { Link, withRouter } from 'react-router-dom';
import { TabContent, TabPane, Nav, NavItem, NavLink } from 'reactstrap';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import Breadcrumb from 'components/ui/breadcrumb';
import Footer from 'components/ui/footer';

import './style.scss';

const InsertS35 = props => {
  return (
    <>
      <Header />
      <div className="main-content">
        <NavBar active="task" />
        <div className="contentWrapper">
          <Breadcrumb />
          <div className="go-back">
            <a className="cursor-pointer">Back to Insert Call Letter</a>
          </div>
          <div className="mainBox">
            <div className="row paddingBottom20">
              <div className="col-lg-3 bold-font">Address of Owner/Occupier</div>
              <div className="col-lg-9 bold-font text-blue">Blk 300, Ang Mo Kio Ave 5, S550300</div>
            </div>
            <div>
              <table className="simpleTbl">
                <tr>
                  <td align="center" valign="middle">Unit</td>
                  <td align="center" valign="middle">Latest Inspection Date</td>
                  <td align="center" valign="middle">Status</td>
                  <td align="center" valign="middle">Reason</td>
                </tr>
                <tr>
                  <td align="center" valign="top">10-101</td>
                  <td align="center" valign="top">01/01/2019</td>
                  <td align="center" valign="top">Refused Entry</td>
                  <td align="left" valign="middle">
                    <div className="nea-select-box navtab-select form-group">
                      <select className="form-control" defaultValue="" placeholder="Please select">
                        <option>Select</option>
                        <option>S35 already served</option>
                        <option>S35 not required</option>
                        <option>Others</option>
                      </select>
                    </div>
                    <div className="marginTop10 marginBottom10">Date picker needs to add</div>
                    <div>
                      <textarea className="textareaField"></textarea>
                    </div>
                    <div className="uploadBtn marginTop10"><a href="#">Upload Document</a></div>
                  </td>
                </tr>
                <tr>
                  <td align="center" valign="top">10-101</td>
                  <td align="center" valign="top">01/01/2019</td>
                  <td align="center" valign="top">Refused Entry</td>
                  <td align="left" valign="middle">
                    <div className="nea-select-box navtab-select form-group">
                      <select className="form-control" defaultValue="" placeholder="Please select">
                        <option>Select</option>
                        <option>S35 already served</option>
                        <option>S35 not required</option>
                        <option>Others</option>
                      </select>
                    </div>
                    <div className="marginTop10 marginBottom10">Date picker needs to add</div>
                    <div>
                      <textarea className="textareaField"></textarea>
                    </div>
                    <div className="uploadBtn marginTop10"><a href="#">Upload Document</a></div>
                  </td>
                </tr>
                <tr>
                  <td align="center" valign="top">10-101</td>
                  <td align="center" valign="top">01/01/2019</td>
                  <td align="center" valign="top">Refused Entry</td>
                  <td align="left" valign="middle">
                    <div className="nea-select-box navtab-select form-group">
                      <select className="form-control" defaultValue="" placeholder="Please select">
                        <option>Select</option>
                        <option>S35 already served</option>
                        <option>S35 not required</option>
                        <option>Others</option>
                      </select>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td align="center" valign="top">10-101</td>
                  <td align="center" valign="top">01/01/2019</td>
                  <td align="center" valign="top">Refused Entry</td>
                  <td align="left" valign="middle">
                    <div className="nea-select-box navtab-select form-group">
                      <select className="form-control" defaultValue="" placeholder="Please select">
                        <option>Select</option>
                        <option>S35 already served</option>
                        <option>S35 not required</option>
                        <option>Others</option>
                      </select>
                    </div>
                  </td>
                </tr>
              </table>
            </div>
            <div className="text-center paddingTop30">
              <a href="" className="btn btn-pri">Submit</a>
            </div>
          </div>
          <Footer />
        </div>
      </div>
    </>
  )
}

export default InsertS35;
