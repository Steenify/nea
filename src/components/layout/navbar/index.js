/* eslint-disable camelcase */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable no-script-url */
import React from 'react';
import { connect } from 'react-redux';
import { withRouter, Link } from 'react-router-dom';

import { UserRole } from 'constants/index';

import './style.scss';

const MenuType = {
  nav: 'NAV',
  subNav: 'SUBNAV',
};

const Admin_Menu = [
  {
    name: 'Dashboard',
    type: MenuType.nav,
    href: '/dashboard',
    className: 'dashboard',
  },
  {
    name: 'Claim Task',
    type: MenuType.nav,
    href: '/sample-identification/claim-task',
    className: 'cPool',
  },
  {
    name: 'Sample Management',
    type: MenuType.subNav,
    className: 'subNav qrySample',
    subMenus: [
      {
        name: 'Receive Sample',
        type: MenuType.nav,
        href: '/sample-identification/receive-sample',
      },
      {
        name: 'Query Sample Status',
        type: MenuType.nav,
        href: '/sample-identification/query-sample-status',
      },
      {
        name: 'Query Inspection Form Status',
        type: MenuType.nav,
        href: '/sample-identification/query-inspection-form-status',
      },
    ],
  },
];

const EHI_Admin_Menu = [
  {
    name: 'Dashboard',
    type: MenuType.nav,
    href: '/dashboard',
    className: 'dashboard',
  },
  {
    name: 'Sample Management',
    type: MenuType.subNav,
    className: 'subNav qrySample',
    subMenus: [
      {
        name: 'Receive Sample',
        type: MenuType.nav,
        href: '/sample-identification/receive-sample',
      },
    ],
  },
];

const EHI_Analyst_Menu = [
  {
    name: 'Dashboard',
    type: MenuType.nav,
    href: '/dashboard',
    className: 'dashboard',
  },
  {
    name: 'Claim Task',
    type: MenuType.nav,
    href: '/sample-identification/claim-task',
    className: 'cPool',
  },
  {
    name: 'My Workspace',
    type: MenuType.nav,
    href: '/my-workspace',
    className: 'workspace',
  },
  {
    name: 'Sample Management',
    type: MenuType.subNav,
    className: 'subNav qrySample',
    subMenus: [
      // {
      //   name: 'Receive Sample',
      //   type: MenuType.nav,
      //   href: '/sample-identification/receive-sample',
      // },
      {
        name: 'Query Sample Status',
        type: MenuType.nav,
        href: '/sample-identification/query-sample-status',
      },
      {
        name: 'Query Inspection Form Status',
        type: MenuType.nav,
        href: '/sample-identification/query-inspection-form-status',
      },
    ],
  },
];

const RO_Officer_Menu = [
  {
    name: 'Dashboard',
    type: MenuType.nav,
    href: '/dashboard',
    className: 'dashboard',
  },
  {
    name: 'Deposit/Send Sample',
    type: MenuType.nav,
    href: '/vector-inspection/deposit-send-samples',
    className: 'cPool',
  },
  {
    name: 'My Workspace',
    type: MenuType.nav,
    href: '/my-workspace',
    className: 'workspace',
  },
  {
    name: 'Sample Management',
    type: MenuType.subNav,
    className: 'subNav qrySample',
    subMenus: [
      {
        name: 'Track Sample Status',
        type: MenuType.nav,
        href: '#',
      },
    ],
  },
  {
    name: 'Inspection Management',
    type: MenuType.subNav,
    className: 'subNav qrySample',
    subMenus: [
      {
        name: 'Block Summary',
        type: MenuType.nav,
        href: '/vector-inspection/block-summary',
      },
      {
        name: 'Latest Inspection',
        type: MenuType.nav,
        href: '',
      },
      {
        name: 'Query Inspection Form Status',
        type: MenuType.nav,
        href: '/vector-inspection/query-inspection-form-status',
      },
      {
        name: 'Query Form 3 Status',
        type: MenuType.nav,
        href: '',
      },
      {
        name: 'Query Rodent Inspection',
        type: MenuType.nav,
        href: '/vector-inspection/query-rodent-inspection',
      },
      {
        name: 'Ground Surveilliance for RCC',
        type: MenuType.nav,
        href: '/vector-inspection/ground-surveillance-for-rcc',
      },
    ],
  },
  {
    name: 'Fogging Audit',
    type: MenuType.subNav,
    className: 'subNav qrySample',
    subMenus: [
      {
        name: 'Query Fogging',
        type: MenuType.nav,
        href: '/vector-inspection/query-fogging',
      },
    ],
  },
];

const RO_TL_Menu = [
  {
    name: 'Dashboard',
    type: MenuType.nav,
    href: '/dashboard',
    className: 'dashboard',
  },
  {
    name: 'My Workspace',
    type: MenuType.nav,
    href: '/my-workspace',
    className: 'workspace',
  },
  {
    name: 'Sample Management',
    type: MenuType.subNav,
    className: 'subNav qrySample',
    subMenus: [
      {
        name: 'Track Sample Status',
        type: MenuType.nav,
        href: '#',
      },
      {
        name: 'List of Samples ID-ed',
        type: MenuType.nav,
        href: '#',
      },
    ],
  },
  {
    name: 'Inspection Management',
    type: MenuType.subNav,
    className: 'subNav qrySample',
    subMenus: [
      {
        name: 'Block Summary',
        type: MenuType.nav,
        href: '/vector-inspection/block-summary',
      },
      {
        name: 'Latest Inspection',
        type: MenuType.nav,
        href: '',
      },
      {
        name: 'Query Inspection Form Status',
        type: MenuType.nav,
        href: '/vector-inspection/query-inspection-form-status',
      },
      {
        name: 'Query Form 3 Status',
        type: MenuType.nav,
        href: '',
      },
      {
        name: 'Query Rodent Inspection',
        type: MenuType.nav,
        href: '/vector-inspection/query-rodent-inspection',
      },
      {
        name: 'Ground Surveilliance for RCC',
        type: MenuType.nav,
        href: '/vector-inspection/ground-surveillance-for-rcc',
      },
    ],
  },
  {
    name: 'Fogging Audit',
    type: MenuType.subNav,
    className: 'subNav qrySample',
    subMenus: [
      {
        name: 'Query Fogging',
        type: MenuType.nav,
        href: '/vector-inspection/query-fogging',
      },
    ],
  },
  {
    name: 'Rodent Audit',
    type: MenuType.subNav,
    className: 'subNav qrySample',
    subMenus: [
      {
        name: 'Query Audit Task',
        type: MenuType.nav,
        href: '/vector-inspection/query-audit-task',
      },
      {
        name: 'Query Late Submission',
        type: MenuType.nav,
        href: '/vector-inspection/query-late-submission',
      },
    ],
  },
];

const Manager_Menu = [
  {
    name: 'Dashboard',
    type: MenuType.nav,
    href: '/dashboard',
    className: 'dashboard',
  },
  {
    name: 'My Workspace',
    type: MenuType.nav,
    href: '/my-workspace',
    className: 'workspace',
  },
  {
    name: 'Inspection Management',
    type: MenuType.subNav,
    className: 'subNav qrySample',
    subMenus: [
      {
        name: 'Block Summary',
        type: MenuType.nav,
        href: '/vector-inspection/block-summary',
      },
      {
        name: 'Latest Inspection',
        type: MenuType.nav,
        href: '',
      },
      {
        name: 'Query Form 3 Status',
        type: MenuType.nav,
        href: '',
      },
    ],
  },
  {
    name: 'Fogging Audit',
    type: MenuType.subNav,
    className: 'subNav qrySample',
    subMenus: [
      {
        name: 'Ad Hoc Fogging Audit',
        type: MenuType.nav,
        href: '',
      },
      {
        name: 'Query Fogging',
        type: MenuType.nav,
        href: '/vector-inspection/query-fogging',
      },
    ],
  },
  {
    name: 'Rodent Audit',
    type: MenuType.subNav,
    className: 'subNav qrySample',
    subMenus: [
      {
        name: 'Ad Hoc Rodent Audit',
        type: MenuType.nav,
        href: '#',
      },
      {
        name: 'Query Audit Task',
        type: MenuType.nav,
        href: '/vector-inspection/query-audit-task',
      },
      {
        name: 'Query Late Submission',
        type: MenuType.nav,
        href: '/vector-inspection/query-late-submission',
      },
    ],
  },
];

const RCU_Officer_Menu = [
  {
    name: 'Dashboard',
    type: MenuType.nav,
    href: '/dashboard',
    className: 'dashboard',
  },
  {
    name: 'Deposit/Send Sample',
    type: MenuType.nav,
    href: '/vector-inspection/deposit-send-samples',
    className: 'cPool',
  },
  {
    name: 'My Workspace',
    type: MenuType.nav,
    href: '/my-workspace',
    className: 'workspace',
  },
  {
    name: 'Sample Management',
    type: MenuType.subNav,
    className: 'subNav qrySample',
    subMenus: [
      {
        name: 'Track Sample Status',
        type: MenuType.nav,
        href: '#',
      },
    ],
  },
  {
    name: 'Inspection Management',
    type: MenuType.subNav,
    className: 'subNav qrySample',
    subMenus: [
      {
        name: 'Block Summary',
        type: MenuType.nav,
        href: '/vector-inspection/block-summary',
      },
      {
        name: 'Latest Inspection',
        type: MenuType.nav,
        href: '',
      },
      {
        name: 'Query Form 3 Status',
        type: MenuType.nav,
        href: '',
      },
      {
        name: 'Query Rodent Inspection',
        type: MenuType.nav,
        href: '/vector-inspection/query-rodent-inspection',
      },
      {
        name: 'Ground Surveilliance for RCC',
        type: MenuType.nav,
        href: '/vector-inspection/ground-surveillance-for-rcc',
      },
    ],
  },
];

const RCU_TL_Menu = [
  {
    name: 'Dashboard',
    type: MenuType.nav,
    href: '/dashboard',
    className: 'dashboard',
  },
  {
    name: 'My Workspace',
    type: MenuType.nav,
    href: '/my-workspace',
    className: 'workspace',
  },
  {
    name: 'Sample Management',
    type: MenuType.subNav,
    className: 'subNav qrySample',
    subMenus: [
      {
        name: 'Track Sample Status',
        type: MenuType.nav,
        href: '#',
      },
      {
        name: 'List of Samples ID-ed',
        type: MenuType.nav,
        href: '#',
      },
    ],
  },
  {
    name: 'Inspection Management',
    type: MenuType.subNav,
    className: 'subNav qrySample',
    subMenus: [
      {
        name: 'Block Summary',
        type: MenuType.nav,
        href: '/vector-inspection/block-summary',
      },
      {
        name: 'Latest Inspection',
        type: MenuType.nav,
        href: '',
      },
      {
        name: 'Query Form 3 Status',
        type: MenuType.nav,
        href: '',
      },
      {
        name: 'Query Rodent Inspection',
        type: MenuType.nav,
        href: '/vector-inspection/query-rodent-inspection',
      },
      {
        name: 'Ground Surveilliance for RCC',
        type: MenuType.nav,
        href: '/vector-inspection/ground-surveillance-for-rcc',
      },
    ],
  },
];

const NavBar = props => {
  const { className, showMenu, active, userRole } = props;
  console.log('TCL: userRole', userRole);

  const getMenuByRole = () => {
    switch (userRole) {
      case UserRole.Admin:
        return Admin_Menu;
      case UserRole.EHI_Admin:
        return EHI_Admin_Menu;
      case UserRole.EHI_Analyst:
        return EHI_Analyst_Menu;
      case UserRole.RO_Officer:
        return RO_Officer_Menu;
      case UserRole.RO_TL:
        return RO_TL_Menu;
      case UserRole.Manager:
        return Manager_Menu;
      case UserRole.RCU_Officer:
        return RCU_Officer_Menu;
      case UserRole.RCU_TL:
        return RCU_TL_Menu;
      default:
        return [];
    }
  };

  const renderMenu = () => {
    const roleMenus = getMenuByRole();
    return (
      <>
        {roleMenus &&
          roleMenus.map((menu, mIndex) => {
            if (menu.type === MenuType.nav) {
              return (
                <li
                  key={`navbar_menu_${mIndex + 1}`}
                  className={`${menu.className} ${active === menu.name ? 'active' : ''}`}
                >
                  {/* <Link className="downArrow" to={menu.href}>{menu.name}</Link> */}
                  <Link to={menu.href}>{menu.name}</Link>
                </li>
              );
            }

            return (
              <li
                key={`navbar_menu_${mIndex + 1}`}
                className={`${menu.className} ${active === menu.name ? 'active' : ''}`}
              >
                <a className="upArrow" href="javascript:void(0)">
                  {menu.name}
                </a>

                <ul className="subNav subNavCont">
                  {menu.subMenus &&
                    menu.subMenus.map((subMenu, sIndex) => (
                      <li
                        key={`navbar_menu_${mIndex + 1}_submenu_${sIndex + 1}`}
                        className={`${active === subMenu.name ? 'active' : ''}`}
                      >
                        <Link to={subMenu.href}>{subMenu.name}</Link>
                      </li>
                    ))}
                </ul>
              </li>
            );
          })}
      </>
    );
  };

  return (
    <nav className={`nav__main ${className || ''}`}>
      <div className={`overlay ${showMenu ? '' : 'hidden'}`} />
      <div className={`menuWrapper ${showMenu ? '' : 'hidden'}`}>
        <div className="container">
          <div className="iMenu">
            <div className="iNavTitle">Vector Control System 2</div>
            <ul>{renderMenu()}</ul>
          </div>
        </div>
      </div>
      <div className="leftNavCont bg-blue cbp-spmenu cbp-spmenu-vertical cbp-spmenu-left" id="cbp-spmenu-s1">
        <div>
          <div className="leftNavTitle">Vector Control System 2</div>
          <ul className="leftNav"> {renderMenu()} </ul>
        </div>
      </div>
    </nav>
  );
};

NavBar.defaultProps = {
  active: '',
  userRole: 'Admin',
};

const mapStateToProps = ({ global }, ownProps) => ({
  ...ownProps,
  showMenu: global.ui.showMenu,
  userRole: global.ui.userRole,
});

const mapDispatchToProps = {};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withRouter(NavBar));
