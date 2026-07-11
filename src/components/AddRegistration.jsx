import React from 'react'
import NavBar from './NavBar'

const AddRegistration = () => {
  return (
    <div>
       <NavBar/> 

<div className="container mt-4">
  <div className="row">
    <div className="col-12">

      <div className="row g-3">

        <div className="col-12 col-sm-6 col-md-4">
          <label className="form-label">Registration Number</label>
          <input type="text" className="form-control" />
        </div>

        <div className="col-12 col-sm-6 col-md-4">
          <label className="form-label">Full Name</label>
          <input type="text" className="form-control" />
        </div>

        <div className="col-12 col-sm-6 col-md-4">
          <label className="form-label">Aadhar Number</label>
          <input type="text" className="form-control" />
        </div>

        <div className="col-12 col-sm-6 col-md-4">
          <label className="form-label">Email Address</label>
          <input type="email" className="form-control" />
        </div>

        <div className="col-12 col-sm-6 col-md-4">
          <label className="form-label">Phone Number</label>
          <input type="tel" className="form-control" />
        </div>

        <div className="col-12 col-sm-6 col-md-4">
          <label className="form-label">Branch / Department</label>
          <select className="form-select">
            <option>Select Department</option>
            <option>Computer Science</option>
            <option>Information Technology</option>
            <option>Electronics</option>
            <option>Electrical</option>
            <option>Mechanical</option>
            <option>Civil</option>
            <option>MCA</option>
            <option>MBA</option>
          </select>
        </div>

        <div className="col-12 col-sm-6 col-md-4">
          <label className="form-label">SSLC Mark (%)</label>
          <input type="number" className="form-control" />
        </div>

        <div className="col-12 col-sm-6 col-md-4">
          <label className="form-label">Plus Two Mark (%)</label>
          <input type="number" className="form-control" />
        </div>

        <div className="col-12 col-sm-6 col-md-4">
          <label className="form-label">UG Degree Name</label>
          <input
            type="text"
            className="form-control"
            placeholder="e.g. BCA, B.Tech"
          />
        </div>

        <div className="col-12 col-sm-6 col-md-4">
          <label className="form-label">UG Mark (%)</label>
          <input type="number" className="form-control" />
        </div>

        <div className="col-12 col-sm-6 col-md-4">
          <label className="form-label">PG Degree Name </label>
          <input
            type="text"
            className="form-control"
            placeholder="e.g. MCA, M.Tech"
          />
        </div>

        <div className="col-12 col-sm-6 col-md-4">
          <label className="form-label">PG Mark (%)</label>
          <input type="number" className="form-control" />
        </div>

        <div className="col-12">
          <button className="btn btn-success">
            Submit
          </button>
        </div>

      </div>

    </div>
  </div>
</div>


    </div>
  )
}

export default AddRegistration