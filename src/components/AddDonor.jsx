import React from 'react'

const AddDonor = () => {
  return (
   <div>
      <center>
        <h2>Insert Course</h2>
      </center>
      <div className="container">
        <div className="row">
          <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <div className="row g-3">
              <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">
                  Course Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="course_name"
                  value={input.course_name}
                  onChange={inputHandler}
                />
              </div>
              <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">
                  Duration
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="duration"
                  value={input.duration}
                  onChange={inputHandler}
                />
              </div>
              <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">
                  Fees
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="fee"
                  value={input.fee}
                  onChange={inputHandler}
                />
              </div>
              <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">
                  Mode
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="mode"
                  value={input.mode}
                  onChange={inputHandler}
                />
              </div>
              <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-4 col-xxl-4">
                <label htmlFor="" className="form-label">
                  Trainner Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="trainer"
                  value={input.trainer}
                  onChange={inputHandler}
                />
              </div>

              <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                <button className="btn btn-success" onClick={readValue}  >Add Course</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddDonor