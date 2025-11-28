import { useEffect } from 'react';

const FileUploads = () => {
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/vendor/dropzone/dropzone.css';
    link.type = 'text/css';
    document.head.appendChild(link);

    const script1 = document.createElement('script');
    script1.src = '/vendor/dropzone/dropzone-min.js';
    script1.async = true;
    document.body.appendChild(script1);

    const script2 = document.createElement('script');
    script2.src = '/js/components/form-fileupload.js';
    script2.async = true;
    document.body.appendChild(script2);

    return () => {
      document.head.removeChild(link);
      document.body.removeChild(script1);
      document.body.removeChild(script2);
    };
  }, []);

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

          <div className="dropzone-previews mt-3" id="file-previews"></div>
        </div>
      </div>

      <div className="d-none" id="uploadPreviewTemplate">
        <div className="card mt-1 mb-0 shadow-none border">
          <div className="p-2">
            <div className="row align-items-center">
              <div className="col-auto">
                <img data-dz-thumbnail src="#" className="avatar-sm rounded bg-light" alt="" />
              </div>
              <div className="col ps-0">
                <a href="#" className="text-muted fw-medium" data-dz-name></a>
                <p className="mb-0" data-dz-size></p>
              </div>
              <div className="col-auto">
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

export default FileUploads;
