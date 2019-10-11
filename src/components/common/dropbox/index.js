import React, { PureComponent } from 'react';
import { ReactComponent as AddImageIcon } from 'assets/svg/AddImage.svg';
import { ReactComponent as PlusIcon } from 'assets/svg/plus_circle.svg';
import './style.scss';

class DropBox extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      dragging: false,
    };
    this.dropRef = React.createRef();
  }

  componentDidMount() {
    const div = this.dropRef.current;
    div.addEventListener('dragenter', this.handleDragIn);
    div.addEventListener('dragleave', this.handleDragOut);
    div.addEventListener('dragover', this.handleDrag);
    div.addEventListener('drop', this.handleDrop);
  }

  componentWillUnmount() {
    const div = this.dropRef.current;
    div.removeEventListener('dragenter', this.handleDragIn);
    div.removeEventListener('dragleave', this.handleDragOut);
    div.removeEventListener('dragover', this.handleDrag);
    div.removeEventListener('drop', this.handleDrop);
  }

  handleDrag = e => {
    e.preventDefault();
    e.stopPropagation();
  };

  handleDragIn = e => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      this.setState({ dragging: true });
    }
  };

  handleDragOut = e => {
    e.preventDefault();
    e.stopPropagation();
    this.setState({ dragging: false });
  };

  handleDrop = e => {
    e.preventDefault();
    e.stopPropagation();
    const { onUpload } = this.props;
    this.setState({ dragging: false });
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onUpload(e.dataTransfer.files);
      e.dataTransfer.clearData();
    }
  };

  handleChangeFiles = e => {
    e.preventDefault();
    const { onUpload } = this.props;

    onUpload(e.target.files);
  };

  render() {
    const { dragging } = this.state;
    const { accept, disabled } = this.props;
    return (
      <div className="upload-drop-zone" id="drop-zone" ref={this.dropRef}>
        <AddImageIcon className="mb-4 d-desktop-only" alt="" />
        {disabled ? (
          <div className="d-flex justify-content-center">
            <span className="d-desktop-only">File upload is disabled due to error.</span>
          </div>
        ) : (
          <div className="d-flex justify-content-center">
            <span className="d-desktop-only">Drag & Drop or</span>
            <PlusIcon className="plus-icon d-ipad-only d-mobile-only" />
            <div className="form-group">
              <input
                className="m-0"
                type="file"
                name=""
                disabled={disabled || false}
                id="js-upload-files"
                accept={accept || 'image/*'}
                onChange={this.handleChangeFiles}
              />
              <label htmlFor="js-upload-files" className="font-bold browse d-desktop-only">
                Browse
              </label>
              <span className="font-bold browse d-ipad-only d-mobile-only">
                Upload document
                <span className="text-black">({accept})</span>
              </span>
            </div>
            <span className="d-desktop-only">files to upload</span>
          </div>
        )}
      </div>
    );
  }
}

export default DropBox;
