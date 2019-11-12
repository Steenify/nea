import React from 'react';

import ValidationField from 'components/common/validationField';

const StatementOfcer = props => {
  const { fontSize, isAmending, isEditing, values } = props;
  const habitatInfos = values?.habitatInfos || [];

  const renderReadonlyOfficerInfo = () => (
    <>
      On <strong>{values?.officerInfo?.inspectionDate}</strong>, at about{' '}
      <strong>{values?.officerInfo?.inspectionTime}</strong>, I was deployed to{' '}
      <strong>{values?.officerInfo?.breedingLocation}</strong> and detected{' '}
      <strong>{values?.officerInfo?.vectorType}</strong>. The sample was shown to the{' '}
      <strong>
        {values?.officerInfo?.witnessRelationship}, {values?.officerInfo?.witnessName},{' '}
        {values?.officerInfo?.witnessIdType} {values?.officerInfo?.witnessId}
      </strong>{' '}
    </>
  );

  const renderEditableOfficerInfo = () => (
    <>
      On{' '}
      <ValidationField
        name="officerInfo.inspectionDate"
        placeholder="Date"
        inputClassName="d-inline wf-100 hf-48"
        inputComponent="singleDatePicker"
        hideError
      />{' '}
      , at about{' '}
      <ValidationField
        name="officerInfo.inspectionTime"
        placeholder="Time"
        inputClassName="d-inline wf-100 hf-48"
        inputComponent="timePicker"
        hideError
      />{' '}
      , I was deployed to carry out vector control survey at{' '}
      <ValidationField
        name="officerInfo.breedingLocation"
        placeholder="(exact breeding location)"
        inputClassName="d-inline wf-400 hf-48"
        hideError
      />{' '}
      and I detected{' '}
      <ValidationField
        name="officerInfo.vectorType"
        placeholder="Vector Type"
        inputClassName="d-inline hf-48"
        inputComponent="select"
        hideError
      >
        <option value="">--Select--</option>
        <option value="MQ">Mosquito Breeding</option>
      </ValidationField>{' '}
      .
      <br />
      The sample was shown to the{' '}
      <ValidationField
        name="officerInfo.witnessRelationship"
        placeholder="Witness Relationship"
        inputClassName="d-inline hf-48"
        inputComponent="select"
        hideError
      >
        <option value="">--Select--</option>
        <option value="TENANT">Tenant</option>
      </ValidationField>{' '}
      ,{' '}
      <ValidationField
        name="officerInfo.witnessName"
        placeholder="Witness Name"
        inputClassName="d-inline wf-400 hf-48"
        hideError
      />{' '}
      ,{' '}
      <ValidationField
        name="officerInfo.witnessIdType"
        placeholder="Witness ID Type"
        inputClassName="d-inline hf-48"
        inputComponent="select"
        hideError
      >
        <option value="">--Select--</option>
        <option value="NRIC">NRIC</option>
        <option value="FIN">FIN</option>
      </ValidationField>{' '}
      <ValidationField
        name="officerInfo.witnessId"
        placeholder="Witness ID"
        inputClassName="d-inline wf-200 hf-48"
        hideError
      />
      .
    </>
  );

  return (
    <>
      <div className="marginTop20 marginBottom60" style={{ fontSize: `${fontSize}px` }}>
        <div className="cardWrapper">
          <div className="cardTitle bg-blue text-white">Officer Information</div>
          <div className="cardDesc bg-white">
            <div>
              <div className="row paddingBottom10">
                <div className="col-md-4 col-lg-3">Name of Officer</div>
                <div className="col-md-4 col-lg-3">{values?.officerInfo?.officerName}</div>
              </div>
              <div className="row paddingBottom10">
                <div className="col-md-4 col-lg-3">NRIC</div>
                <div className="col-md-4 col-lg-3">{values?.officerInfo?.officerId}</div>
              </div>
              <div className="row paddingBottom10">
                <div className="col-md-4 col-lg-3">Designation</div>
                <div className="col-md-4 col-lg-3">{values?.officerInfo?.designation}</div>
              </div>
              <div className="row paddingBottom10">
                <div className="col-md-4 col-lg-3">Regional Office</div>
                <div className="col-md-4 col-lg-3">{values?.officerInfo?.regionOffice}</div>
              </div>
              <div className="row paddingBottom10">
                <div className="col-md-4 col-lg-3">Constituency in Charge</div>
                <div className="col-md-4 col-lg-3">{values?.officerInfo?.division}</div>
              </div>
            </div>
            <div className="row paddingTop20">
              <div className="col-md-12">
                {isEditing ? renderEditableOfficerInfo() : renderReadonlyOfficerInfo()}
                <br />
                <br />
                Verbally given / Physically seen
                <br />
                Details of breeding detected are as follow:
              </div>
            </div>
          </div>
        </div>
        <div className="cardWrapper">
          <div className="cardTitle bg-blue text-white">Habitat Information</div>
          <div className="cardDesc bg-white">
            <div className="row">
              <div className="col-md-12">
                <div className="">
                  <div className="tblCompo habitatTbl">
                    <table>
                      <thead>
                        <tr className="tbl-headings">
                          <th align="left" valign="middle" className="col1">
                            S/No
                          </th>
                          <th align="left" valign="middle" className="col2">
                            Habitat Type
                          </th>
                          <th align="left" valign="middle" className="col4">
                            Habitat Size
                          </th>
                          <th align="left" valign="middle" className="col4">
                            Location
                          </th>
                          <th align="center" valign="middle" colSpan="2" className="col5 text-center">
                            Density
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {habitatInfos.map((habitat, hIndex) => (
                          <tr key={`habitat_table_row_${hIndex + 1}`}>
                            <td align="left" valign="middle" className="text-blue">
                              {habitat?.serialNo}
                            </td>
                            <td align="left" valign="middle">
                              {habitat?.habitatType}
                            </td>
                            <td align="left" valign="middle">
                              {habitat?.habitatSize}
                            </td>
                            <td align="left" valign="middle">
                              {habitat?.locationBreeding}
                            </td>
                            <td align="left" valign="middle">
                              {habitat?.densityInContainer}
                            </td>
                            <td align="left" valign="middle">
                              {habitat?.densityPerDip}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="cardWrapper">
          <div className="cardTitle bg-blue text-white">Remarks</div>
          <div className="cardDesc bg-white">
            <div className="row">
              {isEditing && (
                <>
                  <div className="col-md-8">
                    <ValidationField name="remarks" placeholder="Remarks" inputComponent="textarea" />
                    <br />
                    <br />
                  </div>
                  <div className="col-md-4">
                    <button type="button" className="btn btn-outline-primary float-right">
                      Upload Additional Documents
                    </button>
                    <br />
                    <br />
                  </div>
                </>
              )}
              {!isEditing && (
                <div className="col-md-12">
                  {values?.remarks}
                  <br />
                  <br />
                </div>
              )}
            </div>
            <div className="row">
              <div className="col-md-12">
                <strong>
                  The above statement is true to the best of my knowledge and belief. I understand that if the statement
                  will be tendered in evidence, I will be liable to prosecution if I have willfully stated anything
                  which I know to be false or does not believe to be true.
                </strong>
              </div>
            </div>
            <div>
              <div className="row paddingBottom30 paddingTop40">
                <div className="col-md-2">Date of Statement</div>
                <div className="col-md-4">
                  <strong>{values?.dateOfStatement}</strong>
                </div>
              </div>
            </div>
            {!isEditing && (
              <div className="row">
                <div className="col-md-12 paddingTop10 paddingBottom30">
                  <div className="downloadBtn">
                    <a href="#">Download Statement of Officer</a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        {isAmending && (
          <div className="cardWrapper">
            <div className="cardTitle bg-blue text-white">Reason for Amendment</div>
            <div className="cardDesc bg-white">
              <div className="row">
                {isEditing && (
                  <div className="col-md-8">
                    <ValidationField
                      name="reasonForAmendment"
                      placeholder="Reason For Amendment"
                      inputComponent="textarea"
                    />
                  </div>
                )}
                {!isEditing && <div className="col-md-12">{values?.reasonForAmendment}</div>}
              </div>
              <div>
                <div className="row paddingBottom30 paddingTop40">
                  <div className="col-md-2">Date of Amendment</div>
                  <div className="col-md-4">
                    <strong>
                      {values?.dateOfAmendment} {isEditing && "(today's date)"}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
export default StatementOfcer;
