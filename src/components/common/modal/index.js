import React, { Component } from 'react';
import { Modal } from 'reactstrap';

import './style.scss';

class CustomModal extends Component {
  constructor(props) {
    super(props);
    this.state = {};
  }

  render() {
    const {
      className,
      isOpen,
      headerTitle,
      content,
      confirmTitle,
      onConfirm,
      cancelTitle,
      onCancel,
    } = this.props;
    return (
      <Modal isOpen={isOpen} toggle={onCancel} className={className}>
        <div
          className="modal action-modal"
          id="actionModal"
          tabIndex="-1"
          role="dialog"
          aria-labelledby="exampleModalLabel"
          aria-hidden="true"
          style={{ display: 'block' }}
        >
          <div className="modal-dialog modal-dialog-centered" role="document">
            <div className="modal-content shadow-lg">
              <div className="modal-body">
                <p className="mb-4 bold-text">{headerTitle}</p>
                {content && content}
                <div className="modal-footer justify-content-end">
                  <button
                    type="button"
                    className="btn btn-light"
                    onClick={onCancel}
                  >
                    {cancelTitle}
                  </button>
                  <button
                    type="submit"
                    className="btn btn-pri"
                    onClick={onConfirm}
                  >
                    {confirmTitle}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    );
  }
}

export default CustomModal;
