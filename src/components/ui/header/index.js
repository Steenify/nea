/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable no-script-url */
import React from 'react';
import { connect } from 'react-redux';
// import { Link } from 'react-router-dom';
import { ReactComponent as Avatar } from 'assets/svg/avatar.svg';
import { ReactComponent as Bell } from 'assets/svg/bell.svg';
import { common } from 'assets';
import './style.scss';

const Header = (props) => {
  const { className } = props;

  return (
    <header className={`header__main ${className || ''}`}>
      <div className="bg-light-grey govtSite">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <img src={common.national__icon} alt="national__icon" />
              {'A Singapore Government Agency Website'}
            </div>
          </div>
        </div>
      </div>
      <div className="header">
        <div className="container">
          <div className="row paddingTop10 paddingBottom10">
            <div className="col-md-3">
              <a href="#" title="NEA">
                <img src={common.logo} alt="NEA" style={{ width: '160px' }} />
              </a>
            </div>
            <div className="col-md-9 text-right">
              <ul className="headerRHS">
                <li>
                  <ul className="fontIncrease">
                    <li><a className="smallFont" href="#">A</a></li>
                    <li><a className="mediumFont" href="#">A</a></li>
                    <li><a className="bigFont" href="#">A</a></li>
                  </ul>
                </li>
                <li>
                  <Avatar style={{ width: '35px', paddingRight: '5px' }} />
                  <div className="userName">Ben Wong</div>
                </li>
                <li><Bell style={{ width: '25px' }} /></li>
                <li className="ipadNavCont">
                  <div className="ipadNav">
                    <span />
                    <span />
                    <span />
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

const mapStateToProps = () => ({});

const mapDispatchToProps = {};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(Header);
