import React from 'react';
import { connect } from 'react-redux';
// import { Link } from 'react-router-dom';
// import { header } from 'assets';
import './style.scss';

const Header = (props) => {
  const { className } = props;

  return (
    <header className={`header__main ${className}`}>
      this is header
    </header>
  );
};

const mapStateToProps = () => ({});

const mapDispatchToProps = {};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(Header);
