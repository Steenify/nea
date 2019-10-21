import React from 'react';
import { Formik, Field, Form, ErrorMessage, FieldArray } from 'formik';

import { SampleFindingStatus, SpecimenTypes, RodentSpecimenTypes } from 'constants/data-list';

import { getFindingStatusLOV } from 'services/LOV/sampleInspectionForm';

import { submitFindingAction } from '../../action';

const LarvalInstars = ['1', '2', '3', '4'];

class EditableFindings extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      statusLOV: [],
      specimenLOV: [],
      specimenTypeLOV: ['Droppings', 'Others'],
      specimenStageLOV: [],
      speciesLOV: [],
      vectorOfDiseaseLOV: '',
      purposeLOV: [],
      sampleTreatment: [],

      selectedSpecimen: '',
      selectedSpecimenIndex: 0,
      selectedSpecies: '',
      selectedSpeciesIndex: 0,
      sampleTreatment: 'research',
    };
  }

  async componentDidMount() {
    const statusResponse = await getFindingStatusLOV();

    this.setState({
      statusLOV: statusResponse.status === 200 ? statusResponse.data : [],
    });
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

  renderSpecimenStage = (finding, setFieldValue) => {
    const {
      specimenStage,
      maleCount,
      femaleCount,
      unidentifiedCount,
      isLarvalInstarSelected,
    } = finding;
    if (!specimenStage || specimenStage === '') {
      return <></>;
    }

    const adultCheck = stage => {
      return stage === 'A';
    };
    const larvalInstarCheck = stage => {
      return LarvalInstars.includes(stage);
    };
    const resultHtml = [];

    resultHtml.push(
      <li className="form-nea__block" key="specimen_stage_larval_instar">
        <div className="nea-chkbx form-group">
          <label className="custom-chckbbox">
            Larval Instar
            <Field
              type="checkbox"
              name="isLarvalInstarSelected"
              className={`form-control ${isLarvalInstarSelected && 'checked'}`}
              checked={isLarvalInstarSelected}
              onChange={e => {
                const check = e.target.checked;
                const stages = new Set(specimenStage);
                if (!check) {
                  LarvalInstars.forEach(item => {
                    stages.delete(item);
                  });
                  setFieldValue('specimenStage', Array.from(stages));
                }
                setFieldValue('isLarvalInstarSelected', check);
              }}
            />
            <span className="checkmark" />
          </label>
        </div>
        {isLarvalInstarSelected && (
          <FieldArray
            name="specimenStage"
            render={arrayHelpers => (
              <ul className="form-nea__checkgroup-ul show">
                {LarvalInstars.map(item => (
                  <li className="form-nea__inline" key={`specimen_stage_larval_instar_${item}`}>
                    <div className="nea-chkbx form-group">
                      <label className="custom-chckbbox">
                        {item}
                        <input
                          className={`form-control ${specimenStage.includes(item) && 'checked'}`}
                          name="specimenStage"
                          type="checkbox"
                          value={item.toString()}
                          checked={specimenStage.includes(item)}
                          onChange={e => {
                            if (e.target.checked) arrayHelpers.push(item);
                            else {
                              const idx = specimenStage.indexOf(item);
                              arrayHelpers.remove(idx);
                            }
                          }}
                        />
                        <span className="checkmark" />
                      </label>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          />
        )}
      </li>,
    );

    specimenStage.forEach((stage, index) => {
      if (adultCheck(stage)) {
        resultHtml.push(
          <FieldArray
            name="specimenStage"
            render={arrayHelpers => (
              <li className="form-nea__block" key={`specimen_stage_${stage}_${index.toString()}`}>
                <div className="nea-chkbx form-group">
                  <label className="custom-chckbbox">
                    Adult
                    <input
                      className={`form-control ${specimenStage.includes(stage) && 'checked'}`}
                      name="specimenStage"
                      type="checkbox"
                      value={stage}
                      checked={specimenStage.includes(stage)}
                      onChange={e => {
                        if (e.target.checked) arrayHelpers.push(stage);
                        else {
                          const idx = specimenStage.indexOf(stage);
                          arrayHelpers.remove(idx);
                        }
                      }}
                    />
                    <span className="checkmark" />
                  </label>
                </div>
                <ul className="form-nea__checkgroup-ul show">
                  <li className="form-nea__inline sm-w-30p">
                    <div className="form-group">
                      <label className="custom-textbox">
                        Male(s)
                        <Field
                          className="form-control textField"
                          type="text"
                          name="maleCount"
                          placeholder="00"
                        />
                      </label>
                    </div>
                  </li>
                  <li className="form-nea__inline sm-w-30p">
                    <div className="form-group hasError">
                      <label className="custom-textbox">
                        Female(s)
                        <Field
                          className="form-control textField"
                          type="text"
                          name="femaleCount"
                          placeholder="00"
                        />
                      </label>
                    </div>
                  </li>
                  <li className="form-nea__inline sm-w-30p">
                    <div className="form-group hasError">
                      <label className="custom-textbox">
                        Not Identifiable
                        <Field
                          className="form-control textField"
                          type="text"
                          name="unidentifiedCount"
                          placeholder="00"
                        />
                      </label>
                    </div>
                  </li>
                </ul>
              </li>
            )}
          />,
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

  onClickClear = () => {};

  render() {
    const { finding, index, onClear, onSave } = this.props;
    const {
      findingsId,
      // findingStatus,
      // specimenName,
      // speciesName,
      // vectorOfDisease,
      // sampleTreatment,
      // purpose,
      // researcherName,
      specimenStage,
      // specimenType,
      // remarks,
    } = finding;
    const { selectedSpecimenIndex, selectedSpeciesIndex, statusLOV } = this.state;
    const { species } = SpecimenTypes[selectedSpecimenIndex];
    // const { vectorOfDisease, specimenStage } = SpecimenTypes[selectedSpecimenIndex].species[
    //   selectedSpeciesIndex
    // ];
    return (
      <div>
        <Formik
          initialValues={{
            ...finding,
            isLarvalInstarSelected: LarvalInstars.some(item => specimenStage.includes(item)),
          }}
          onSubmit={(values, actions) => {
            if (onSave) {
              const data = {
                barcodeId: 'string',
                sampleId: 'string',
                sampleIdFindingsVo: {
                  findingsId: 'string',
                  specimenCd: 'string',
                  speciesCd: 'string',
                  remarks: values.remarks,
                  sampleTreatmentCd: 'string',
                  speciesStage: ['string'],
                  maleCount: values.maleCount,
                  femaleCount: values.femaleCount,
                  unidentifiedCount: values.unidentifiedCount,
                  status: 'string',
                  vectorOfDiseaseCd: 'string',
                  genderCd: 'string',
                },
              };
              onSave(data);
            }
            actions.setSubmitting(false);
            actions.setErrors({});
          }}
          render={({ values, errors, status, touched, isSubmitting, setFieldValue }) => (
            <Form>
              <div className="row section">
                <div className="col-md-9 col-xl-6">
                  <div className="row nea-select-box form-group">
                    <div className="col-md-4 col-xl-3">
                      <label className="col-form-label">Findings {index}</label>
                    </div>
                    <div className="col-md-8 col-xl-9">
                      <Field
                        component="select"
                        name="findingStatus"
                        className="form-control"
                        placeholder="Please select"
                      >
                        {statusLOV.map((item, sIndex) => (
                          <option value={item} key={`finding_status_select_${sIndex.toString()}`}>
                            {item}
                          </option>
                        ))}
                      </Field>
                    </div>
                  </div>
                </div>
                <div className="col-md-3 col-xl-6">
                  <div className="nea-btn-group">
                    <button
                      type="button"
                      className="btn btn-outline-primary mr-2"
                      disabled={isSubmitting}
                      onClick={this.onClickClear}
                    >
                      Clear
                    </button>
                    <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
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
                      <Field
                        component="select"
                        name="specimenName"
                        className="form-control"
                        placeholder="Please select"
                      >
                        {SpecimenTypes.map((specimen, index) => (
                          <option key={`specimen_type_${index.toString()}`} value={specimen.name}>
                            {specimen.name}
                          </option>
                        ))}
                      </Field>
                    </div>
                  </div>
                </div>
                <div className="col-md-12 col-xl-6 form-nea__checkgroup">
                  <div className="form-nea__checkgroup-toggle show">
                    {values.specimenName === 'Rodent' && (
                      <div className="nea-select-box form-group marginBottom15">
                        <div className="row">
                          <div className="col-md-3 col-xl-5">
                            <label className="col-form-label">Specimen Type</label>
                          </div>
                          <div className="col-md-9 col-xl-7">
                            <Field
                              component="select"
                              name="specimenType"
                              className="form-control"
                              placeholder="Please select"
                            >
                              {RodentSpecimenTypes.map((specimen, rIndex) => (
                                <option
                                  key={`rodent_specimen_type_${rIndex.toString()}`}
                                  value={specimen}
                                >
                                  {specimen}
                                </option>
                              ))}
                            </Field>
                          </div>
                        </div>
                      </div>
                    )}
                    {values.specimenName !== 'Rodent' && (
                      <div className="form-group marginBottom15">
                        <div className="row">
                          <div className="col-md-3 col-xl-12">
                            <label className="col-form-label">Specimen Stage</label>
                          </div>
                          <div className="col-md-9 col-xl-12">
                            {this.renderSpecimenStage(values, setFieldValue)}
                          </div>
                        </div>
                      </div>
                    )}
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
                        <Field
                          component="select"
                          name="speciesName"
                          className="form-control"
                          placeholder="Please select"
                        >
                          {species.map((item, index) => (
                            <option value={item.name} key={`species_type_${index.toString()}`}>
                              {item.name}
                            </option>
                          ))}
                        </Field>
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
                        <label className="col-form-label">Vector of Diseases</label>
                      </div>
                      <div className="col-md-9">
                        <Field
                          type="text"
                          name="vectorOfDisease"
                          className="form-control textField"
                          readOnly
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
                      <div className="col-9 btn-group btn-group-toggle" data-toggle="buttons">
                        <label
                          className={`btn btn-primary ${
                            values.sampleTreatment === 'Destroy' ? 'active' : ''
                          }`}
                        >
                          <Field type="radio" name="sampleTreatment" value="Destroy" />
                          Destroy
                        </label>
                        <label
                          className={`btn btn-primary ${
                            values.sampleTreatment === 'Research' ? 'active' : ''
                          }`}
                        >
                          <Field type="radio" name="sampleTreatment" value="Research" />
                          Research
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
                {values.sampleTreatment === 'Research' && (
                  <div className="col-xl-6 col-md-12 form-nea__checkgroup">
                    <div className="form-nea__checkgroup-toggle show">
                      <div className="nea-select-box form-group marginBottom15">
                        <div className="row">
                          <div className="col-md-3 col-xl-5">
                            <label className="col-form-label">Purpose</label>
                          </div>
                          <div className="col-md-9 col-xl-7">
                            <Field
                              component="select"
                              name="purpose"
                              className="form-control"
                              placeholder="Please select"
                            >
                              <option value="purpose1">Purpose 1</option>
                              <option value="purpose1">Purpose 2</option>
                            </Field>
                          </div>
                        </div>
                      </div>
                      <div className="nea-text-box form-group">
                        <div className="row">
                          <div className="col-md-3 col-xl-5">
                            <label className="col-form-label">Officer Name</label>
                          </div>
                          <div className="col-md-9 col-xl-7">
                            <Field
                              type="text"
                              name="researcherName"
                              className="form-control textField"
                              placeholder="Officer Name"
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
                        <Field
                          component="textarea"
                          name="remarks"
                          className="form-control"
                          rows="3"
                          placeholder="Remarks"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Form>
          )}
        />
        {/* <div className="row section">
          <div className="col-md-9 col-xl-6">
            <div className="row nea-select-box form-group">
              <div className="col-md-4 col-xl-3">
                <label className="col-form-label">Findings {index}</label>
              </div>
              <div className="col-md-8 col-xl-9">
                <select className="form-control" placeholder="Please select">
                  {SampleFindingStatus.map((item, sIndex) => (
                    <option value={item} key={`finding_status_select_${sIndex.toString()}`}>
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
                onClick={this.onClickClear}
              >
                Clear
              </button>
              <button type="button" className="btn btn-primary" onClick={this.onClickSave}>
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
                  value={specimenName}
                  placeholder="Please select"
                  onChange={this.onSelectSpecimen}
                >
                  {SpecimenTypes.map((specimen, index) => (
                    <option key={`specimen_type_${index.toString()}`} value={specimen.name}>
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
                  <p style={{ padding: '13px 0', marginBottom: 0 }}>Specimen Stage</p>
                </div>
                <div className="col-md-9 col-xl-12">{this.renderSpecimenStage(specimenStage)}</div>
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
                    value={speciesName}
                    placeholder="Please select"
                    onChange={e => this.onSelectSpecies(e.target.value)}
                  >
                    {species.map((item, index) => (
                      <option value={item.name} key={`species_type_${index.toString()}`}>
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
                  <label className="col-form-label">Vector of Diseases</label>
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
                <div className="col-9 btn-group btn-group-toggle" data-toggle="buttons">
                  <label
                    className={`btn btn-primary ${sampleTreatment === 'Destroy' ? 'active' : ''}`}
                  >
                    <input
                      type="radio"
                      name="options"
                      id="option1"
                      value="Destroy"
                      onChange={e => this.onChangeSampleTreatment(e.target.value)}
                    />
                    Destroy
                  </label>
                  <label
                    className={`btn btn-primary ${sampleTreatment === 'Research' ? 'active' : ''}`}
                  >
                    <input
                      type="radio"
                      name="options"
                      id="option2"
                      value="Research"
                      onChange={e => this.onChangeSampleTreatment(e.target.value)}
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
                      <select className="form-control" value={purpose} placeholder="Please select">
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
                        placeholder="Officer Name"
                        value={researcherName}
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
                  <textarea
                    className="form-control"
                    name=""
                    id=""
                    rows="3"
                    placeholder="Remarks"
                    value={remarks}
                  />
                </div>
              </div>
            </div>
          </div>
        </div> */}
      </div>
    );
  }
}

export default EditableFindings;
