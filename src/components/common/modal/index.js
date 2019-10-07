import React, { Component } from 'react';
import { Modal } from 'reactstrap';
import { ReactComponent as CloseIcon } from 'assets/svg/close.svg';

import './style.scss';

class CustomModal extends Component {
  constructor(props) {
    super(props);
    this.state = {};
  }

  renderActionModal = () => {
    const {
      headerTitle,
      content,
      confirmTitle,
      onConfirm,
      cancelTitle,
      onCancel,
    } = this.props;
    return (
      <div className="action-modal shadow-sm">
        <div className="modal-header">
          <button type="button" className="close" aria-label="Close">
            <CloseIcon
              style={{ height: '40px', width: '40px', display: 'block' }}
              onClick={onCancel}
            />
          </button>
        </div>
        <div className="modal-body">
          <div className="is-reject-form">
            <p className="mb-4 bold-text">{headerTitle}</p>
            {content && content}
          </div>
        </div>
        <div className="modal-footer justify-content-end">
          <button type="button" className="btn btn-light" onClick={onCancel}>
            {cancelTitle}
          </button>
          <button type="submit" className="btn btn-pri" onClick={onConfirm}>
            {confirmTitle}
          </button>
        </div>
      </div>
    );
  };

  renderSystemModal = () => {
    const {
      headerTitle,
      content,
      confirmTitle,
      onConfirm,
      cancelTitle,
      onCancel,
    } = this.props;
    return (
      <div className="system-modal shadow-sm">
        <div className="modal-header">
          <button type="button" className="close" aria-label="Close">
            <CloseIcon
              style={{ height: '40px', width: '40px', display: 'block' }}
              onClick={onCancel}
            />
          </button>
        </div>
        <div className="modal-body">
          <p className="modal-title bold-text text-center">{headerTitle}</p>
          <p className="text-center">{content}</p>
        </div>
        <div className="modal-footer justify-content-center mb-4">
          <button type="button" className="btn btn-sec" onClick={onCancel}>
            {cancelTitle}
          </button>
          <button type="button" className="btn btn-sec" onClick={onConfirm}>
            {confirmTitle}
          </button>
        </div>
      </div>
    );
  };

  render() {
    const { className, type, isOpen, onCancel } = this.props;
    return (
      <Modal isOpen={isOpen} toggle={onCancel} className={className}>
        {type === 'action-modal'
          ? this.renderActionModal()
          : this.renderSystemModal()}
      </Modal>
    );
  }
}

export default CustomModal;
