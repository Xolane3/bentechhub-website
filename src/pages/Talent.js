function Talent() {
  return (
    <div className="container py-5">

      {/* Header */}
      <div className="text-center mb-5">

        <h1>BenTechHub Talent Platform</h1>

        <p className="lead">
          Discover skilled networking, cloud and cybersecurity talent
          trained through the BenTechHub Academy.
        </p>

      </div>

      {/* Talent Profiles */}
      <div className="row g-4">

        {/* Student 1 */}
        <div className="col-md-4">
          <div className="card shadow h-100">

            <div className="card-body">

              <h5 className="card-title">Lerato Mokoena</h5>

              <p className="text-muted">
                Networking & Cloud Student
              </p>

              <p>
                Skilled in routing, switching, VLAN configuration
                and cloud fundamentals.
              </p>

              <div className="mb-3">

                <span className="badge bg-primary me-2">
                  Networking
                </span>

                <span className="badge bg-secondary me-2">
                  AWS Basics
                </span>

                <span className="badge bg-dark">
                  VLAN
                </span>

              </div>

              <button className="btn btn-outline-primary btn-sm">
                View Portfolio
              </button>

            </div>

          </div>
        </div>


        {/* Student 2 */}
        <div className="col-md-4">
          <div className="card shadow h-100">

            <div className="card-body">

              <h5 className="card-title">Thabo Nkosi</h5>

              <p className="text-muted">
                Cybersecurity Trainee
              </p>

              <p>
                Experienced in network security, firewall setup
                and vulnerability scanning.
              </p>

              <div className="mb-3">

                <span className="badge bg-danger me-2">
                  Cybersecurity
                </span>

                <span className="badge bg-secondary me-2">
                  Firewalls
                </span>

                <span className="badge bg-dark">
                  Threat Monitoring
                </span>

              </div>

              <button className="btn btn-outline-primary btn-sm">
                View Portfolio
              </button>

            </div>

          </div>
        </div>


        {/* Student 3 */}
        <div className="col-md-4">
          <div className="card shadow h-100">

            <div className="card-body">

              <h5 className="card-title">Sarah Daniels</h5>

              <p className="text-muted">
                Cloud & Infrastructure Student
              </p>

              <p>
                Trained in Microsoft 365 deployment,
                cloud environments and IT operations.
              </p>

              <div className="mb-3">

                <span className="badge bg-info text-dark me-2">
                  Azure
                </span>

                <span className="badge bg-secondary me-2">
                  Microsoft 365
                </span>

                <span className="badge bg-dark">
                  IT Infrastructure
                </span>

              </div>

              <button className="btn btn-outline-primary btn-sm">
                View Portfolio
              </button>

            </div>

          </div>
        </div>

      </div>


      {/* Recruiter Section */}
      <div className="text-center mt-5">

        <h3>Are you a recruiter?</h3>

        <p>
          Access a pool of trained networking, cloud and
          cybersecurity professionals.
        </p>

        <button className="btn btn-primary">
          Contact BenTechHub
        </button>

      </div>

    </div>
  );
}

export default Talent;