/* eslint-disable space-before-function-paren */
/* eslint-disable func-names */
/* eslint-disable react/jsx-one-expression-per-line */
import React from 'react';
import { UncontrolledCollapse, CardBody, Card } from 'reactstrap';

import { SampleFindingStatus, SpecimenTypes } from 'constants/data-list';

// import Dropbox from 'components/pages/';
// import Review from '../review';

// import './style.scss';

class AnalysisTab extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedSpecimen: '',
      selectedSpecimenIndex: 0,
      selectedSpecies: '',
      selectedSpeciesIndex: 0,
      sampleTreatment: 'research',
    };
  }

  onSelectSpecimen = event => {
    const selectedSpecimen = event.target.value;
    const index = SpecimenTypes.findIndex(item => item.name === selectedSpecimen);
    this.setState({
      selectedSpecimen,
      selectedSpecimenIndex: index,
      selectedSpecies: SpecimenTypes[index].species[0],
      selectedSpeciesIndex: 0,
    });
  };

  onSelectSpecies = selectedSpecies => {
    const { selectedSpecimenIndex } = this.state;
    const index = SpecimenTypes[selectedSpecimenIndex].species.findIndex(
      item => item.name === selectedSpecies,
    );
    this.setState({
      selectedSpecies,
      selectedSpeciesIndex: index,
    });
  };

  onChangeSampleTreatment = sampleTreatment => {
    this.setState({
      sampleTreatment,
    });
  };

  renderSpecimenStage = specimenStage => {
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

    return resultHtml;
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
      case 'Pending Identification': {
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
    const {
      selectedSpecimen,
      selectedSpecimenIndex,
      selectedSpecies,
      selectedSpeciesIndex,
      sampleTreatment,
    } = this.state;
    const { detail } = this.props;
    const { species } = SpecimenTypes[selectedSpecimenIndex];
    const { vectorOfDisease, specimenStage } = SpecimenTypes[selectedSpecimenIndex].species[
      selectedSpeciesIndex
    ];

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
                  const {
                    headerColor,
                    statusColor,
                    isSampleEdittable,
                  } = this.getClassNameFromSampleStatus(sampleStatus);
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
                        className={isSampleEdittable ? 'is-edit' : ''}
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
                            {isSampleEdittable && (
                              <div>
                                <div className="row section">
                                  <div className="col-md-9 col-xl-6">
                                    <div className="row nea-select-box form-group">
                                      <div className="col-md-4 col-xl-3">
                                        <label className="col-form-label">Findings 1</label>
                                      </div>
                                      <div className="col-md-8 col-xl-9">
                                        <select
                                          className="form-control"
                                          placeholder="Please select"
                                        >
                                          {SampleFindingStatus.map((item, index) => (
                                            <option
                                              value={item}
                                              key={`finding_status_select_${index.toString()}`}
                                            >
                                              {item}
                                            </option>
                                          ))}
                                        </select>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="col-md-3 col-xl-6">
                                    <div className="nea-btn-group">
                                      <button
                                        type="button"
                                        className="btn btn-outline-primary mr-2"
                                      >
                                        Clear
                                      </button>
                                      <button type="button" className="btn btn-primary">
                                        Save
                                      </button>
                                    </div>
                                  </div>
                                </div>
                                <div className="row section">
                                  <div className="col-md-12 col-xl-6">
                                    <div className="nea-select-box form-group row">
                                      <div className="col-md-3 col-xl-3">
                                        <label className="col-form-label">Specimen</label>
                                      </div>
                                      <div className="col-md-9 col-xl-9">
                                        <select
                                          className="form-control"
                                          value={selectedSpecimen}
                                          placeholder="Please select"
                                          onChange={this.onSelectSpecimen}
                                        >
                                          {SpecimenTypes.map((specimen, index) => (
                                            <option
                                              key={`specimen_type_${index.toString()}`}
                                              value={specimen.name}
                                            >
                                              {specimen.name}
                                            </option>
                                          ))}
                                        </select>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="col-md-12 col-xl-6 form-nea__checkgroup">
                                    <div className="form-nea__checkgroup-toggle show">
                                      <div className="row">
                                        <div className="col-md-3 col-xl-12">
                                          <p style={{ padding: '13px 0', marginBottom: 0 }}>
                                            Specimen Stage
                                          </p>
                                        </div>
                                        <div className="col-md-9 col-xl-12">
                                          <ul className="form-nea__checkgroup mt-1-tablet">
                                            {this.renderSpecimenStage(specimenStage)}
                                          </ul>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="row section">
                                  <div className="col-md-9 col-xl-6">
                                    <div className="nea-select-box form-group">
                                      <div className="row">
                                        <div className="col-md-4 col-xl-3">
                                          <label className="col-form-label">Species</label>
                                        </div>
                                        <div className="col-md-8 col-xl-9">
                                          <select
                                            className="form-control"
                                            value={selectedSpecies}
                                            placeholder="Please select"
                                            onChange={e => this.onSelectSpecies(e.target.value)}
                                          >
                                            {species.map((item, index) => (
                                              <option
                                                value={item.name}
                                                key={`species_type_${index}`}
                                              >
                                                {item.name}
                                              </option>
                                            ))}
                                          </select>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="row section">
                                  <div className="col-md-12 col-xl-6">
                                    <div className="nea-text-box form-group">
                                      <div className="row">
                                        <div className="col-md-3">
                                          <label className="col-form-label">
                                            Vector of Diseases
                                          </label>
                                        </div>
                                        <div className="col-md-9">
                                          <input
                                            type="text"
                                            className="form-control textField"
                                            name=""
                                            readOnly
                                            value={vectorOfDisease}
                                          />
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <div className="row section">
                                  <div className="col-xl-6 col-md-12">
                                    <div className="form-group mb-md-3">
                                      <div className="row">
                                        <div className="col-3">
                                          <label className="col-form-label">Sample Treatment</label>
                                        </div>
                                        <div
                                          className="col-9 btn-group btn-group-toggle"
                                          data-toggle="buttons"
                                        >
                                          <label
                                            className={`btn btn-primary ${
                                              sampleTreatment === 'destroy' ? 'active' : ''
                                            }`}
                                          >
                                            <input
                                              type="radio"
                                              name="options"
                                              id="option1"
                                              value="destroy"
                                              onChange={e =>
                                                this.onChangeSampleTreatment(e.target.value)
                                              }
                                            />
                                            Destroy
                                          </label>
                                          <label
                                            className={`btn btn-primary ${
                                              sampleTreatment === 'research' ? 'active' : ''
                                            }`}
                                          >
                                            <input
                                              type="radio"
                                              name="options"
                                              id="option2"
                                              value="research"
                                              onChange={e =>
                                                this.onChangeSampleTreatment(e.target.value)
                                              }
                                            />
                                            Research
                                          </label>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  {sampleTreatment === 'research' && (
                                    <div className="col-xl-6 col-md-12 form-nea__checkgroup">
                                      <div className="form-nea__checkgroup-toggle show">
                                        <div className="nea-select-box form-group marginBottom15">
                                          <div className="row">
                                            <div className="col-md-3 col-xl-5">
                                              <label className="col-form-label">Purpose</label>
                                            </div>
                                            <div className="col-md-9 col-xl-7">
                                              <select
                                                className="form-control"
                                                value="Purpose 1"
                                                placeholder="Please select"
                                              >
                                                <option>Purpose 1</option>
                                                <option>Purpose 2</option>
                                              </select>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="nea-text-box form-group">
                                          <div className="row">
                                            <div className="col-md-3 col-xl-5">
                                              <label className="col-form-label">Officer Name</label>
                                            </div>
                                            <div className="col-md-9 col-xl-7">
                                              <input
                                                type="text"
                                                className="form-control textField"
                                                name=""
                                                placeholder="Officer Name"
                                                value="Ben Affleck"
                                              />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  )}
                                </div>
                                <div className="row section">
                                  <div className="col-12">
                                    <div className="nea-text-box form-group">
                                      <div className="row">
                                        <div className="col-3">
                                          <label className="col-form-label">Remarks</label>
                                        </div>
                                        <div className="col-9">
                                          {/* <textarea  className="form-control" name="" rows="3" placeholder="Officer Name" value="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Praesentium quos nihil modi. Mollitia at odio molestias hic, provident aliquam magnam incidunt esse accusantium voluptate sapiente architecto tempore repellat quis eius?"></textarea>  */}
                                          <textarea
                                            className="form-control"
                                            name=""
                                            id=""
                                            rows="3"
                                            placeholder="Remarks"
                                          >
                                            Lorem ipsum, dolor sit amet consectetur adipisicing
                                            elit. Praesentium quos nihil modi. Mollitia at odio
                                            molestias hic, provident aliquam magnam incidunt esse
                                            accusantium voluptate sapiente architecto tempore
                                            repellat quis eius?
                                          </textarea>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                <button
                                  className="btn btn-outline-primary m-4 add-findings"
                                  type="button"
                                >
                                  Add Findings
                                </button>
                              </div>
                            )}
                            {!isSampleEdittable &&
                              findings &&
                              findings.map((finding, fIndex) => {
                                const {
                                  findingStatus,
                                  specimenName,
                                  speciesName,
                                  vectorOfDisease,
                                  sampleTreatment,
                                  purpose,
                                  researcherName,
                                  specimenStage,
                                  specimenType,
                                  remarks,
                                } = finding;
                                const { isFindingEdittable } = this.getClassNameFromFindingStatus(
                                  findingStatus,
                                );
                                return (
                                  <div key={`finding_groups_${fIndex.toString()}`}>
                                    <div className="row section">
                                      <div className="col-6">
                                        <div className=" row">
                                          <div className="col-md-4 col-xl-3 ">
                                            <label className="col-form-label">
                                              Findings {fIndex + 1}
                                            </label>
                                          </div>
                                          <div className="col-md-8 col-xl-9">
                                            <p className="col-form-label">{findingStatus}</p>
                                          </div>
                                        </div>
                                      </div>
                                      {isFindingEdittable && (
                                        <div className="col-6">
                                          <div className="nea-btn-group">
                                            <small className="mr-3" style={{ alignSelf: 'center' }}>
                                              Save as at <span>01/02/2019 18:00</span>
                                            </small>
                                            <button
                                              type="button"
                                              className="btn btn-outline-primary"
                                            >
                                              Edit
                                            </button>
                                          </div>
                                        </div>
                                      )}
                                    </div>
                                    <div className="row section">
                                      <div className="col-6">
                                        <div className="label-group">
                                          <label className="col-form-label">Specimen</label>
                                          <p className="col-form-label font-weight-bold">
                                            {specimenName}
                                          </p>
                                        </div>
                                        <div className="label-group">
                                          <label className="col-form-label">Species</label>
                                          <p className="col-form-label font-weight-bold font-italic">
                                            {speciesName}
                                          </p>
                                        </div>
                                        <div className="label-group">
                                          <label className="col-form-label">
                                            Vector of Disease
                                          </label>
                                          <p className="col-form-label font-weight-bold font-italic">
                                            {vectorOfDisease}
                                          </p>
                                        </div>
                                        <div className="label-group">
                                          <label className="col-form-label">Sample Treatment</label>
                                          <p className="col-form-label font-weight-bold">
                                            {sampleTreatment}
                                          </p>
                                        </div>
                                        {sampleTreatment === 'Research' && (
                                          <>
                                            <div className="label-group">
                                              <label className="col-form-label">Purpose</label>
                                              <p className="col-form-label font-weight-bold">
                                                {purpose}
                                              </p>
                                            </div>
                                            <div className="label-group">
                                              <label className="col-form-label">Officer Name</label>
                                              <p className="col-form-label font-weight-bold">
                                                {researcherName}
                                              </p>
                                            </div>
                                          </>
                                        )}
                                      </div>
                                      <div className="col-6">
                                        <div className="label-group">
                                          <label className="col-form-label">Specimen Type</label>
                                          <p className="col-form-label font-weight-bold">
                                            {specimenType}
                                          </p>
                                        </div>
                                        <div className="label-group">
                                          <label className="col-form-label">Remarks</label>
                                          <p className="col-form-label font-weight-bold">
                                            {remarks}
                                          </p>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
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
