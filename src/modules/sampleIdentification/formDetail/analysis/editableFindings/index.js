/* eslint-disable react/button-has-type */
import React from 'react';
import { Formik, Field, Form, ErrorMessage, FieldArray } from 'formik';
import { isEmpty } from 'lodash';

import {
  SampleFindingStatusLOV,
  SpecimensLOV,
  RodentSpecimenTypeLOV,
  PurposeLOV,
  SampleTreatmentLOV,
} from 'constants/data-list';

import { getFindingStatusLOV } from 'services/LOV/sampleInspectionForm';
import DropBox from 'components/common/dropbox';
import CustomModal from 'components/common/modal';
import { toast } from 'react-toastify';

// import { submitFindingAction } from '../../action';

const LarvalInstars = ['1', '2', '3', '4'];

const initialState = {
  statusLOV: SampleFindingStatusLOV,
  specimenLOV: SpecimensLOV,
  specimenTypeLOV: RodentSpecimenTypeLOV,
  specimenStageLOV: SpecimensLOV[0].species[0].specimenStage,
  speciesLOV: SpecimensLOV[0].species,
  vectorOfDiseaseLOV: SpecimensLOV[0].species[0].vectorOfDisease,
  purposeLOV: PurposeLOV,
  sampleTreatmentLOV: SampleTreatmentLOV,
  selectedSpecimenIndex: 0,
  selectedSpeciesIndex: 0,
  rejFileList: [],
  isShowRemoveModal: false,
};

class EditableFindings extends React.Component {
  constructor(props) {
    super(props);
    this.state = initialState;
  }

  async componentDidMount() {
    const {
      finding: { specimenName, speciesName },
    } = this.props;
    const statusResponse = await getFindingStatusLOV();

    this.setState({
      statusLOV: statusResponse.status === 200 ? statusResponse.data : [],
    });

    // this.onSelectSpecimen(specimenName, () => {
    //   // this.onSelectSpecies(speciesName);
    // });
  }

  onSelectSpecimen = (selectedSpecimen, callback) => {
    const { specimenLOV } = this.state;
    const index = specimenLOV.findIndex(item => item.name === selectedSpecimen);
    if (index === -1) {
      this.setState({
        selectedSpecimenIndex: -1,
        specimenStageLOV: [],
        speciesLOV: [],
        vectorOfDiseaseLOV: '',
      });
    } else {
      this.setState(
        {
          selectedSpecimenIndex: index,
          specimenStageLOV: specimenLOV[index].species[0].specimenStage,
          speciesLOV: specimenLOV[index].species,
          vectorOfDiseaseLOV: specimenLOV[index].species[0].vectorOfDisease,
        },
        () => {
          if (callback) callback();
        },
      );
    }
  };

  onSelectSpecies = selectedSpecies => {
    const { speciesLOV, selectedSpecimenIndex } = this.state;
    const kIndex = speciesLOV.findIndex(item => item.name === selectedSpecies);
    this.setState({
      specimenStageLOV: SpecimensLOV[selectedSpecimenIndex].species[kIndex].specimenStage,
      vectorOfDiseaseLOV: SpecimensLOV[selectedSpecimenIndex].species[kIndex].vectorOfDisease,
    });
  };

  renderSpecimenStage = (finding, setFieldValue) => {
    const { specimenStageLOV } = this.state;
    const { specimenStage, isLarvalInstarSelected } = finding;
    let selectedStages = [];
    if (specimenStage && specimenStage.length > 0) {
      selectedStages = specimenStage;
    }

    const adultCheck = stage => {
      return stage === 'Adult';
    };
    const larvalInstarCheck = stage => {
      return LarvalInstars.includes(stage);
    };
    const resultHtml = [];

    if (specimenStageLOV.some(stage => larvalInstarCheck(stage))) {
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
                  const stages = new Set(selectedStages);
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
                            className={`form-control ${selectedStages.includes(item) && 'checked'}`}
                            name="specimenStage"
                            type="checkbox"
                            value={item.toString()}
                            checked={selectedStages.includes(item)}
                            onChange={e => {
                              if (e.target.checked) arrayHelpers.push(item);
                              else {
                                const idx = selectedStages.indexOf(item);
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
    }
    specimenStageLOV.forEach((stage, index) => {
      if (adultCheck(stage)) {
        resultHtml.push(
          <FieldArray
            key={`specimen_stage_field_array_${stage}`}
            name="specimenStage"
            render={arrayHelpers => (
              <li
                className="form-nea__block form-group"
                key={`specimen_stage_${stage}_${index.toString()}`}
              >
                <div className="nea-chkbx form-group mb-0">
                  <label className="custom-chckbbox">
                    Adult
                    <input
                      className={`form-control ${selectedStages.includes(stage) && 'checked'}`}
                      name="specimenStage"
                      type="checkbox"
                      value={stage}
                      checked={selectedStages.includes(stage)}
                      onChange={e => {
                        if (e.target.checked) arrayHelpers.push(stage);
                        else {
                          const idx = selectedStages.indexOf(stage);
                          arrayHelpers.remove(idx);
                        }
                      }}
                    />
                    <span className="checkmark" />
                  </label>
                </div>
                {selectedStages.includes(stage) && (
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
                )}
              </li>
            )}
          />,
        );
      } else if (!larvalInstarCheck(stage)) {
        resultHtml.push(
          <FieldArray
            key={`specimen_stage_field_array_${stage}`}
            name="specimenStage"
            render={arrayHelpers => (
              <li className="form-nea__block" key={`specimen_stage_${stage}_${index.toString()}`}>
                <div className="nea-chkbx form-group">
                  <label className="custom-chckbbox">
                    {stage}
                    <input
                      className={`form-control ${selectedStages.includes(stage) && 'checked'}`}
                      type="checkbox"
                      value={stage}
                      checked={selectedStages.includes(stage)}
                      onChange={e => {
                        if (e.target.checked) arrayHelpers.push(stage);
                        else {
                          const idx = selectedStages.indexOf(stage);
                          arrayHelpers.remove(idx);
                        }
                      }}
                    />
                    <span className="checkmark" />
                  </label>
                </div>
              </li>
            )}
          />,
        );
      }
    });

    return <ul className="form-nea__checkgroup mt-1-tablet">{resultHtml}</ul>;
  };

  onClickClear = () => {
    this.setState({
      ...initialState,
    });
  };

  onRemoveFinding = () => {
    const {
      finding: { findingsId },
      onRemove,
      sampleId,
    } = this.props;
    if (onRemove) onRemove({ sampleId, findingsId });
    this.setState({ isShowRemoveModal: false });
  };

  render() {
    const { finding, index, onSave } = this.props;
    const {
      // findingsId,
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
      fileIdList,
    } = finding;
    const {
      // selectedSpecimenIndex,
      // selectedSpeciesIndex,
      statusLOV,
      specimenLOV,
      specimenTypeLOV,
      // specimenStageLOV,
      speciesLOV,
      vectorOfDiseaseLOV,
      purposeLOV,
      sampleTreatmentLOV,
      isShowRemoveModal,
    } = this.state;
    return (
      <div>
        <Formik
          initialValues={{
            ...finding,
            isLarvalInstarSelected:
              specimenStage && specimenStage.length > 0
                ? LarvalInstars.some(item => specimenStage.includes(item))
                : false,
          }}
          validate={values => {
            const errors = {};
            const checkStatusInvalid =
              values.findingStatus !== 'Pending' && values.findingStatus !== 'Identified';
            if (checkStatusInvalid) {
              if (values.findingStatus === 'Others' && !values.remarks) {
                errors.remarks = 'Remark must be entered if Findings is ‘Others’';
              }
            } else {
              if (!values.specimenName) errors.specimenName = 'Required';
              if (!values.speciesName) errors.speciesName = 'Required';
              if (!values.sampleTreatment) errors.sampleTreatment = 'Required';
              else if (values.sampleTreatment === 'Research') {
                if (!values.purpose) errors.purpose = 'Required';
                if (!values.researcherName) errors.researcherName = 'Required';
              }
            }
            return errors;
          }}
          onSubmit={(values, actions) => {
            if (onSave) {
              const checkStatusInvalid =
                values.findingStatus !== 'Pending' && values.findingStatus !== 'Identified';
              const fileIdList = checkStatusInvalid
                ? this.dropBoxRef.getFileList().map(file => file.fileId)
                : [];
              onSave({
                ...values,
                vectorOfDisease: vectorOfDiseaseLOV,
                fileIdList,
              });
            }
            actions.setSubmitting(false);
            actions.setErrors({});
          }}
          render={({ values, errors, isSubmitting, setFieldValue }) => {
            const checkSpecimen = values.specimenName;
            const checkStatusInvalid =
              values.findingStatus !== 'Pending' && values.findingStatus !== 'Identified';
            return (
              <Form>
                <div className="row section">
                  <div className="col-md-9 col-xl-6">
                    <div className="row nea-select-box form-group">
                      <div className="col-md-3 col-xl-3">
                        <label className="col-form-label">Findings {index}</label>
                      </div>
                      <div className="col-md-9 col-xl-9">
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
                        className="btn btn-outline-danger mr-2"
                        disabled={isSubmitting}
                        onClick={() => this.setState({ isShowRemoveModal: true })}
                      >
                        Remove
                      </button>
                      <button
                        type="reset"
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
                {!checkStatusInvalid && (
                  <>
                    <div className="row section">
                      <div className="col-md-12 col-xl-6">
                        <div className="nea-select-box form-group row">
                          <div className="col-md-3 col-xl-3">
                            <label className="col-form-label">Specimen</label>
                            <ErrorMessage
                              className="col-form-error-label"
                              name="specimenName"
                              component="div"
                            />
                          </div>
                          <div className="col-md-9 col-xl-9">
                            <Field
                              component="select"
                              name="specimenName"
                              className="form-control"
                              placeholder="Please select"
                              onChange={e => {
                                const { value } = e.target;
                                setFieldValue('specimenName', value);
                                this.onSelectSpecimen(value);
                              }}
                            >
                              {specimenLOV.map((specimen, index) => (
                                <option
                                  key={`specimen_type_${index + 1}`}
                                  value={
                                    specimen.value !== undefined ? specimen.value : specimen.name
                                  }
                                >
                                  {specimen.name}
                                </option>
                              ))}
                            </Field>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-12 col-xl-6 form-nea__checkgroup">
                        {checkSpecimen && (
                          <div className="form-nea__checkgroup-toggle show">
                            {values.specimenName === 'Rodent' && (
                              <div className="nea-select-box form-group marginBottom15 row">
                                <div className="col-md-3 col-xl-3">
                                  <label className="col-form-label">Specimen Type</label>
                                </div>
                                <div className="col-md-9 col-xl-9">
                                  <Field
                                    component="select"
                                    name="specimenType"
                                    className="form-control"
                                    placeholder="Please select"
                                  >
                                    {specimenTypeLOV.map((specimen, rIndex) => (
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
                            <div className="nea-text-box form-group">
                              <div className="row">
                                <div className="col-3">
                                  <label className="col-form-label">Remarks</label>
                                  <ErrorMessage
                                    className="col-form-error-label"
                                    name="remarks"
                                    component="div"
                                  />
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
                        )}
                      </div>
                    </div>
                    <div className="row section">
                      <div className="col-md-9 col-xl-6">
                        <div className="nea-select-box form-group row">
                          <div className="col-md-3 col-xl-3">
                            <label className="col-form-label">Species</label>
                            <ErrorMessage
                              className="col-form-error-label"
                              name="speciesName"
                              component="div"
                            />
                          </div>
                          <div className="col-md-9 col-xl-9">
                            <Field
                              component="select"
                              name="speciesName"
                              className="form-control"
                              placeholder="Please select"
                              disabled={!checkSpecimen}
                              onChange={e => {
                                const { value } = e.target;
                                setFieldValue('speciesName', value);
                                this.onSelectSpecies(value);
                              }}
                            >
                              {checkSpecimen &&
                                speciesLOV.map((item, index) => (
                                  <option
                                    value={item.value !== undefined ? item.value : item.name}
                                    key={`species_type_${index + 1}`}
                                  >
                                    {item.name}
                                  </option>
                                ))}
                            </Field>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="row section">
                      <div className="col-md-12 col-xl-6">
                        <div className="nea-text-box form-group row">
                          <div className="col-md-3">
                            <label className="col-form-label">Vector of Diseases</label>
                          </div>
                          <div className="col-md-9">
                            <Field
                              type="text"
                              name="vectorOfDisease"
                              className="form-control textField"
                              value={vectorOfDiseaseLOV}
                              readOnly
                            />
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
                              <ErrorMessage
                                className="col-form-error-label"
                                name="sampleTreatment"
                                component="div"
                              />
                            </div>
                            <div className="col-9 btn-group btn-group-toggle" data-toggle="buttons">
                              {sampleTreatmentLOV.map((treatment, tIndex) => (
                                <label
                                  key={`sample_treatment_${tIndex + 1}`}
                                  className={`btn btn-primary ${
                                    values.sampleTreatment === treatment ? 'active' : ''
                                  }`}
                                >
                                  <Field type="radio" name="sampleTreatment" value={treatment} />
                                  {treatment}
                                </label>
                              ))}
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
                                  <ErrorMessage
                                    className="col-form-error-label"
                                    name="purpose"
                                    component="div"
                                  />
                                </div>
                                <div className="col-md-9 col-xl-7">
                                  <Field
                                    component="select"
                                    name="purpose"
                                    className="form-control"
                                    placeholder="Please select"
                                  >
                                    {purposeLOV.map((purpose, pIndex) => (
                                      <option key={`purporse_LOV_${pIndex + 1}`} value={purpose}>
                                        {purpose}
                                      </option>
                                    ))}
                                  </Field>
                                </div>
                              </div>
                            </div>
                            <div className="nea-text-box form-group">
                              <div className="row">
                                <div className="col-md-3 col-xl-5">
                                  <label className="col-form-label">Officer Name</label>
                                  <ErrorMessage
                                    className="col-form-error-label"
                                    name="researcherName"
                                    component="div"
                                  />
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
                  </>
                )}
                {checkStatusInvalid && (
                  <div className="row section">
                    <div className="col-md-12 col-xl-6">
                      <div className="nea-text-box form-group row">
                        <div className="col-3">
                          <label className="col-form-label">Remarks</label>
                          <ErrorMessage
                            className="col-form-error-label"
                            name="remarks"
                            component="div"
                          />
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
                    <div className="col-md-12 col-xl-6 form-nea__checkgroup">
                      <div className="form-nea__checkgroup-toggle show">
                        <div className="form-group marginBottom15">
                          <div className="row">
                            <div className="col-md-3 col-xl-3">
                              <label className="col-form-label">Images</label>
                            </div>
                            <div className="col-md-9 col-xl-9">
                              <DropBox
                                fileIdList={fileIdList}
                                ref={ref => {
                                  this.dropBoxRef = ref;
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {/* <div className="row section">
                <div className="col-12">
                  <div className="nea-text-box form-group">
                    <div className="row">
                      <div className="col-3">
                        <label className="col-form-label">Remarks</label>
                        <ErrorMessage
                          className="col-form-error-label"
                          name="remarks"
                          component="div"
                        />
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
              </div> */}
              </Form>
            );
          }}
        />
        <CustomModal
          isOpen={isShowRemoveModal}
          headerTitle="Confirm remove finding."
          cancelTitle="Cancel"
          onCancel={() => this.setState({ isShowRemoveModal: false })}
          confirmTitle="Confirm"
          onConfirm={this.onRemoveFinding}
        />
      </div>
    );
  }
}

export default EditableFindings;
