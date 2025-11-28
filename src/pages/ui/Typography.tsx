import React from 'react';

const Typography: React.FC = () => {
  return (
    <>
      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Headings</h4>
              <p className="text-muted mb-0">
                All HTML headings, <code>&lt;h1&gt;</code> through <code>&lt;h6&gt;</code>, are available.
              </p>
            </div>
            <div className="card-body">
              <h1>h1. Bootstrap heading</h1>
              <h2>h2. Bootstrap heading</h2>
              <h3>h3. Bootstrap heading</h3>
              <h4>h4. Bootstrap heading</h4>
              <h5>h5. Bootstrap heading</h5>
              <h6>h6. Bootstrap heading</h6>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Heading Classes</h4>
              <p className="text-muted mb-0">
                <code>.h1</code> through <code>.h6</code> classes are also available.
              </p>
            </div>
            <div className="card-body">
              <p className="h1">h1. Bootstrap heading</p>
              <p className="h2">h2. Bootstrap heading</p>
              <p className="h3">h3. Bootstrap heading</p>
              <p className="h4">h4. Bootstrap heading</p>
              <p className="h5">h5. Bootstrap heading</p>
              <p className="h6">h6. Bootstrap heading</p>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Display Headings</h4>
              <p className="text-muted mb-0">
                Traditional heading elements are designed to work best in your page content.
              </p>
            </div>
            <div className="card-body">
              <h1 className="display-1">Display 1</h1>
              <h1 className="display-2">Display 2</h1>
              <h1 className="display-3">Display 3</h1>
              <h1 className="display-4">Display 4</h1>
              <h1 className="display-5">Display 5</h1>
              <h1 className="display-6">Display 6</h1>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Customizing Headings</h4>
              <p className="text-muted mb-0">
                Use the included utility classes to recreate the small secondary heading text.
              </p>
            </div>
            <div className="card-body">
              <h3>
                Fancy display heading
                <small className="text-muted">With faded secondary text</small>
              </h3>
              <h3>
                Main Heading
                <small className="text-body-secondary"> - Sub heading</small>
              </h3>
              <h4 className="text-primary">
                Primary Heading
                <small className="text-muted d-block">Small description below</small>
              </h4>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Lead Text</h4>
              <p className="text-muted mb-0">
                Make a paragraph stand out by adding <code>.lead</code>.
              </p>
            </div>
            <div className="card-body">
              <p className="lead">
                This is a lead paragraph. It stands out from regular paragraphs.
              </p>
              <p>
                This is a regular paragraph for comparison. It uses the default font size and weight.
              </p>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Inline Text Elements</h4>
              <p className="text-muted mb-0">
                Styling for common inline HTML5 elements.
              </p>
            </div>
            <div className="card-body">
              <p>You can use the mark tag to <mark>highlight</mark> text.</p>
              <p><del>This line of text is meant to be treated as deleted text.</del></p>
              <p><s>This line of text is meant to be treated as no longer accurate.</s></p>
              <p><ins>This line of text is meant to be treated as an addition to the document.</ins></p>
              <p><u>This line of text will render as underlined.</u></p>
              <p><small>This line of text is meant to be treated as fine print.</small></p>
              <p><strong>This line rendered as bold text.</strong></p>
              <p><em>This line rendered as italicized text.</em></p>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Text Utilities</h4>
              <p className="text-muted mb-0">
                Change text alignment, transform, style, weight, and color.
              </p>
            </div>
            <div className="card-body">
              <p className="text-start">Start aligned text on all viewport sizes.</p>
              <p className="text-center">Center aligned text on all viewport sizes.</p>
              <p className="text-end">End aligned text on all viewport sizes.</p>
              <hr />
              <p className="text-lowercase">Lowercased text.</p>
              <p className="text-uppercase">Uppercased text.</p>
              <p className="text-capitalize">capitalized text.</p>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Font Weight and Italics</h4>
              <p className="text-muted mb-0">
                Quickly change the font-weight or font-style of text.
              </p>
            </div>
            <div className="card-body">
              <p className="fw-bold">Bold text.</p>
              <p className="fw-bolder">Bolder weight text (relative to the parent element).</p>
              <p className="fw-semibold">Semibold weight text.</p>
              <p className="fw-medium">Medium weight text.</p>
              <p className="fw-normal">Normal weight text.</p>
              <p className="fw-light">Light weight text.</p>
              <p className="fw-lighter">Lighter weight text (relative to the parent element).</p>
              <p className="fst-italic">Italic text.</p>
              <p className="fst-normal">Text with normal font style.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Text Colors</h4>
              <p className="text-muted mb-0">
                Colorize text with color utilities.
              </p>
            </div>
            <div className="card-body">
              <p className="text-primary">.text-primary</p>
              <p className="text-secondary">.text-secondary</p>
              <p className="text-success">.text-success</p>
              <p className="text-danger">.text-danger</p>
              <p className="text-warning bg-dark">.text-warning</p>
              <p className="text-info bg-dark">.text-info</p>
              <p className="text-light bg-dark">.text-light</p>
              <p className="text-dark">.text-dark</p>
              <p className="text-body">.text-body</p>
              <p className="text-muted">.text-muted</p>
              <p className="text-black-50">.text-black-50</p>
              <p className="text-white-50 bg-dark">.text-white-50</p>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Blockquotes</h4>
              <p className="text-muted mb-0">
                For quoting blocks of content from another source.
              </p>
            </div>
            <div className="card-body">
              <blockquote className="blockquote">
                <p>A well-known quote, contained in a blockquote element.</p>
              </blockquote>

              <figure className="mt-4">
                <blockquote className="blockquote">
                  <p>A well-known quote, contained in a blockquote element.</p>
                </blockquote>
                <figcaption className="blockquote-footer">
                  Someone famous in <cite title="Source Title">Source Title</cite>
                </figcaption>
              </figure>

              <figure className="text-end mt-4">
                <blockquote className="blockquote">
                  <p>A well-known quote, contained in a blockquote element.</p>
                </blockquote>
                <figcaption className="blockquote-footer">
                  Someone famous in <cite title="Source Title">Source Title</cite>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Lists - Unstyled</h4>
              <p className="text-muted mb-0">
                Remove the default list-style and left margin on list items.
              </p>
            </div>
            <div className="card-body">
              <ul className="list-unstyled">
                <li>This is a list.</li>
                <li>It appears completely unstyled.</li>
                <li>Structurally, it's still a list.</li>
                <li>However, this style only applies to immediate child elements.</li>
                <li>Nested lists:
                  <ul>
                    <li>are unaffected by this style</li>
                    <li>will still show a bullet</li>
                    <li>and have appropriate left margin</li>
                  </ul>
                </li>
                <li>This may still come in handy in some situations.</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Lists - Inline</h4>
              <p className="text-muted mb-0">
                Remove a list's bullets and apply some light margin with <code>.list-inline</code>.
              </p>
            </div>
            <div className="card-body">
              <ul className="list-inline">
                <li className="list-inline-item">This is a list item.</li>
                <li className="list-inline-item">And another one.</li>
                <li className="list-inline-item">But they're displayed inline.</li>
              </ul>

              <h6 className="mt-4">Description List</h6>
              <dl className="row">
                <dt className="col-sm-3">Description lists</dt>
                <dd className="col-sm-9">A description list is perfect for defining terms.</dd>

                <dt className="col-sm-3">Term</dt>
                <dd className="col-sm-9">
                  <p>Definition for the term.</p>
                  <p>And some more placeholder definition text.</p>
                </dd>

                <dt className="col-sm-3">Another term</dt>
                <dd className="col-sm-9">This definition is short, so no extra paragraphs.</dd>

                <dt className="col-sm-3 text-truncate">Truncated term is truncated</dt>
                <dd className="col-sm-9">This can be useful when space is tight.</dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Font Sizes</h4>
              <p className="text-muted mb-0">
                Quickly change the font-size of text using <code>.fs-*</code> utilities.
              </p>
            </div>
            <div className="card-body">
              <p className="fs-1">.fs-1 text</p>
              <p className="fs-2">.fs-2 text</p>
              <p className="fs-3">.fs-3 text</p>
              <p className="fs-4">.fs-4 text</p>
              <p className="fs-5">.fs-5 text</p>
              <p className="fs-6">.fs-6 text</p>
            </div>
          </div>
        </div>

        <div className="col-xl-6">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Line Height</h4>
              <p className="text-muted mb-0">
                Change the line height with <code>.lh-*</code> utilities.
              </p>
            </div>
            <div className="card-body">
              <p className="lh-1 mb-3">This is a long paragraph written to show how the line-height of an element is affected. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              <p className="lh-sm mb-3">This is a long paragraph written to show how the line-height of an element is affected. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              <p className="lh-base mb-3">This is a long paragraph written to show how the line-height of an element is affected. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              <p className="lh-lg mb-0">This is a long paragraph written to show how the line-height of an element is affected. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h4 className="header-title">Text Decoration & Wrapping</h4>
              <p className="text-muted mb-0">
                Decorate text with decoration utilities and control text wrapping.
              </p>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-6">
                  <h6>Text Decoration</h6>
                  <p className="text-decoration-underline">This text has an underline.</p>
                  <p className="text-decoration-line-through">This text has a line through it.</p>
                  <a href="#" className="text-decoration-none">This link has no decoration.</a>
                </div>
                <div className="col-md-6">
                  <h6>Text Wrapping & Overflow</h6>
                  <div className="badge bg-primary text-wrap" style={{ width: '6rem' }}>
                    This text should wrap.
                  </div>
                  <div className="text-nowrap bg-light border mt-3" style={{ width: '8rem' }}>
                    This text should overflow the parent.
                  </div>
                  <div className="row mt-3">
                    <div className="col-2 text-truncate">
                      This text is truncated because it's too long.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Typography;
