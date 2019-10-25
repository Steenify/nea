import React from 'react';
import BinaryImageGallery from 'components/common/binaryImageGallery';

const LarvalInstars = ['1', '2', '3', '4'];

class ReadOnlyFindings extends React.PureComponent {
  renderSpecimenStage = finding => {
    const { specimenStage, maleCount, femaleCount, unidentifiedCount } = finding;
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

    if (LarvalInstars.some(item => specimenStage.includes(item))) {
      resultHtml.push(
        <li className="form-nea__block" key="specimen_stage_larval_instar">
          <div className="nea-chkbx form-group">
            <label className="custom-chckbbox">
              Larval Instar
              <input className="form-control checked" type="checkbox" value="" checked disabled />
              <span className="checkmark" />
            </label>
          </div>
          <ul className="form-nea__checkgroup-ul show">
            {LarvalInstars.map(item => (
              <li className="form-nea__inline" key={`specimen_stage_larval_instar_${item}`}>
                <div className="nea-chkbx form-group">
                  <label className="custom-chckbbox">
                    {item}
                    <input
                      className={`form-control ${specimenStage.includes(item) && 'checked'}`}
                      type="checkbox"
                      value={item}
                    />
                    <span className="checkmark disabled" />
                  </label>
                </div>
              </li>
            ))}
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
                Adult
                <input
                  className="form-control checked"
                  type="checkbox"
                  value={stage}
                  checked
                  disabled
                />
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
                      value={maleCount}
                      placeholder="00"
                      disabled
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
                      value={femaleCount}
                      placeholder="00"
                      disabled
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
                      value={unidentifiedCount}
                      placeholder="00"
                      disabled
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
                <input
                  className="form-control checked"
                  type="checkbox"
                  value={stage}
                  checked
                  readOnly
                />
                <span className="checkmark" />
              </label>
            </div>
          </li>,
        );
      }
    });

    return <ul className="form-nea__checkgroup mt-1-tablet">{resultHtml}</ul>;
  };

  render() {
    const { finding, index, isShowEdit, onPressEdit } = this.props;
    const {
      // findingsId,
      findingStatus,
      specimenName,
      speciesName,
      vectorOfDisease,
      sampleTreatment,
      purpose,
      researcherName,
      // specimenStage,
      specimenType,
      remarks,
      fileIdList,
    } = finding;
    const checkFindingStatus =
      !findingStatus || findingStatus === 'Pending' || findingStatus === 'Identified';
    return (
      <div>
        <div className="row section">
          <div className="col-6">
            <div className=" row">
              <div className="col-md-4 col-xl-3 ">
                <label className="col-form-label">Findings {index}</label>
              </div>
              <div className="col-md-8 col-xl-9">
                <p className="col-form-label">{findingStatus}</p>
              </div>
            </div>
          </div>
          {isShowEdit && (
            <div className="col-6">
              <div className="nea-btn-group">
                <small className="mr-3" style={{ alignSelf: 'center' }}>
                  Save as at <span>01/02/2019 18:00</span>
                </small>
                <button
                  type="button"
                  className="btn btn-outline-primary"
                  onClick={onPressEdit && onPressEdit}
                >
                  Edit
                </button>
              </div>
            </div>
          )}
        </div>
        {checkFindingStatus && (
          <div className="row section">
            <div className="col-6">
              <div className="label-group">
                <label className="col-form-label">Specimen</label>
                <p className="col-form-label font-weight-bold">{specimenName}</p>
              </div>
              <div className="label-group">
                <label className="col-form-label">Species</label>
                <p className="col-form-label font-weight-bold font-italic">{speciesName}</p>
              </div>
              <div className="label-group">
                <label className="col-form-label">Vector of Disease</label>
                <p className="col-form-label font-weight-bold font-italic">{vectorOfDisease}</p>
              </div>
              <div className="label-group">
                <label className="col-form-label">Sample Treatment</label>
                <p className="col-form-label font-weight-bold">{sampleTreatment}</p>
              </div>
              {sampleTreatment === 'Research' && (
                <>
                  <div className="label-group">
                    <label className="col-form-label">Purpose</label>
                    <p className="col-form-label font-weight-bold">{purpose}</p>
                  </div>
                  <div className="label-group">
                    <label className="col-form-label">Officer Name</label>
                    <p className="col-form-label font-weight-bold">{researcherName}</p>
                  </div>
                </>
              )}
            </div>
            <div className="col-6">
              {specimenName === 'Rodent' && (
                <div className="label-group">
                  <label className="col-form-label">Specimen Type</label>
                  <p className="col-form-label font-weight-bold">{specimenType}</p>
                </div>
              )}
              {specimenName !== 'Rodent' && (
                <div className="label-group">
                  <label className="col-form-label">Specimen Stage</label>
                  <div className="col-form-label font-weight-bold">
                    {this.renderSpecimenStage(finding)}
                  </div>
                </div>
              )}
              <div className="label-group">
                <label className="col-form-label">Remarks</label>
                <p className="col-form-label font-weight-bold">{remarks}</p>
              </div>
            </div>
          </div>
        )}
        {!checkFindingStatus && (
          <div className="row section">
            <div className="col-md-12 col-xl-6">
              <div className="nea-text-box form-group row">
                <div className="col-3">
                  <label className="col-form-label">Remarks</label>
                </div>
                <div className="col-9">
                  <p className="col-form-label font-weight-bold">{remarks}</p>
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
                      <BinaryImageGallery fileIdList={fileIdList} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default ReadOnlyFindings;
