import React, { Fragment, Component } from 'react';
import { TabContent, TabPane, Nav, NavItem, NavLink, UncontrolledCollapse, Button, CardBody, Card } from 'reactstrap';
import { Link } from 'react-router-dom';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import TabNav from 'components/ui/tabnav';
import BreadCrumb from 'components/ui/breadcrumb';
import Footer from 'components/ui/footer';

import ShowList from 'components/ui/showlist';
import Filter from 'components/ui/filter';
import Tables from 'components/ui/tables';
import Pagination from 'components/common/pagination';

import './style.scss';

class DepositSendSamples extends Component {
  constructor(props) {
    super(props);

    this.toggle = this.toggle.bind(this);
    this.state = {
      activeTab: '0'
    };
  }

  toggle(tab) {
    if (this.state.activeTab !== tab) {
      this.setState({
        activeTab: tab
      });
    }
  }

  render () {
    return (
      <Fragment>
        <Header />
        <div className="main-content workspace__main">
          <NavBar active="workspace" />
          <div className="contentWrapper">
            <BreadCrumb />
            <div className="paddingBottom50">
                <div className="main-title">
                    <h1>Deposit / Send Samples</h1>
                </div>
                <Filter />
                <ShowList />
                <Tables />
                <Pagination />
            </div>
            <Footer />
          </div>
        </div>
      </Fragment>
    )
  }
}

export default DepositSendSamples;
