import React from 'react';

const FormFileUploads: React.FC = () => {
  return (
    <>
      <div className="card">
        <div className="card-header border-bottom border-dashed d-flex align-items-center">
          <h4 className="header-title">Dropzone File Upload</h4>
        </div>

        <div className="card-body">
          <p className="text-muted">
            DropzoneJS is an open source library that provides drag'n'drop file uploads with image
            previews.
          </p>
          <form action="/" method="post" className="dropzone" id="myAwesomeDropzone" data-plugin="dropzone"
            data-previews-container="#file-previews"
            data-upload-preview-template="#uploadPreviewTemplate">
            <div className="fallback">
              <input name="file" type="file" multiple />
            </div>

            <div className="dz-message needsclick">
              <i className="ti ti-cloud-upload h1 text-muted"></i>
              <h3>Drop files here or click to upload.</h3>
              <span className="text-muted fs-13">(This is just a demo dropzone. Selected files are
                <strong>not</strong> actually uploaded.)</span>
            </div>
          </form>

          {/* Preview */}
          <div className="dropzone-previews mt-3" id="file-previews"></div>
        </div>
        {/* end card-body */}
      </div>
      {/* end card*/}

      {/* file preview template */}
      <div className="d-none" id="uploadPreviewTemplate">
        <div className="card mt-1 mb-0 shadow-none border">
          <div className="p-2">
            <div className="row align-items-center">
              <div className="col-auto">
                <img data-dz-thumbnail src="#" className="avatar-sm rounded bg-light" alt="" />
              </div>
              <div className="col ps-0">
                <a href="javascript:void(0);" className="text-muted fw-medium" data-dz-name></a>
                <p className="mb-0" data-dz-size></p>
              </div>
              <div className="col-auto">
                {/* Button */}
                <a href="" className="btn btn-link btn-lg text-muted" data-dz-remove>
                  <i className="ti ti-x"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FormFileUploads;
