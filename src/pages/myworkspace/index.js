import React, { useState, useEffect } from 'react';
import { getData } from 'utils';
import { UserRole } from 'constants/index';

import EHIAnalystWorkspace from 'modules/myWorkspace/ehiAnalyst';
import ROOfficerWorkspace from 'modules/myWorkspace/roOfficer';
import ROTeamLeaderWorkspace from 'modules/myWorkspace/roTeamLeader';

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

    default:
      return <></>;
  }
};

export default MyWorkspace;
