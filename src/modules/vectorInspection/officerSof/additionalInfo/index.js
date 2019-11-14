/* eslint-disable react/jsx-boolean-value */
import React, { useState } from 'react';
import { FormGroup, Label } from 'reactstrap';
import { Field, ErrorMessage } from 'formik';

import ValidationField from 'components/common/validationField';

const AdditionalInfo = props => {
  const { fontSize, setFieldValue, isEditing, values } = props;
  // const isEditing = values?.additionalInfo?.isEditable || false;

  const defaultEditingRemarks = [];

  if (values?.additionalInfo?.isEditable) {
    if (values?.additionalInfo?.elderResidentsRemark) {
      defaultEditingRemarks.push('additionalInfo.elderResidentsRemark');
    }
    if (values?.additionalInfo?.maidDomesticHelperRemark) {
      defaultEditingRemarks.push('additionalInfo.maidDomesticHelperRemark');
    }
    if (values?.additionalInfo?.otherOccupantsRemark) {
      defaultEditingRemarks.push('additionalInfo.otherOccupantsRemark');
    }
    if (values?.additionalInfo?.personWithDisabilitiesRemark) {
      defaultEditingRemarks.push('additionalInfo.personWithDisabilitiesRemark');
    }
    if (values?.additionalInfo?.hoardingIssuesRemark) {
      defaultEditingRemarks.push('additionalInfo.hoardingIssuesRemark');
    }
    if (values?.additionalInfo?.housekeepingIssuesRemark) {
      defaultEditingRemarks.push('additionalInfo.housekeepingIssuesRemark');
    }
  }

  const [editingRemarks, setEditingRemarks] = useState(defaultEditingRemarks);

  const renderRemark = (name, value) => {
    if (isEditing) {
      if (editingRemarks.includes(name)) {
        return (
          <>
            <div className="bold-text">Remarks</div>
            <div>
              <ValidationField name={name} placeholder="Remarks" inputComponent="textarea" />
            </div>
          </>
        );
      }
      return (
        <>
          <div className="add-line-item">
            <button
              type="button"
              className="add-line--a btn"
              onClick={() => setEditingRemarks([...editingRemarks, name])}
            >
              <span className="add-line-plus">+</span>
              <span className="add-line-text">Add Remarks</span>
            </button>
          </div>
          <ErrorMessage className="col-form-error-label" name={name} component="div" />
        </>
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
          <div className="custom-radio">
            <input
              className="form-input"
              id={`${name}_yes`}
              type="radio"
              name={name}
              value={true}
              checked={value === true}
              onChange={() => {
                if (setFieldValue) setFieldValue(name, true);
              }}
              disabled={!isEditing}
            />
            <label className="form-label" htmlFor={`${name}_yes`}>
              Yes
            </label>
          </div>
        </div>
        <div className="col-md-5 col-lg-5 col-3">
          <div className="custom-radio">
            <input
              className="form-input"
              id={`${name}_no`}
              type="radio"
              name={name}
              value={false}
              checked={value === false}
              onChange={() => {
                if (setFieldValue) setFieldValue(name, false);
              }}
              disabled={!isEditing}
            />
            <label className="form-label" htmlFor={`${name}_no`}>
              No
            </label>
          </div>
        </div>
      </>
    );
  };

  const AdditionalInfos = [
    {
      label: 'Elder residents',
      name: 'additionalInfo.isElderResidents',
      remarkName: 'additionalInfo.elderResidentsRemark',
      value: values?.additionalInfo?.isElderResidents,
      remarkValue: values?.additionalInfo?.elderResidentsRemark,
    },
    {
      label: 'Maid/ domestic helper',
      name: 'additionalInfo.isMaidDomesticHelper',
      remarkName: 'additionalInfo.maidDomesticHelperRemark',
      value: values?.additionalInfo?.isMaidDomesticHelper,
      remarkValue: values?.additionalInfo?.maidDomesticHelperRemark,
    },
    {
      label: 'Other occupants',
      name: 'additionalInfo.isOtherOccupants',
      remarkName: 'additionalInfo.otherOccupantsRemark',
      value: values?.additionalInfo?.isOtherOccupants,
      remarkValue: values?.additionalInfo?.otherOccupantsRemark,
    },
    {
      label: 'Person(s) with disabilities',
      name: 'additionalInfo.isPersonWithDisabilities',
      remarkName: 'additionalInfo.personWithDisabilitiesRemark',
      value: values?.additionalInfo?.isPersonWithDisabilities,
      remarkValue: values?.additionalInfo?.personWithDisabilitiesRemark,
    },
    {
      label: 'Hoarding issues',
      name: 'additionalInfo.isHoardingIssues',
      remarkName: 'additionalInfo.hoardingIssuesRemark',
      value: values?.additionalInfo?.isHoardingIssues,
      remarkValue: values?.additionalInfo?.hoardingIssuesRemark,
    },
    {
      label: 'Housekeeping issues',
      name: 'additionalInfo.isHousekeepingIssues',
      remarkName: 'additionalInfo.housekeepingIssuesRemark',
      value: values?.additionalInfo?.isHousekeepingIssues,
      remarkValue: values?.additionalInfo?.housekeepingIssuesRemark,
    },
  ];
  return (
    <>
      <div className="marginTop20 marginBottom60" style={{ fontSize: `${fontSize}px` }}>
        {AdditionalInfos.map((info, index) => (
          <div className="remarksCont bg-white" key={`additional_info_${index + 1}`}>
            <div className="row">
              <div className="col-md-4 col-lg-3 bold-text">
                {info.label}
                <ErrorMessage className="col-form-error-label" name={info.name} component="div" />
              </div>
              <div className="col-md-3 col-lg-2 xs-paddingBottom10 xs-paddingTop10">
                <div className="row">{renderRadioGroup(info.name, info.value)}</div>
              </div>
              <div className="col-md-5 col-lg-7">{renderRemark(info.remarkName, info.remarkValue)}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default AdditionalInfo;
