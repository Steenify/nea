import React from 'react';
import { getData } from 'utils';
import { UserRole } from 'constants/index';

import EHIAnalystWorkspace from 'modules/myWorkspace/ehiAnalyst';
import ROOfficerWorkspace from 'modules/myWorkspace/roOfficer';
import ROTeamLeaderWorkspace from 'modules/myWorkspace/roTeamLeader';
import RCUTeamLeaderWorkspace from 'modules/myWorkspace/rcuTeamLeader';
import ManagerWorkspace from 'modules/myWorkspace/manager';
import EPIInspectorWorkspace from 'modules/myWorkspace/epi-inspector';
import EPICOB1Workspace from 'modules/myWorkspace/epi-cob1';

const MyWorkspace = props => {
  const userRole = getData('userRole');

  switch (userRole) {
    case UserRole.EHI_Analyst: {
      return <EHIAnalystWorkspace />;
    }
    case UserRole.RCU_Officer:
    case UserRole.RO_Officer: {
      return <ROOfficerWorkspace />;
    }
    case UserRole.RO_TL: {
      return <ROTeamLeaderWorkspace />;
    }
    case UserRole.RCU_TL: {
      return <RCUTeamLeaderWorkspace />;
    }
    case UserRole.Manager: {
      return <ManagerWorkspace />;
    }
    case UserRole.EPI_Inspector: {
      return <EPIInspectorWorkspace />;
    }
    case UserRole.EPI_COB1: {
      return <EPICOB1Workspace />;
    }

    default:
      return <></>;
  }
};

export default MyWorkspace;
