/* eslint-disable no-shadow */
/* eslint-disable space-before-function-paren */
/* eslint-disable func-names */
/* eslint-disable react/jsx-one-expression-per-line */
import React from 'react';
import { connect } from 'react-redux';
import update from 'react-addons-update';
import { UncontrolledCollapse, CardBody, Card } from 'reactstrap';

import { SampleFindingStatus, SpecimenTypes } from 'constants/data-list';

import Accordion from 'components/common/accordion';
import ReadOnlyFindings from './readonlyFindings';
import EditableFindings from './editableFindings';
import { addFindingAction, submitFindingAction, toggleFindingAction } from '../action';

// import Dropbox from 'components/pages/';
// import Review from '../review';

// import './style.scss';

class AnalysisTab extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      habitatGroups: props.detail.habitatGroups,
    };
  }

  onAddFindingForSample = sampleId => {
    const { habitatGroups } = this.state;
    let habitatIndex = -1;
    let sampleIndex = -1;
    habitatGroups.forEach((habitat, hIndex) => {
      if (habitat.samples) {
        habitat.samples.forEach((sample, sIndex) => {
          if (sample.sampleId === sampleId) {
            habitatIndex = hIndex;
            sampleIndex = sIndex;
          }
        });
      }
    });
    if (habitatGroups[habitatIndex].samples[sampleIndex].findings) {
      habitatGroups[habitatIndex].samples[sampleIndex].findings.push({});
    } else {
      habitatGroups[habitatIndex].samples[sampleIndex].findings = [{}];
    }
    this.setState({
      habitatGroups,
    });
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

  onSubmitFindings = params => {
    const { submitFindingAction } = this.props;
    console.log(params);
    submitFindingAction(params);
  };

  render() {
    const { habitatGroups } = this.state;
    const {
      detail,
      ui: { editingFindingIds },
      toggleFindingAction,
    } = this.props;

    if (!detail) {
      return null;
    }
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
                    <Accordion
                      id={`habitat_${hIndex + 1}_sample_${sIndex + 1}`}
                      isEdit={update}
                      headerColor={headerColor}
                      headerChildren={
                        <>
                          <span className="small-grey-text">Barcode ID: </span>
                          <span className="font-weight-bold">{barcodeId}</span>
                          <span className={`badge ${statusColor}`}>{sampleStatus}</span>
                        </>
                      }
                    >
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
                            if (editingFindingIds.has(finding.findingsId)) {
                              return (
                                <EditableFindings
                                  key={`editable_findings_${finding.findingsId}`}
                                  finding={finding}
                                  index={fIndex + 1}
                                  onSave={this.onSubmitFindings}
                                />
                              );
                            }
                            return (
                              <ReadOnlyFindings
                                key={`readonly_finding_${finding.findingsId}`}
                                finding={finding}
                                index={fIndex + 1}
                                isShowEdit={update}
                                onPressEdit={() => toggleFindingAction(finding.findingsId)}
                              />
                            );
                          })}
                        {update && (
                          <button
                            className="btn btn-outline-primary m-4 add-findings"
                            type="button"
                            onClick={() => this.onAddFindingForSample(sampleId)}
                          >
                            Add Findings
                          </button>
                        )}
                      </div>
                    </Accordion>
                  );
                })}
            </div>
          ))}
      </div>
    );
  }
}

// export default AnalysisTab;

const mapStateToProps = ({ global, sampleIdentificationReducers: { formDetail } }, ownProps) => ({
  ...ownProps,
  ...formDetail,
  fontSize: global.ui.fontSize,
});

const mapDispatchToProps = {
  addFindingAction,
  submitFindingAction,
  toggleFindingAction,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(AnalysisTab);
