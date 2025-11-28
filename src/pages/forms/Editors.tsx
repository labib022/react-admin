import { useEffect } from 'react';

const Editors = () => {
  useEffect(() => {
    const link1 = document.createElement('link');
    link1.href = '/vendor/quill/quill.core.css';
    link1.rel = 'stylesheet';
    link1.type = 'text/css';
    document.head.appendChild(link1);

    const link2 = document.createElement('link');
    link2.href = '/vendor/quill/quill.snow.css';
    link2.rel = 'stylesheet';
    link2.type = 'text/css';
    document.head.appendChild(link2);

    const link3 = document.createElement('link');
    link3.href = '/vendor/quill/quill.bubble.css';
    link3.rel = 'stylesheet';
    link3.type = 'text/css';
    document.head.appendChild(link3);

    const script1 = document.createElement('script');
    script1.src = '/vendor/quill/quill.js';
    script1.async = true;
    document.body.appendChild(script1);

    const script2 = document.createElement('script');
    script2.src = '/js/components/form-quilljs.js';
    script2.async = true;
    document.body.appendChild(script2);

    return () => {
      document.head.removeChild(link1);
      document.head.removeChild(link2);
      document.head.removeChild(link3);
      document.body.removeChild(script1);
      document.body.removeChild(script2);
    };
  }, []);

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
          </div>
        </div>
      </div>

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
          </div>
        </div>
      </div>
    </>
  );
};

export default Editors;
