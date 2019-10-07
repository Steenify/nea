/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable no-script-url */
import React, { Component } from 'react';
import { TabContent, TabPane, Nav, NavItem, NavLink, UncontrolledCollapse, Button, CardBody, Card } from 'reactstrap';
import classnames from 'classnames';
import { Link } from 'react-router-dom';

import { connect } from 'react-redux';

import './style.scss';

class TabNav extends Component {
  constructor(props) {
    super(props);
  }

  render() {
    const { className, onToggleTab, activeTab, menu } = this.props;
    return (
      <Nav tabs>
        {
          menu.map((menu, index) => (
            <NavItem key={index}>
              <NavLink
                className={classnames({ active: activeTab === index + '' })}
                onClick={() => { onToggleTab(index + ''); }}
              >
                { menu }
              </NavLink>
            </NavItem>
          ))
        }
      </Nav>
    );
  }
};

const mapStateToProps = () => ({});

const mapDispatchToProps = {};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(TabNav);
