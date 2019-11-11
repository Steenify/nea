/* eslint-disable react/jsx-boolean-value */
import React, { useEffect, useState } from 'react';
import { FormGroup, Label, Input } from 'reactstrap';
import { Formik, Field, Form, ErrorMessage, FieldArray } from 'formik';

const AdditionalInfo = props => {
  const { sof, values, setFieldValue } = props;
  const isAmending = false;
  const isEditable = sof?.additionalInfo?.isEditable || false;
  const isElderResidents = sof?.additionalInfo?.isElderResidents || false;
  const isMaidDomesticHelper = sof?.additionalInfo?.isMaidDomesticHelper || false;
  const isOtherOccupants = sof?.additionalInfo?.isOtherOccupants || false;
  const isPersonWithDisabilities = sof?.additionalInfo?.isPersonWithDisabilities || false;
  const isHoardingIssues = sof?.additionalInfo?.isHoardingIssues || false;
  const isHousekeepingIssues = sof?.additionalInfo?.isHousekeepingIssues || false;
  const editingRemarks = new Set();
  if (sof?.additionalInfo?.isEditable) {
    if (sof?.additionalInfo?.elderResidentsRemark) {
      editingRemarks.add('additionalInfo.elderResidentsRemark');
    }
    if (sof?.additionalInfo?.maidDomesticHelperRemark) {
      editingRemarks.add('additionalInfo.maidDomesticHelperRemark');
    }
    if (sof?.additionalInfo?.otherOccupantsRemark) {
      editingRemarks.add('additionalInfo.otherOccupantsRemark');
    }
    if (sof?.additionalInfo?.personWithDisabilitiesRemark) {
      editingRemarks.add('additionalInfo.personWithDisabilitiesRemark');
    }
    if (sof?.additionalInfo?.hoardingIssuesRemark) {
      editingRemarks.add('additionalInfo.hoardingIssuesRemark');
    }
    if (sof?.additionalInfo?.housekeepingIssuesRemark) {
      editingRemarks.add('additionalInfo.housekeepingIssuesRemark');
    }
  }

  console.log(values);

  const onAddRemark = remark => {
    if (editingRemarks.has(remark)) {
      editingRemarks.delete(remark);
    } else {
      editingRemarks.add(remark);
    }
  };

  const renderRemark = (name, value) => {
    if (isEditable) {
      if (editingRemarks.has(name)) {
        return (
          <>
            <div className="bold-text">Remarks</div>
            <div>
              <Field component="textarea" name={name} className="textareaField" rows="3" placeholder="Remarks" />
            </div>
          </>
        );
      }
      return (
        <div className="add-line-item">
          <button type="button" className="add-line--a btn" onClick={() => onAddRemark(name)}>
            <span className="add-line-plus">+</span>
            <span className="add-line-text">Add Remarks</span>
          </button>
        </div>
      );
    }
    return value && value !== '' ? (
      <>
        <div className="bold-text">Remarks</div>
        <div>{value}</div>
      </>
    ) : (
      <></>
    );
  };

  const renderRadioGroup = (name, value) => {
    return (
      <>
        <div className="col-md-5 col-lg-5 col-3">
          <FormGroup check>
            <Label check>
              <Field
                type="radio"
                name={name}
                value={true}
                checked={value === true}
                onChange={() => {
                  if (setFieldValue) setFieldValue(name, true);
                }}
                disabled={!isEditable}
              />{' '}
              Yes
            </Label>
          </FormGroup>
        </div>
        <div className="col-md-5 col-lg-5 col-3">
          <FormGroup check>
            <Label check>
              <Field
                type="radio"
                name={name}
                value={false}
                checked={value === false}
                onChange={() => {
                  if (setFieldValue) setFieldValue(name, false);
                }}
                disabled={!isEditable}
              />{' '}
              No
            </Label>
          </FormGroup>
        </div>
      </>
    );
  };
  return (
    <>
      <div className="marginTop20 marginBottom60">
        <div className="remarksCont bg-white">
          <div className="row">
            <div className="col-md-4 col-lg-3 bold-text">Elder residents</div>
            <div className="col-md-3 col-lg-2 xs-paddingBottom10 xs-paddingTop10">
              <div className="row">
                {renderRadioGroup(
                  'additionalInfo.isElderResidents',
                  values?.additionalInfo?.isElderResidents,
                  setFieldValue,
                )}
              </div>
            </div>
            <div className="col-md-5 col-lg-7">{renderRemark('additionalInfo.elderResidentsRemark')}</div>
          </div>
        </div>
        <div className="remarksCont bg-white">
          <div className="row">
            <div className="col-md-4 col-lg-3 bold-text">Maid/ domestic helper</div>
            <div className="col-md-3 col-lg-2 xs-paddingBottom10 xs-paddingTop10">
              <div className="row">
                {renderRadioGroup(
                  'additionalInfo.isMaidDomesticHelper',
                  values?.additionalInfo?.isMaidDomesticHelper,
                  setFieldValue,
                )}
              </div>
            </div>
            <div className="col-md-5 col-lg-7">{renderRemark('additionalInfo.maidDomesticHelperRemark')}</div>
          </div>
        </div>
        <div className="remarksCont bg-white">
          <div className="row">
            <div className="col-md-4 col-lg-3 bold-text">Other occupants</div>
            <div className="col-md-3 col-lg-2 xs-paddingBottom10 xs-paddingTop10">
              <div className="row">
                {renderRadioGroup(
                  'additionalInfo.isOtherOccupants',
                  values?.additionalInfo?.isOtherOccupants,
                  setFieldValue,
                )}
              </div>
            </div>
            <div className="col-md-5 col-lg-7">{renderRemark('additionalInfo.otherOccupantsRemark')}</div>
          </div>
        </div>
        <div className="remarksCont bg-white">
          <div className="row">
            <div className="col-md-4 col-lg-3 bold-text">Person(s) with disabilities</div>
            <div className="col-md-3 col-lg-2 xs-paddingBottom10 xs-paddingTop10">
              <div className="row">
                {renderRadioGroup(
                  'additionalInfo.isPersonWithDisabilities',
                  values?.additionalInfo?.isPersonWithDisabilities,
                  setFieldValue,
                )}
              </div>
            </div>
            <div className="col-md-5 col-lg-7">{renderRemark('additionalInfo.personWithDisabilitiesRemark')}</div>
          </div>
        </div>
        <div className="remarksCont bg-white">
          <div className="row">
            <div className="col-md-4 col-lg-3 bold-text">Hoarding issues</div>
            <div className="col-md-3 col-lg-2 xs-paddingBottom10 xs-paddingTop10">
              <div className="row">
                {renderRadioGroup(
                  'additionalInfo.isHoardingIssues',
                  values?.additionalInfo?.isHoardingIssues,
                  setFieldValue,
                )}
              </div>
            </div>
            <div className="col-md-5 col-lg-7">{renderRemark('additionalInfo.hoardingIssuesRemark')}</div>
          </div>
        </div>
        <div className="remarksCont bg-white">
          <div className="row">
            <div className="col-md-4 col-lg-3 bold-text">Housekeeping issues</div>
            <div className="col-md-3 col-lg-2 xs-paddingBottom10 xs-paddingTop10">
              <div className="row">
                {renderRadioGroup(
                  'additionalInfo.isHousekeepingIssues',
                  values?.additionalInfo?.isHousekeepingIssues,
                  setFieldValue,
                )}
              </div>
            </div>
            <div className="col-md-5 col-lg-7">{renderRemark('additionalInfo.housekeepingIssuesRemark')}</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdditionalInfo;
