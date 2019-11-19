import React, { Fragment, Component, useState, useEffect } from 'react';

import { Link, withRouter, Redirect } from 'react-router-dom';
import { TabContent, TabPane, Nav, NavItem, NavLink } from 'reactstrap';

import Header from 'components/ui/header';
import NavBar from 'components/layout/navbar';
import Breadcrumb from 'components/ui/breadcrumb';
import Footer from 'components/ui/footer';
import { connect } from 'react-redux';
import { getBlockChartAction } from './action';
import InPageLoading from 'components/common/inPageLoading';
import './style.scss';
import CustomModal from 'components/common/modal';
import { getData, dateStringFromDate } from 'utils';
import moment from 'moment';

const BlockChart = ({
  getBlockChartAction,
  ui: { isLoading },
  data: {
    blockHouseNo = 'BLK',
    roadName = '',
    postalCode = '',
    inspectionDateFrom = '',
    inspectionDateTo = '',
    summary: {
      gravitrapPositive = 0,
      gravitrapTotal = 0,
      totalUnits = 0,
      checked = 0,
      refused = 0,
      vacant = 0,
      locked = 0,
      totalBalance = 0,
      numberOfBreeding = 0,
      accessibility = '0%',
    },
    levels = [],
  },
  location: { pathname, state },
  history: { goBack },
}) => {
  const [isShowConfirmModal, setShowConfirmModal] = useState(false);
  const [isGeneratingCallLetter, setIsGeneratingCallLetter] = useState(false);
  const [selectedUnits, setSelectedUnits] = useState([]);

  const toggleConfirmModal = () => setShowConfirmModal(!isShowConfirmModal);
  const block = state?.block || null;
  const showMoreAction = state?.showMoreAction || false;
  const setOfColumns = new Set(
    levels
      .map(item => item?.units?.filter(unit => unit.isUnitExisted).map(unit => unit?.unitNo || 0) || [])
      .flat(Infinity),
  );
  const columns = [...setOfColumns].sort();

  useEffect(() => {
    document.title = 'NEA | Block Chart';
    if (!block) return;
    const { inspectionDateFrom, inspectionDateTo, postalCode, blockHouseNo } = block;

    getBlockChartAction({
      inspectionDateFrom,
      inspectionDateTo: inspectionDateTo || dateStringFromDate(moment()),
      postalCode,
      blockHouseNo,
    });
  }, []);

  if (!block) {
    return <Redirect to={pathname.slice(0, pathname.lastIndexOf('/'))} />;
  }

  const isAccessible = accessibility => {
    return accessibility.toLowerCase() === 'ac';
  };

  const TitleDiv = () => (
    <div className="go-back">
      <a onClick={goBack}>{`Back to ${[blockHouseNo, roadName, postalCode].filter(i => i).join(', ')}`}</a>
    </div>
  );

  const BodyDiv = () => (
    <div className="bg-white paddingLeft30 paddingRight30 paddingTop30 paddingBottom10">
      <div className="row">
        <div className="col-md-12">
          <div className="downloadBtn">
            <a href="#">Download Block Chart in Excel</a>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-md-12 offset-md-10 paddingTop30">
          <a style={{ color: '#0077ff' }} className="text-blue" onClick={toggleConfirmModal}>
            View Legend
          </a>
        </div>
      </div>
      <div className="row">
        <div className="col-md-12">
          <div>{`Inspection Date: ${inspectionDateFrom} to ${inspectionDateTo}`}</div>
        </div>
      </div>
    </div>
  );

  const BlockChartSummary = () => (
    <div className="blkChartSummary">
      <div className="cols text-center">
        <div className="label">Total Units</div>
        <div className="display bold-font">{totalUnits}</div>
      </div>
      <div className="cols text-center">
        <div className="label">Checked</div>
        <div className="display bold-font">{checked}</div>
      </div>
      <div className="cols text-center text-blue">
        <div className="label">Refused</div>
        <div className="display bold-font">{refused}</div>
      </div>
      <div className="cols text-center text-blue">
        <div className="label">Vacant</div>
        <div className="display bold-font">{vacant}</div>
      </div>
      <div className="cols text-center text-blue">
        <div className="label">Locked</div>
        <div className="display bold-font">{locked}</div>
      </div>
      <div className="cols text-center">
        <div className="label">Total Balance</div>
        <div className="display bold-font">{totalBalance}</div>
      </div>
      <div className="cols text-center">
        <div className="label">No. of Breeding</div>
        <div className="display bold-font">{numberOfBreeding}</div>
      </div>
      <div className="cols text-center">
        <div className="label">Accessibility</div>
        <div className="display bold-font">{accessibility}</div>
      </div>
      <div className="clearfix"></div>
    </div>
  );

  const BlockChartSubSummary = () => {
    const totalGravitrapPositive = levels.map(item => item.gravitrapPositive || 0).reduce((a, b) => a + b, 0);
    const totalGravitrap = levels.map(item => item.gravitrapTotal || 0).reduce((a, b) => a + b, 0);
    return (
      <div className="row">
        <div className="col-md-7">
          <div className="gravitrapSummary">
            <div className="gravitrapLHS">Gravitrap</div>
            <div className="gravitrapRHS">{`Positive : ${totalGravitrapPositive} | Total : ${totalGravitrap}`}</div>
          </div>
        </div>
        <div className="col-md-3 offset-md-2 marginTop30 text-right">
          <Link
            to={{ pathname: '/vector-inspection/block-summary/breeding-summary', state: { block } }}
            className="btn btn-sec"
          >
            Breeding Summary
          </Link>
        </div>
      </div>
    );
  };

  const onGenerateCallLetter = () => {
    if (isGeneratingCallLetter) {
      if (selectedUnits.length > 0) {
        console.log('====================================');
        console.log(selectedUnits);
        console.log('====================================');
        setSelectedUnits([]);
      }
      setIsGeneratingCallLetter(false);
    } else {
      setIsGeneratingCallLetter(true);
    }
  };

  const isSameUnit = (u1, u2) => u1?.floorNo === u2?.floorNo && u1?.unitNo === u2?.unitNo;

  const isSelected = unit => {
    return selectedUnits.findIndex(u => isSameUnit(u, unit)) > -1;
  };

  const onSelectUnit = unit => {
    if (isSelected(unit)) {
      setSelectedUnits(selectedUnits.filter(u => !isSameUnit(u, unit)));
    } else {
      setSelectedUnits([...selectedUnits, unit]);
    }
  };
  const ActionDiv = () => (
    <div className="row">
      <div className="col-md-12">
        <div className="twoBtnsCont paddingTop30 paddingBottom30">
          <ul>
            <li>
              <div className="paddingBottom10">Generate Call Letter for inaccessible units</div>
              <div>
                <a onClick={onGenerateCallLetter} className="btn btn-pri">
                  {isGeneratingCallLetter ? 'Confirm' : 'Generate Call Letter'}
                </a>
              </div>
            </li>
            <li>
              <div className="paddingBottom10">Total number of S35 served for this block : 5</div>
              <div>
                <a href="/vector-inspection/notice-of-entry" className="btn btn-pri">
                  View S35
                </a>
              </div>
            </li>
          </ul>
        </div>
        <div className="text-center paddingTop30 paddingBottom30">
          <div className="paddingBottom10">Generate Call Letter for inaccessible units</div>
          <div>
            <a href="#" className="btn btn-pri">
              Confirm
            </a>
          </div>
        </div>
      </div>
    </div>
  );

  const BlockChartTableHeader = () => {
    return (
      <thead>
        <tr className="tbl-headings">
          <th align="left" valign="middle">
            <div className="background">
              <span className="bottom">Level</span>
              <span className="top">Unit</span>
              <div className="line"></div>
            </div>
          </th>
          {columns.map(item => (
            <th align="center" valign="middle" key={item}>
              {item}
            </th>
          ))}
        </tr>
      </thead>
    );
  };

  const BlockChartTableBody = () => {
    const body = levels.map(level => {
      const units = level?.units || [];
      const { floorNo, gravitrapPositive, gravitrapTotal } = level;
      return (
        <tr className="bg-white" key={floorNo}>
          <td align="left" align="middle">
            <div className="lvlLeft">
              <div>
                <u>Gravitrap</u>
              </div>
              {gravitrapPositive > 0 && (
                <div className="label1">
                  <span>Positive</span> - {gravitrapPositive}
                </div>
              )}
              {gravitrapTotal > 0 && (
                <div className="label1">
                  <span>Total</span> - {gravitrapTotal}
                </div>
              )}
            </div>
            <div className="lvlRight paddingTop25">{floorNo}</div>
          </td>
          {columns.map(unitNo => {
            const key = `${unitNo} -- ${floorNo}`;
            const unit = units.find(temp => temp.isUnitExisted && temp.unitNo === unitNo);
            if (!unit) return <td align="center" align="middle" key={key}></td>;
            const {
              accessibility,
              inspectionDate,
              isBreedingFound,
              isTreated,
              isCallLetterIssued,
              isSection35Issued,
              isSection35ReminderIssued,
              isSection36Issued,
            } = unit;
            let accessColor = '';
            const accessibilityText = accessibility || 'N/A';
            switch (accessibilityText.toLowerCase()) {
              case 'ac':
                accessColor = 'text-blue';
                break;
              case 'il':
                accessColor = 'text-green';
                break;
              case 'ir':
                accessColor = 'text-dark-red';
                break;
              case 'vc':
                accessColor = 'text-orange';
                break;
              default:
                break;
            }

            let subText = '';
            if (isBreedingFound) {
              subText = 'BR';
            } else if (isTreated) {
              subText = 'T';
            } else if (isCallLetterIssued) {
              subText = 'CL';
            } else if (isSection35Issued) {
              subText = 'S35';
            } else if (isSection35ReminderIssued) {
              subText = 'S35R';
            } else if (isSection36Issued) {
              subText = 'S36';
            }
            if (isGeneratingCallLetter) {
              const selected = { ...unit, floorNo };
              return isAccessible(accessibilityText) ? (
                <td align="center" align="middle" key={key}>
                  <div className={`legendValue ${accessColor}`}>
                    <div className="sup text-red">{subText}</div>
                    {accessibilityText}
                  </div>
                  <div>{inspectionDate || 'No date'}</div>
                </td>
              ) : (
                <td
                  align="center"
                  align="middle"
                  key={key}
                  style={{ backgroundColor: isSelected(selected) ? '#0077ff' : 'skyblue' }}
                  onClick={() => onSelectUnit(selected)}
                >
                  <div className={`legendValue ${accessColor}`}>
                    <div className="sup text-red">{subText}</div>
                    {accessibilityText}
                  </div>
                  <div>{inspectionDate || 'No date'}</div>
                </td>
              );
            }

            return (
              <td align="center" align="middle" key={key}>
                <Link
                  to={{
                    pathname: '/vector-inspection/block-summary/detail',
                    state: { unit: { ...block, floorNo, unit } },
                  }}
                >
                  <div className={`legendValue ${accessColor}`}>
                    <div className="sup text-red">{subText}</div>
                    {accessibilityText}
                  </div>
                  <div>{inspectionDate || 'No date'}</div>
                </Link>
              </td>
            );
          })}
        </tr>
      );
    });
    return <tbody>{body}</tbody>;
  };

  const BlockChartTable = () => {
    return (
      <div className={'tables__main tabsContainer'}>
        <div className="tblCompo blkTbl">
          <table>
            <BlockChartTableHeader />
            <BlockChartTableBody />
          </table>
        </div>
      </div>
    );
  };

  return (
    <Fragment>
      <Header />
      <div className="main-content">
        <NavBar active="task" />
        <div className="contentWrapper">
          <Breadcrumb page={'Block Chart'} parent={'Block Summary'} />
          <TitleDiv />
          <BodyDiv />
          {columns.length > 0 && <BlockChartTable />}
          {/* <BlockChartTable1 /> */}
          <div className="blkChartSummaryCont">
            <BlockChartSummary />
            <BlockChartSubSummary />
            {showMoreAction && <ActionDiv />}
          </div>
          <Footer />
          <CustomModal isOpen={isShowConfirmModal} onCancel={toggleConfirmModal} type="info-modal" />
          <InPageLoading isLoading={isLoading} />
        </div>
      </div>
    </Fragment>
  );
};

const BlockChartTable1 = ({ data = [] }) => {
  const renderTableRow = () => {
    return data.map(item => (
      <tr className="bg-white">
        <td align="left" valign="middle">
          <div className="lvlLeft">
            <div>
              <u>Gravitrap</u>
            </div>
            <div className="label1">
              <span>Positive</span> - 1
            </div>
            <div className="label1">
              <span>Total</span> - 2
            </div>
          </div>
          <div className="lvlRight paddingTop25">10</div>
        </td>
        <td align="center" valign="middle">
          <div className="legendValue text-blue">
            <div className="sup text-red"></div>
            AC
          </div>
          <div>01/10/2019</div>
        </td>
        <td align="center" valign="middle">
          <div className="legendValue text-dark-red">
            <div className="sup text-red">S35</div>
            IR
          </div>
          <div>01/10/2019</div>
        </td>
        <td align="center" valign="middle">
          <div className="legendValue text-orange">
            <div className="sup text-red"></div>
            VC
          </div>
          <div>01/10/2019</div>
        </td>
        <td align="center" valign="middle">
          <div className="legendValue text-blue">
            <div className="sup text-red">BR</div>
            AC
          </div>
          <div>01/10/2019</div>
        </td>
        <td align="center" valign="middle">
          <div className="legendValue text-blue">
            <div className="sup text-red"></div>
            AC
          </div>
          <div>01/10/2019</div>
        </td>
        <td align="center" valign="middle">
          <div className="legendValue text-blue">
            <div className="sup text-red">BR</div>
            AC
          </div>
          <div>01/10/2019</div>
        </td>
        <td align="center" valign="middle">
          <div className="legendValue text-blue">
            <div className="sup text-red"></div>
            AC
          </div>
          <div>01/10/2019</div>
        </td>
        <td align="center" valign="middle">
          <div className="legendValue text-green">
            <div className="sup text-red"></div>
            IL
          </div>
          <div>01/10/2019</div>
        </td>
      </tr>
    ));
  };
  return (
    <div className={'tables__main tabsContainer'}>
      <div className="tblCompo blkTbl">
        <table>
          <thead>
            <tr className="tbl-headings">
              <th align="left" valign="middle">
                <div className="background">
                  <span className="bottom">Level</span>
                  <span className="top">Unit</span>
                  <div className="line"></div>
                </div>
              </th>
              <th align="center" valign="middle">
                100
              </th>
              <th align="center" valign="middle">
                101
              </th>
              <th align="center" valign="middle">
                102
              </th>
              <th align="center" valign="middle">
                103
              </th>
              <th align="center" valign="middle">
                104
              </th>
              <th align="center" valign="middle">
                105
              </th>
              <th align="center" valign="middle">
                106
              </th>
              <th align="center" valign="middle">
                107
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="bg-white">
              <td align="left" valign="middle">
                <div className="lvlLeft">
                  <div>
                    <u>Gravitrap</u>
                  </div>
                  <div className="label1">
                    <span>Positive</span> - 1
                  </div>
                  <div className="label1">
                    <span>Total</span> - 2
                  </div>
                </div>
                <div className="lvlRight paddingTop25">10</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-dark-red">
                  <div className="sup text-red">S35</div>
                  IR
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-orange">
                  <div className="sup text-red"></div>
                  VC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red">BR</div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red">BR</div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-green">
                  <div className="sup text-red"></div>
                  IL
                </div>
                <div>01/10/2019</div>
              </td>
            </tr>
            <tr className="bg-white">
              <td align="left" valign="middle">
                <div className="lvlLeft">
                  <div>
                    <u>Gravitrap</u>
                  </div>
                  <div className="label1">
                    <span>Positive</span> - 1
                  </div>
                  <div className="label1">
                    <span>Total</span> - 2
                  </div>
                </div>
                <div className="lvlRight paddingTop25">9</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-dark-red">
                  <div className="sup text-red">S35</div>
                  IR
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-orange">
                  <div className="sup text-red"></div>
                  VC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red">BR</div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red">BR</div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-green">
                  <div className="sup text-red"></div>
                  IL
                </div>
                <div>01/10/2019</div>
              </td>
            </tr>
            <tr className="bg-white">
              <td align="left" valign="middle">
                <div className="lvlLeft">
                  <div>
                    <u>Gravitrap</u>
                  </div>
                  <div className="label1">
                    <span>Positive</span> - 1
                  </div>
                  <div className="label1">
                    <span>Total</span> - 2
                  </div>
                </div>
                <div className="lvlRight paddingTop25">8</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-dark-red">
                  <div className="sup text-red">S35</div>
                  IR
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-orange">
                  <div className="sup text-red"></div>
                  VC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red">BR</div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red">BR</div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-green">
                  <div className="sup text-red"></div>
                  IL
                </div>
                <div>01/10/2019</div>
              </td>
            </tr>
            <tr className="bg-white">
              <td align="left" valign="middle">
                <div className="lvlLeft">
                  <div>
                    <u></u>
                  </div>
                  <div className="label1">
                    <span></span>
                  </div>
                  <div className="label1">
                    <span></span>
                  </div>
                </div>
                <div className="lvlRight paddingTop25">7</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-dark-red">
                  <div className="sup text-red">S35</div>
                  IR
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-orange">
                  <div className="sup text-red"></div>
                  VC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red">BR</div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red">BR</div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-green">
                  <div className="sup text-red"></div>
                  IL
                </div>
                <div>01/10/2019</div>
              </td>
            </tr>
            <tr className="bg-white">
              <td align="left" valign="middle">
                <div className="lvlLeft">
                  <div>
                    <u></u>
                  </div>
                  <div className="label1">
                    <span></span>
                  </div>
                  <div className="label1">
                    <span></span>
                  </div>
                </div>
                <div className="lvlRight paddingTop25">6</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-dark-red">
                  <div className="sup text-red">S35</div>
                  IR
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-dark-red">
                  <div className="sup text-red">S35</div>
                  IR
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-green">
                  <div className="sup text-red"></div>
                  IL
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red">BR</div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
            </tr>
            <tr className="bg-white">
              <td align="left" valign="middle">
                <div className="lvlLeft">
                  <div>
                    <u></u>
                  </div>
                  <div className="label1">
                    <span></span>
                  </div>
                  <div className="label1">
                    <span></span>
                  </div>
                </div>
                <div className="lvlRight paddingTop25">5</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-dark-red">
                  <div className="sup text-red">S35</div>
                  IR
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-orange">
                  <div className="sup text-red"></div>
                  VC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red">BR</div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red">BR</div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-green">
                  <div className="sup text-red"></div>
                  IL
                </div>
                <div>01/10/2019</div>
              </td>
            </tr>
            <tr className="bg-white">
              <td align="left" valign="middle">
                <div className="lvlLeft">
                  <div>
                    <u>Gravitrap</u>
                  </div>
                  <div className="label1">
                    <span>Positive</span> - 1
                  </div>
                  <div className="label1">
                    <span>Total</span> - 2
                  </div>
                </div>
                <div className="lvlRight paddingTop25">4</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-dark-red">
                  <div className="sup text-red">S35</div>
                  IR
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-orange">
                  <div className="sup text-red"></div>
                  VC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red">BR</div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red">BR</div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-green">
                  <div className="sup text-red"></div>
                  IL
                </div>
                <div>01/10/2019</div>
              </td>
            </tr>
            <tr className="bg-white">
              <td align="left" valign="middle">
                <div className="lvlLeft">
                  <div>
                    <u>Gravitrap</u>
                  </div>
                  <div className="label1">
                    <span>Positive</span> - 1
                  </div>
                  <div className="label1">
                    <span>Total</span> - 2
                  </div>
                </div>
                <div className="lvlRight paddingTop25">3</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-dark-red">
                  <div className="sup text-red">S35</div>
                  IR
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-dark-red">
                  <div className="sup text-red">S35</div>
                  IR
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-green">
                  <div className="sup text-red"></div>
                  IL
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red">BR</div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
            </tr>
            <tr className="bg-white">
              <td align="left" valign="middle">
                <div className="lvlLeft">
                  <div>
                    <u>Gravitrap</u>
                  </div>
                  <div className="label1">
                    <span>Positive</span> - 1
                  </div>
                  <div className="label1">
                    <span>Total</span> - 2
                  </div>
                </div>
                <div className="lvlRight paddingTop25">2</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-dark-red">
                  <div className="sup text-red">S35</div>
                  IR
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-orange">
                  <div className="sup text-red"></div>
                  VC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red">BR</div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red">BR</div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-green">
                  <div className="sup text-red"></div>
                  IL
                </div>
                <div>01/10/2019</div>
              </td>
            </tr>
            <tr className="bg-white">
              <td align="left" valign="middle">
                <div className="lvlLeft">
                  <div>
                    <u>Gravitrap</u>
                  </div>
                  <div className="label1">
                    <span>Positive</span> - 1
                  </div>
                  <div className="label1">
                    <span>Total</span> - 2
                  </div>
                </div>
                <div className="lvlRight paddingTop25">1</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-dark-red">
                  <div className="sup text-red">S35</div>
                  IR
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-dark-red">
                  <div className="sup text-red">S35</div>
                  IR
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-green">
                  <div className="sup text-red"></div>
                  IL
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red">BR</div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
              <td align="center" valign="middle">
                <div className="legendValue text-blue">
                  <div className="sup text-red"></div>
                  AC
                </div>
                <div>01/10/2019</div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

const mapStateToProps = ({ global, vectorInspectionReducers: { blockChart } }, ownProps) => {
  const temp = {
    ...blockChart,
    data: {
      data: {
        ...blockChart.data,
        levels: blockChart.data.levels.sort((a, b) => -1),
      },
    },
  };
  return {
    ...ownProps,
    ...blockChart,
    fontSize: global.ui.fontSize,
  };
};

const mapDispatchToProps = { getBlockChartAction };
export default connect(mapStateToProps, mapDispatchToProps)(withRouter(BlockChart));
