import React from 'react';

const FormEditors: React.FC = () => {
  return (
    <>
      <div className="card">
        <div className="card-header border-bottom border-dashed d-flex align-items-center">
          <h4 className="header-title">Quill Editor</h4>
        </div>

        <div className="card-body">
          <p className="text-muted">Snow is a clean, flat toolbar theme.</p>

          <div id="snow-editor" style={{ height: '300px' }}>
            <h3><span className="ql-size-large">Hello World!</span></h3>
            <p><br /></p>
            <h3>This is an simple editable area.</h3>
            <p><br /></p>
            <ul>
              <li>
                Select a text to reveal the toolbar.
              </li>
              <li>
                Edit rich document on-the-fly, so elastic!
              </li>
            </ul>
            <p><br /></p>
            <p>
              End of simple area
            </p>
          </div>{/* end Snow-editor*/}
        </div>
      </div> {/* end card*/}

      <div className="card">
        <div className="card-header border-bottom border-dashed d-flex align-items-center">
          <h4 className="header-title">Bubble Editor</h4>
        </div>

        <div className="card-body">
          <p className="text-muted">Bubble is a simple tooltip based theme.</p>

          <div id="bubble-editor" style={{ height: '300px' }}>
            <h3><span className="ql-size-large">Hello World!</span></h3>
            <p><br /></p>
            <h3>This is an simple editable area.</h3>
            <p><br /></p>
            <ul>
              <li>
                Select a text to reveal the toolbar.
              </li>
              <li>
                Edit rich document on-the-fly, so elastic!
              </li>
            </ul>
            <p><br /></p>
            <p>
              End of simple area
            </p>
          </div> {/* end Snow-editor*/}
        </div>
      </div> {/* end card*/}
    </>
  );
};

export default FormEditors;
