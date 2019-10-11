import React, { Component } from 'react';
import { downloadFile } from 'services/fileOperations';
import { downloadSuccess } from 'constants/api-fake-data/fake-file-operatation';
import { common } from 'assets';

class BinaryImage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoaded: false,
      binary: '',
    };
  }

  async componentDidMount() {
    const { fileId } = this.props;
    //const { status, data } = await downloadFile({ fileId });
    const status = 200;
    const data = downloadSuccess;
    if (status === 200 && data.status === 'Pass') {
      this.setState({
        isLoaded: true,
        binary: data.fileData,
      });
    }
  }

  render() {
    const { isLoaded, binary } = this.state;
    return (
      <div>
        {isLoaded ? (
          <img
            src={`data:image/png;base64,${binary}`}
            alt=""
            style={{ width: '100%', backgroundPosition: 'center center' }}
          />
        ) : (
          <img src={common.img__upload} alt="" style={{ width: '100%', backgroundPosition: 'center center' }} />
        )}
      </div>
    );
  }
}

export default BinaryImage;
