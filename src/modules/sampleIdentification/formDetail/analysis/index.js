/* eslint-disable space-before-function-paren */
/* eslint-disable func-names */
/* eslint-disable react/jsx-one-expression-per-line */
import React from 'react';
import update from 'react-addons-update';
import { UncontrolledCollapse, CardBody, Card } from 'reactstrap';

import { SampleFindingStatus, SpecimenTypes } from 'constants/data-list';

import ReadOnlyFindings from './readonlyFindings';
import EditableFindings from './editableFindings';

// import Dropbox from 'components/pages/';
// import Review from '../review';

// import './style.scss';

class AnalysisTab extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      editingFindingIds: [],
    };
  }

  onEditingFinding = id => {
    this.setState(prevState => ({
      editingFindingIds: update(prevState.editingFindingIds, { $push: [id] }),
    }));
  };

  onAddFinding = () => {};

  renderSpecimenStage = specimenStage => {
    if (!specimenStage || specimenStage === '') {
      return <></>;
    }

    const adultCheck = stage => {
      return stage === 'Adult';
    };
    const larvalInstarCheck = stage => {
      return ['1', '2', '3', '4'].includes(stage);
    };

    const resultHtml = [];

    if (
      specimenStage.includes('1') ||
      specimenStage.includes('2') ||
      specimenStage.includes('3') ||
      specimenStage.includes('4')
    ) {
      resultHtml.push(
        <li className="form-nea__block" key="specimen_stage_larval_instar">
          <div className="nea-chkbx form-group">
            <label className="custom-chckbbox">
              Larval Instar
              <input
                className="form-control checked"
                type="checkbox"
                name=""
                id=""
                value=""
                checked
              />
              <span className="checkmark" />
            </label>
          </div>
          <ul className="form-nea__checkgroup-ul show">
            {specimenStage.map((stage, index) => {
              if (!larvalInstarCheck(stage)) {
                return '';
              }
              return (
                <li
                  className="form-nea__inline"
                  key={`specimen_stage_${stage}_${index.toString()}`}
                >
                  <div className="nea-chkbx form-group">
                    <label className="custom-chckbbox">
                      {stage}
                      <input
                        className="form-control"
                        type="checkbox"
                        value={stage}
                        checked="false"
                      />
                      <span className="checkmark" />
                    </label>
                  </div>
                </li>
              );
            })}
          </ul>
        </li>,
      );
    }

    specimenStage.forEach((stage, index) => {
      if (adultCheck(stage)) {
        resultHtml.push(
          <li className="form-nea__block" key={`specimen_stage_${stage}_${index.toString()}`}>
            <div className="nea-chkbx form-group">
              <label className="custom-chckbbox">
                {stage}
                <input className="form-control checked" type="checkbox" value={stage} checked />
                <span className="checkmark" />
              </label>
            </div>
            <ul className="form-nea__checkgroup-ul show">
              <li className="form-nea__inline sm-w-30p">
                <div className="form-group">
                  <label className="custom-textbox">
                    Male(s)
                    <input
                      className="form-control textField"
                      type="text"
                      name=""
                      id=""
                      value="3"
                      placeholder="00"
                    />
                  </label>
                </div>
              </li>
              <li className="form-nea__inline sm-w-30p">
                <div className="form-group hasError">
                  <label className="custom-textbox">
                    Female(s)
                    <input
                      className="form-control textField"
                      type="text"
                      name=""
                      id=""
                      value=""
                      placeholder="00"
                    />
                  </label>
                </div>
              </li>
              <li className="form-nea__inline sm-w-30p">
                <div className="form-group hasError">
                  <label className="custom-textbox">
                    Not Identifiable
                    <input
                      className="form-control textField"
                      type="text"
                      name=""
                      id=""
                      value=""
                      placeholder="00"
                    />
                  </label>
                </div>
              </li>
            </ul>
          </li>,
        );
      } else if (!larvalInstarCheck(stage)) {
        resultHtml.push(
          <li className="form-nea__block" key={`specimen_stage_${stage}_${index.toString()}`}>
            <div className="nea-chkbx form-group">
              <label className="custom-chckbbox">
                {stage}
                <input className="form-control checked" type="checkbox" value={stage} checked />
                <span className="checkmark" />
              </label>
            </div>
          </li>,
        );
      }
    });

    return <ul className="form-nea__checkgroup mt-1-tablet">{resultHtml}</ul>;
  };

  getClassNameFromSampleStatus = status => {
    let headerColor = '';
    let statusColor = '';
    let isSampleEdittable = false;

    switch (status) {
      case 'Identified': {
        headerColor = 'green';
        statusColor = 'badge-success';
        isSampleEdittable = false;
        break;
      }
      case 'Pending Identification': {
        headerColor = 'orange';
        statusColor = 'badge-warning';
        isSampleEdittable = true;
        break;
      }
      default: {
        headerColor = 'grey';
        statusColor = 'badge-light';
        isSampleEdittable = false;
        break;
      }
    }

    return { headerColor, statusColor, isSampleEdittable };
  };

  getClassNameFromFindingStatus = status => {
    let isFindingEdittable = false;

    switch (status) {
      case 'Identified': {
        isFindingEdittable = false;
        break;
      }
      case 'Pending': {
        isFindingEdittable = true;
        break;
      }
      default: {
        isFindingEdittable = false;
        break;
      }
    }

    return { isFindingEdittable };
  };

  render() {
    const { editingFindingIds } = this.state;
    const { detail } = this.props;

    if (!detail) {
      return null;
    }
    const { habitatGroups } = detail;
    return (
      <div className="inspection_form_analysis">
        {habitatGroups &&
          habitatGroups.map((habitat, hIndex) => (
            <div className="tab-pane__group" key={`habitat_groups_${hIndex.toString()}`}>
              <p className="tab-pane__title">
                Habitat {habitat.serialNo}: {habitat.habitatType}
                <span className="m-1">|</span>
                {habitat.habitatSize}
                <span className="m-1">|</span>
                {habitat.locationBreeding}
              </p>
              {habitat.samples &&
                habitat.samples.map((sample, sIndex) => {
                  const {
                    update,
                    sampleStatus,
                    barcodeId,
                    sampleId,
                    collectedDateTime,
                    receivedDateTime,
                    receivedBy,
                    sentDateTime,
                    firstExaminedDateTime,
                    identifiedBy,
                    densityInContainer,
                    densityPerDip,
                    findings,
                  } = sample;
                  const { headerColor, statusColor } = this.getClassNameFromSampleStatus(
                    sampleStatus,
                  );
                  return (
                    <div
                      className={`accordion ${headerColor}`}
                      key={`sample_groups_${sIndex.toString()}`}
                    >
                      <div id={`habitat_${hIndex + 1}_${sIndex + 1}`}>
                        <div className={`accordion-header ${headerColor}`}>
                          <span className="small-grey-text">Barcode ID: </span>
                          <span className="font-weight-bold">{barcodeId}</span>
                          <span className={`badge ${statusColor}`}>{sampleStatus}</span>
                        </div>
                      </div>
                      <UncontrolledCollapse
                        toggler={`#habitat_${hIndex + 1}_${sIndex + 1}`}
                        className={update ? 'is-edit' : ''}
                      >
                        <Card>
                          <CardBody>
                            <div className="row section">
                              <div className="col-xl-3 col-5 mb-2">
                                <span className="small-grey-text">Sample ID: </span>
                                <span className="font-weight-bold">{sampleId}</span>
                              </div>
                              <div className="col-xl-9 col-7">
                                <div className="row">
                                  <div className="col-6 col-xl-4 details-info">
                                    <p className="small-grey-text mb-0">Date and Time Collected</p>
                                    <p className="mb-0">{collectedDateTime}</p>
                                  </div>
                                  <div className="col-6 col-xl-4 details-info">
                                    <p className="small-grey-text mb-0">Received as at</p>
                                    <p className="mb-0">{receivedDateTime}</p>
                                  </div>
                                  <div className="col-6 col-xl-4 details-info">
                                    <p className="small-grey-text mb-0">Received by</p>
                                    <p className="mb-0">{receivedBy}</p>
                                  </div>
                                  <div className="col-6 col-xl-4 details-info">
                                    <p className="small-grey-text mb-0">Sent as at</p>
                                    <p className="mb-0">{sentDateTime}</p>
                                  </div>
                                  <div className="col-6 col-xl-4 details-info">
                                    <p className="small-grey-text mb-0">First examined at</p>
                                    <p className="mb-0">{firstExaminedDateTime}</p>
                                  </div>
                                  <div className="col-6 col-xl-4 details-info">
                                    <p className="small-grey-text mb-0">Identified by</p>
                                    <p className="mb-0">{identifiedBy}</p>
                                  </div>
                                  <div className="col-6 col-xl-4 details-info">
                                    <p className="small-grey-text mb-0">Density</p>
                                    <p className="mb-0">
                                      {densityInContainer}
                                      {', '}
                                      {densityPerDip}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                            {/* Edit Findings */}
                            <div>
                              {findings &&
                                findings.map((finding, fIndex) => {
                                  if (editingFindingIds.includes(finding.findingsId)) {
                                    return (
                                      <EditableFindings
                                        key={`editable_findings_${finding.findingsId}`}
                                        finding={finding}
                                        index={fIndex + 1}
                                      />
                                    );
                                  }
                                  return (
                                    <ReadOnlyFindings
                                      key={`readonly_finding_${finding.findingsId}`}
                                      finding={finding}
                                      index={fIndex + 1}
                                      isShowEdit={update}
                                      onPressEdit={() => this.onEditingFinding(finding.findingsId)}
                                    />
                                  );
                                })}
                              {update && (
                                <button
                                  className="btn btn-outline-primary m-4 add-findings"
                                  type="button"
                                  onClick={this.onAddFinding}
                                >
                                  Add Findings
                                </button>
                              )}
                            </div>
                          </CardBody>
                        </Card>
                      </UncontrolledCollapse>
                    </div>
                  );
                })}
            </div>
          ))}
      </div>
    );
  }
}

export default AnalysisTab;
