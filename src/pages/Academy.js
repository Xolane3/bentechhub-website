function Academy() {
  return (
    <div className="container py-5">

      <h1 className="text-center mb-5">BenTechHub Skills Academy</h1>

      <div className="row g-4">

        {/* Networking */}
        <div className="col-md-3">
          <div className="card shadow h-100">
            <div className="card-body">

              <h5 className="card-title text-primary">
                Cisco Networking Fundamentals
              </h5>

              <p>
                Learn the fundamentals of routers, switches,
                IP addressing, VLANs and enterprise networks.
              </p>

            </div>
          </div>
        </div>

        {/* Cloud */}
        <div className="col-md-3">
          <div className="card shadow h-100">
            <div className="card-body">

              <h5 className="card-title text-primary">
                Cloud Fundamentals
              </h5>

              <p>
                Introduction to cloud computing including
                AWS and Microsoft Azure basics.
              </p>

            </div>
          </div>
        </div>

        {/* Cybersecurity */}
        <div className="col-md-3">
          <div className="card shadow h-100">
            <div className="card-body">

              <h5 className="card-title text-primary">
                Cybersecurity Foundations
              </h5>

              <p>
                Learn network security principles,
                threat detection and cybersecurity tools.
              </p>

            </div>
          </div>
        </div>

        {/* IT Infrastructure */}
        <div className="col-md-3">
          <div className="card shadow h-100">
            <div className="card-body">

              <h5 className="card-title text-primary">
                IT Infrastructure Operations
              </h5>

              <p>
                Understand server management,
                system administration and IT operations.
              </p>

            </div>
          </div>
        </div>

      </div>

      <div className="text-center mt-5">

        <button className="btn btn-primary btn-lg">
          Enroll in Academy
        </button>

      </div>

    </div>
  );
}

export default Academy;