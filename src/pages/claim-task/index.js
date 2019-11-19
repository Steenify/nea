import React from 'react';
import { getData } from 'utils';
import { UserRole } from 'constants/index';

import EHIAnalyst from 'modules/claim-task/ehi-analyst';
import EPIInspector from 'modules/claim-task/epi-inspector';
import EPICOB1 from 'modules/claim-task/epi-cob1';

const ClaimTask = props => {
  const userRole = getData('userRole');

  switch (userRole) {
    case UserRole.EHI_Analyst: {
      return <EHIAnalyst />;
    }
    case UserRole.RCU_Officer:
    case UserRole.RO_Officer: {
      return <></>;
    }
    case UserRole.RO_TL: {
      return <></>;
    }
    case UserRole.RCU_TL: {
      return <></>;
    }
    case UserRole.Manager: {
      return <></>;
    }
    case UserRole.EPI_Inspector: {
      return <EPIInspector />;
    }
    case UserRole.EPI_COB1: {
      return <EPICOB1 />;
    }

    default:
      return <></>;
  }
};

export default ClaimTask;
