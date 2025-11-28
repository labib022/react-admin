const TaskDetails = () => {
  return (
    <div className="row">
      <div className="col-xl-8">
        <div className="card">
          <div className="card-header border-bottom border-dashed">
            <div className="d-flex justify-content-between">
              <div>
                <h4 className="mb-1">Adminto Admin Dashboard Re-design</h4>
                <p className="fw-semibold mb-0"><span className="badge bg-danger">Urgent</span> </p>
              </div>
              <div className="dropdown">
                <a href="#" className="dropdown-toggle drop-arrow-none card-drop"
                  data-bs-toggle="dropdown" aria-expanded="false">
                  <i className="ri-more-2-fill fs-18"></i>
                </a>

                <div className="dropdown-menu dropdown-menu-end">
                  {/* item*/}
                  <a href="#" className="dropdown-item">
                    <i className='ti ti-paperclip me-1'></i>Attachment
                  </a>
                  {/* item*/}
                  <a href="#" className="dropdown-item">
                    <i className='ti ti-pencil me-1'></i>Edit
                  </a>
                  {/* item*/}
                  <a href="#" className="dropdown-item">
                    <i className='ti ti-copy me-1'></i>Mark as Duplicate
                  </a>
                  <div className="dropdown-divider"></div>
                  {/* item*/}
                  <a href="#" className="dropdown-item text-danger">
                    <i className='ti ti-trash me-1'></i>Delete
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="card-body">
            <div className="row">
              <div className="col-lg-4 col-sm-6">
                <div className="d-flex align-items-start">
                  <div className="me-2 align-self-center">
                    <i className="ri-hashtag h2 m-0 text-muted"></i>
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="mb-1 text-muted fs-12">Task ID</p>
                    <h5 className="m-0 text-truncate">
                      #MN2048
                    </h5>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-sm-6">
                <div className="d-flex align-items-start">
                  <div className="me-2 align-self-center">
                    <img src="/images/users/avatar-2.jpg" alt=""
                      className="avatar-sm rounded-circle" />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="mb-1 text-muted fs-12">Assign to</p>
                    <h5 className="m-0 text-truncate">
                      Darnell McCormick
                    </h5>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 col-sm-6">
                <div className="d-flex align-items-start">
                  <div className="me-2 align-self-center">
                    <i className="ri-calendar-event-line h2 m-0 text-muted"></i>
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <p className="mb-1 text-muted fs-12">Due Date</p>
                    <h5 className="m-0 text-truncate">
                      Today 10 AM
                    </h5>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <div>
                <h5>Overview:</h5>
                <p className="text-muted">We've completely redesigned and enhanced our admin dashboard to provide a more intuitive, efficient, and user-friendly experience. With a modern interface, improved navigation, and responsive design, the new dashboard offers a seamless experience across all devices, ensuring smoother workflows and enhanced functionality for all users</p>
                <div className="mt-3">
                  <h5>Tags :</h5>
                  <div>
                    <a href="#" className="badge badge-soft-primary p-1">Photoshop</a>
                    <a href="#" className="badge badge-soft-primary p-1">Html</a>
                    <a href="#" className="badge badge-soft-primary p-1">Css</a>
                    <a href="#" className="badge badge-soft-primary p-1">Bootstrap</a>
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <h5>Checklists/Sub-tasks</h5>
                <div className="form-check mt-2">
                  <input className="form-check-input" type="checkbox" id="checklistcheck01" />
                  <label className="form-check-label strikethrough" htmlFor="checklistcheck01">
                    Find out the old contract documents
                  </label>
                </div>

                <div className="form-check mt-1">
                  <input className="form-check-input" type="checkbox" id="checklistcheck02" />
                  <label className="form-check-label strikethrough" htmlFor="checklistcheck02">
                    Organize meeting sales associates to understand need in detail
                  </label>
                </div>

                <div className="form-check mt-1">
                  <input className="form-check-input" type="checkbox" id="checklistcheck03" />
                  <label className="form-check-label strikethrough" htmlFor="checklistcheck03">
                    Make sure to cover every small details
                  </label>
                </div>

                {/* end sub tasks/checklists */}
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header d-flex justify-content-between align-items-center border-bottom border-dashed">
            <h5 className="header-title">Attachments</h5>
            <div className="dropdown float-end">
              <a href="#" className="dropdown-toggle drop-arrow-none card-drop"
                data-bs-toggle="dropdown" aria-expanded="false">
                <i className="ri-more-2-fill fs-18"></i>
              </a>
              <div className="dropdown-menu dropdown-menu-end">
                {/* item*/}
                <a href="#" className="dropdown-item">
                  <i className='ti ti-paperclip me-1'></i>Attachment
                </a>
                {/* item*/}
                <a href="#" className="dropdown-item">
                  <i className='ti ti-pencil me-1'></i>Edit
                </a>
                {/* item*/}
                <a href="#" className="dropdown-item">
                  <i className='ti ti-copy me-1'></i>Mark as Duplicate
                </a>
                <div className="dropdown-divider"></div>
                {/* item*/}
                <a href="#" className="dropdown-item text-danger">
                  <i className='ti ti-trash me-1'></i>Delete
                </a>
              </div> {/* end dropdown menu*/}
            </div> {/* end dropdown*/}
          </div>
          <div className="card-body">
            <div className="row">
              <div className="col-md-6">
                <div>
                  <form action="/" method="post" className="dropzone" id="myAwesomeDropzone"
                    data-plugin="dropzone" data-previews-container="#file-previews"
                    data-upload-preview-template="#uploadPreviewTemplate">
                    <div className="fallback">
                      <input name="file" type="file" />
                    </div>

                    <div className="dz-message needsclick">
                      <i className="h2 text-muted ri-upload-2-line d-inline-block"></i>
                      <h4>Drop files here or click to upload.</h4>
                    </div>
                  </form>
                </div>
              </div>

              <div className="col-sm-6">
                <div className="mt-4 mt-md-0">
                  <div className="card border mb-2">
                    <div className="p-2">
                      <div className="row align-items-center">
                        <div className="col-auto">
                          <div className="avatar-sm">
                            <span
                              className="avatar-title badge-soft-primary text-primary rounded">
                              ZIP
                            </span>
                          </div>
                        </div>
                        <div className="col ps-0">
                          <a href="#"
                            className="text-muted fw-semibold">Minton-sketch-design.zip</a>
                          <p className="mb-0 fs-12">2.3 MB</p>
                        </div>
                        <div className="col-auto">
                          {/* Button */}
                          <a href="#"
                            className="btn btn-link fs-16 text-muted">
                            <i className="ri-download-2-line"></i>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="card border mb-0">
                    <div className="p-2">
                      <div className="row align-items-center">
                        <div className="col-auto">
                          <div className="avatar-sm">
                            <span
                              className="avatar-title bg-secondary rounded text-light">
                              .MP4
                            </span>
                          </div>
                        </div>
                        <div className="col ps-0">
                          <a href="#"
                            className="text-muted fw-semibold">Admin-bug-report.mp4</a>
                          <p className="mb-0 fs-12">7.05 MB</p>
                        </div>
                        <div className="col-auto">
                          {/* Button */}
                          <a href="#"
                            className="btn btn-link fs-16 text-muted">
                            <i className="ri-download-2-line"></i>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Preview */}
                  <div className="dropzone-previews mt-2" id="file-previews"></div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="col-xl-4">
        <div className="card">
          <div className="card-header d-flex justify-content-between align-items-center border-bottom border-dashed">
            <h4 className="header-title">Comments (51)</h4>
            <div>
              <select className="form-select form-select-sm">
                <option selected="">Recent</option>
                <option value="1">Most Helpful</option>
                <option value="2">High to Low</option>
                <option value="3">Low to High</option>
              </select>
            </div>
          </div>
          <div className="card-body">
            <div className="d-flex">
              <img className="me-2 rounded-circle" src="/images/users/avatar-3.jpg"
                alt="Generic placeholder image" height="32" />
              <div className="flex-1">
                <h5 className="mt-0">Barry Gould
                  <small className="text-muted fw-normal float-end">5 hours ago</small>
                </h5>
                Nice work, makes me think of The Money Pit.

                <br />
                <a href="#" className="text-muted fs-13 d-inline-block mt-2">
                  <i className="ti ti-corner-up-left"></i> Reply
                </a>

                <div className="d-flex align-items-start mt-3">
                  <a className="pe-2" href="#">
                    <img src="/images/users/avatar-4.jpg" className="rounded-circle"
                      alt="Generic placeholder image" height="32" />
                  </a>
                  <div className="flex-1">
                    <h5 className="mt-0">Louis Hill
                      <small className="text-muted fw-normal float-end">3 hours ago</small>
                    </h5>
                    i'm in the middle of a timelapse animation myself! (Very different
                    though.) Awesome stuff.

                    <br />
                    <a href="#"
                      className="text-muted fs-13 d-inline-block mt-2">
                      <i className="ti ti-corner-up-left"></i> Reply
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="d-flex align-items-start mt-3">
              <img className="me-2 rounded-circle" src="/images/users/avatar-5.jpg"
                alt="Generic placeholder image" height="32" />
              <div className="flex-1">
                <h5 className="mt-0">Aaron Wilson
                  <small className="text-muted fw-normal float-end">1 day ago</small>
                </h5>
                It would be very nice to have.

                <br />
                <a href="#" className="text-muted fs-13 d-inline-block mt-2">
                  <i className="ti ti-corner-up-left"></i> Reply
                </a>
              </div>
            </div>

            <div className="text-center mt-2">
              <a href="#" className="text-danger">
                <i className="ti ti-loader ti-spin me-1"></i> Load more
              </a>
            </div>

            <div className="border rounded mt-4">
              <form action="#" className="comment-area-box">
                <textarea rows={3} className="form-control border-0 resize-none"
                  placeholder="Your comment..."></textarea>
                <div className="p-2 bg-light d-flex justify-content-between align-items-center">
                  <div>
                    <a href="#" className="btn btn-sm px-1 btn-light">
                      <i className="ti ti-upload"></i>
                    </a>
                    <a href="#" className="btn btn-sm px-1 btn-light">
                      <i className="ti ti-at"></i>
                    </a>
                  </div>
                  <button type="submit" className="btn btn-sm btn-success">
                    <i className="ti ti-send me-1"></i>Submit
                  </button>
                </div>
              </form>
            </div> {/* end .border*/}

          </div> {/* end card-body*/}
        </div>
        {/* end card*/}
      </div>
    </div>
  );
};

export default TaskDetails;
