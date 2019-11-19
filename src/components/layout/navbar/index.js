/* eslint-disable camelcase */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable no-script-url */
import React from 'react';
import { connect } from 'react-redux';
import { withRouter } from 'react-router-dom';

import { UserRole } from 'constants/index';

import NavbarItem from './navbarItem';

import './style.scss';

const { EHI_Admin, EHI_Analyst, RO_Officer, RO_TL, Manager, RCU_Officer, RCU_TL, EPI_Inspector, EPI_COB1 } = UserRole;

const NavBarMenu = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    className: 'dashboard',
    roles: [EHI_Admin, EHI_Analyst, RO_Officer, RO_TL, Manager, RCU_Officer, RCU_TL, EPI_Inspector, EPI_COB1],
  },
  {
    name: 'Claim Task',
    href: '/claim-task',
    className: 'cPool',
    roles: [EHI_Analyst, EPI_Inspector, EPI_COB1],
  },
  {
    name: 'Deposit/Send Samples',
    href: '/vector-inspection/deposit-send-samples',
    className: 'depositSendSample',
    roles: [RO_Officer, RCU_Officer],
  },
  {
    name: 'My Workspace',
    href: '/my-workspace',
    className: 'workspace',
    roles: [EHI_Analyst, RO_Officer, RO_TL, Manager, RCU_Officer, RCU_TL, EPI_Inspector, EPI_COB1],
  },
  {
    name: 'Sample Management',
    className: 'subNav qrySample',
    roles: [EHI_Admin, EHI_Analyst, RO_Officer, RO_TL, RCU_Officer, RCU_TL],
    subMenus: [
      {
        name: 'Receive Sample',
        href: '/sample-identification/receive-sample',
        roles: [EHI_Admin],
      },
      {
        name: 'Query Sample Status',
        href: '/sample-identification/query-sample-status',
        roles: [EHI_Analyst],
      },
      {
        name: 'Query Inspection Form Status',
        href: '/sample-identification/query-inspection-form-status',
        roles: [EHI_Analyst],
      },
      {
        name: 'Track Sample Status',
        href: '/vector-inspection/track-sample-status',
        roles: [RO_Officer, RO_TL, RCU_Officer, RCU_TL],
      },
      {
        name: 'List of Samples ID-ed',
        href: '/vector-inspection/list-of-samples-id-ed',
        roles: [RO_Officer, RO_TL, RCU_TL],
      },
    ],
  },
  {
    name: 'Inspection Management',
    className: 'subNav inspMgmt',
    roles: [RO_Officer, RO_TL, Manager, RCU_Officer, RCU_TL],
    subMenus: [
      {
        name: 'Block Summary',
        href: '/vector-inspection/block-summary',
        roles: [RO_Officer, RO_TL, Manager, RCU_Officer, RCU_TL],
      },
      {
        name: 'Latest Inspection',
        href: '/vector-inspection/latest-inspection',
        roles: [RO_Officer, RO_TL, Manager, RCU_Officer, RCU_TL],
      },
      {
        name: 'Query Inspection Form Status',
        href: '/vector-inspection/query-inspection-form-status',
        roles: [RO_Officer, RO_TL],
      },
      {
        name: 'Query Form 3 Status',
        href: '/vector-inspection/query-form-3-status',
        roles: [RO_Officer, RO_TL, Manager, RCU_Officer, RCU_TL],
      },
      {
        name: 'Query Rodent Inspection',
        href: '/vector-inspection/query-rodent-inspection',
        roles: [RO_Officer, RO_TL, RCU_Officer, RCU_TL],
      },
      {
        name: 'Ground Surveillance for RCC',
        href: '/vector-inspection/ground-surveillance-for-rcc',
        roles: [RO_Officer, RO_TL, RCU_Officer, RCU_TL],
      },
    ],
  },
  {
    name: 'Fogging Audit',
    className: 'subNav foggingAudit',
    roles: [RO_Officer, RO_TL, Manager],
    subMenus: [
      {
        name: 'Ad Hoc Fogging Audit',
        href: '/fogging-audit/ad-hoc',
        roles: [Manager],
      },
      {
        name: 'Query Fogging',
        href: '/fogging-audit/query-fogging',
        roles: [RO_Officer, RO_TL, Manager],
      },
    ],
  },
  {
    name: 'Rodent Audit',
    className: 'subNav rodentAudit',
    roles: [RO_TL, Manager],
    subMenus: [
      {
        name: 'Ad Hoc Rodent Audit',
        href: '/rodent-audit/ad-hoc',
        roles: [Manager],
      },
      {
        name: 'Query Audit Task',
        href: '/rodent-audit/query-audit-task',
        roles: [RO_TL, Manager],
      },
      {
        name: 'Query Late Submission',
        href: '/rodent-audit/query-late-submission',
        roles: [RO_TL, Manager],
      },
    ],
  },
];

const Dashboard = {
  name: 'Dashboard',
  href: '/dashboard',
  className: 'dashboard',
};

const MyWorkspace = {
  name: 'My Workspace',
  href: '/my-workspace',
  className: 'workspace',
};

const ClaimTask = {
  name: 'Claim Task',
  href: '/claim-task',
  className: 'cPool',
};

const EHI_Admin_Menu = [
  Dashboard,
  {
    name: 'Sample Management',
    className: 'subNav qrySample',
    subMenus: [
      {
        name: 'Receive Sample',
        href: '/sample-identification/receive-sample',
      },
    ],
  },
];

const EHI_Analyst_Menu = [
  Dashboard,
  ClaimTask,
  MyWorkspace,
  {
    name: 'Sample Management',
    className: 'subNav qrySample',
    subMenus: [
      // {
      //   name: 'Receive Sample',
      //   href: '/sample-identification/receive-sample',
      // },
      {
        name: 'Query Sample Status',
        href: '/sample-identification/query-sample-status',
      },
      {
        name: 'Query Inspection Form Status',
        href: '/sample-identification/query-inspection-form-status',
      },
    ],
  },
];

const RO_Officer_Menu = [
  Dashboard,
  {
    name: 'Deposit/Send Samples',
    href: '/vector-inspection/deposit-send-samples',
    className: 'depositSendSample',
  },
  MyWorkspace,
  {
    name: 'Sample Management',
    className: 'subNav qrySample',
    subMenus: [
      {
        name: 'Track Sample Status',
        href: '/vector-inspection/track-sample-status',
      },
      {
        name: 'List of Samples ID-ed',
        href: '/vector-inspection/list-of-samples-id-ed',
      },
    ],
  },
  {
    name: 'Inspection Management',
    className: 'subNav inspMgmt',
    subMenus: [
      {
        name: 'Block Summary',
        href: '/vector-inspection/block-summary/search',
      },
      {
        name: 'Latest Inspection',
        href: '/vector-inspection/latest-inspection/search',
      },
      {
        name: 'Query Inspection Form Status',
        href: '/vector-inspection/query-inspection-form-status',
      },
      {
        name: 'Query Form 3 Status',
        href: '/vector-inspection/query-form-3-status',
      },
      {
        name: 'Query Rodent Inspection',
        href: '/vector-inspection/query-rodent-inspection',
      },
      {
        name: 'Ground Surveillance for RCC',
        href: '/vector-inspection/ground-surveillance-for-rcc',
      },
    ],
  },
  {
    name: 'Fogging Audit',
    className: 'subNav foggingAudit',
    subMenus: [
      {
        name: 'Query Fogging',
        href: '/fogging-audit/query-fogging',
      },
    ],
  },
];

const RO_TL_Menu = [
  Dashboard,
  MyWorkspace,
  {
    name: 'Sample Management',
    className: 'subNav qrySample',
    subMenus: [
      {
        name: 'Track Sample Status',
        href: '/vector-inspection/track-sample-status',
      },
      {
        name: 'List of Samples ID-ed',
        href: '/vector-inspection/list-of-samples-id-ed',
      },
    ],
  },
  {
    name: 'Inspection Management',
    className: 'subNav inspMgmt',
    subMenus: [
      {
        name: 'Block Summary',
        href: '/vector-inspection/block-summary/search',
      },
      {
        name: 'Latest Inspection',
        href: '/vector-inspection/latest-inspection/search',
      },
      {
        name: 'Query Inspection Form Status',
        href: '/vector-inspection/query-inspection-form-status',
      },
      {
        name: 'Query Form 3 Status',
        href: '/vector-inspection/query-form-3-status',
      },
      {
        name: 'Query Rodent Inspection',
        href: '/vector-inspection/query-rodent-inspection',
      },
      {
        name: 'Ground Surveillance for RCC',
        href: '/vector-inspection/ground-surveillance-for-rcc',
      },
    ],
  },
  {
    name: 'Fogging Audit',
    className: 'subNav foggingAudit',
    subMenus: [
      {
        name: 'Query Fogging',
        href: '/fogging-audit/query-fogging',
      },
    ],
  },
  {
    name: 'Rodent Audit',
    className: 'subNav rodentAudit',
    subMenus: [
      {
        name: 'Query Audit Task',
        href: '/rodent-audit/query-audit-task',
      },
      {
        name: 'Query Late Submission',
        href: '/rodent-audit/query-late-submission',
      },
    ],
  },
];

const Manager_Menu = [
  Dashboard,
  MyWorkspace,
  {
    name: 'Inspection Management',
    className: 'subNav inspMgmt',
    subMenus: [
      {
        name: 'Block Summary',
        href: '/vector-inspection/block-summary/search',
      },
      {
        name: 'Latest Inspection',
        href: '/vector-inspection/latest-inspection/search',
      },
      {
        name: 'Query Form 3 Status',
        href: '/vector-inspection/query-form-3-status',
      },
    ],
  },
  {
    name: 'Fogging Audit',
    className: 'subNav foggingAudit',
    subMenus: [
      {
        name: 'Ad Hoc Fogging Audit',
        href: '/fogging-audit/ad-hoc',
      },
      {
        name: 'Query Fogging',
        href: '/fogging-audit/query-fogging',
      },
    ],
  },
  {
    name: 'Rodent Audit',
    className: 'subNav rodentAudit',
    subMenus: [
      {
        name: 'Ad Hoc Rodent Audit',
        href: '/rodent-audit/ad-hoc',
      },
      {
        name: 'Query Audit Task',
        href: '/rodent-audit/query-audit-task',
      },
      {
        name: 'Query Late Submission',
        href: '/rodent-audit/query-late-submission',
      },
    ],
  },
];

const RCU_Officer_Menu = [
  Dashboard,
  {
    name: 'Deposit/Send Samples',
    href: '/vector-inspection/deposit-send-samples',
    className: 'depositSendSample',
  },
  MyWorkspace,
  {
    name: 'Sample Management',
    className: 'subNav qrySample',
    subMenus: [
      {
        name: 'Track Sample Status',
        href: '#',
      },
    ],
  },
  {
    name: 'Inspection Management',
    className: 'subNav inspMgmt',
    subMenus: [
      {
        name: 'Block Summary',
        href: '/vector-inspection/block-summary/search',
      },
      {
        name: 'Latest Inspection',
        href: '/vector-inspection/latest-inspection/search',
      },
      {
        name: 'Query Form 3 Status',
        href: '/vector-inspection/query-form-3-status',
      },
      {
        name: 'Query Rodent Inspection',
        href: '/vector-inspection/query-rodent-inspection',
      },
      {
        name: 'Ground Surveillance for RCC',
        href: '/vector-inspection/ground-surveillance-for-rcc',
      },
    ],
  },
];

const RCU_TL_Menu = [
  Dashboard,
  MyWorkspace,
  {
    name: 'Sample Management',
    className: 'subNav qrySample',
    subMenus: [
      {
        name: 'Track Sample Status',
        href: '#',
      },
      {
        name: 'List of Samples ID-ed',
        href: '/vector-inspection/list-of-samples-id-ed',
      },
    ],
  },
  {
    name: 'Inspection Management',
    className: 'subNav inspMgmt',
    subMenus: [
      {
        name: 'Block Summary',
        href: '/vector-inspection/block-summary/search',
      },
      {
        name: 'Latest Inspection',
        href: '/vector-inspection/latest-inspection/search',
      },
      {
        name: 'Query Form 3 Status',
        href: '/vector-inspection/query-form-3-status',
      },
      {
        name: 'Query Rodent Inspection',
        href: '/vector-inspection/query-rodent-inspection',
      },
      {
        name: 'Ground Surveillance for RCC',
        href: '/vector-inspection/ground-surveillance-for-rcc',
      },
    ],
  },
];

const EPI_Inspector_Menu = [Dashboard, ClaimTask, MyWorkspace];

const EPI_COB1_Menu = [Dashboard, ClaimTask, MyWorkspace];

const NavBar = props => {
  const { className, showMenu, active, userRole } = props;
  console.log('TCL: userRole', userRole);

  // const getMenuByRole = () => {
  //   switch (userRole) {
  //     case UserRole.EHI_Admin:
  //       return EHI_Admin_Menu;
  //     case UserRole.EHI_Analyst:
  //       return EHI_Analyst_Menu;
  //     case UserRole.RO_Officer:
  //       return RO_Officer_Menu;
  //     case UserRole.RO_TL:
  //       return RO_TL_Menu;
  //     case UserRole.Manager:
  //       return Manager_Menu;
  //     case UserRole.RCU_Officer:
  //       return RCU_Officer_Menu;
  //     case UserRole.RCU_TL:
  //       return RCU_TL_Menu;
  //     case UserRole.EPI_Inspector:
  //       return EPI_Inspector_Menu;
  //     case UserRole.EPI_COB1:
  //       return EPI_COB1_Menu;
  //     default:
  //       return [];
  //   }
  // };

  const renderMenu = () => {
    return (
      <>
        {NavBarMenu.filter(menu => menu.roles.includes(userRole)).map((menu, index) => (
          <NavbarItem key={`navbar_menu_${index + 1}`} item={menu} active={active} userRole={userRole} />
        ))}
      </>
    );

    // const roleMenus = getMenuByRole();
    // return (
    //   <>
    //     {roleMenus &&
    //       roleMenus.map((menu, mIndex) => <NavbarItem key={`navbar_menu_${mIndex + 1}`} item={menu} active={active} />)}
    //   </>
    // );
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
      <div className="leftNavCont bg-dark-blue cbp-spmenu cbp-spmenu-vertical cbp-spmenu-left" id="cbp-spmenu-s1">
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

export default connect(mapStateToProps, mapDispatchToProps)(withRouter(NavBar));
