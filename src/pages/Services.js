function Services() {
  return (
    <div className="container py-5">

      <h1 className="text-center mb-5">Professional Services</h1>

      <div className="row g-4">

        {/* Network Engineering */}
        <div className="col-md-4">
          <div className="card shadow h-100">
            <div className="card-body">

              <h4 className="card-title text-primary">
                Network Engineering
              </h4>

              <p>
                Design and deployment of routers, switches, VLANs,
                enterprise networks and secure connectivity.
              </p>

            </div>
          </div>
        </div>

        {/* IT Support */}
        <div className="col-md-4">
          <div className="card shadow h-100">
            <div className="card-body">

              <h4 className="card-title text-primary">
                IT Support
              </h4>

              <p>
                System troubleshooting, device management, and
                professional technical assistance for businesses.
              </p>

            </div>
          </div>
        </div>

        {/* Cybersecurity */}
        <div className="col-md-4">
          <div className="card shadow h-100">
            <div className="card-body">

              <h4 className="card-title text-primary">
                Cybersecurity
              </h4>

              <p>
                Network security, firewall configuration,
                threat monitoring and protection systems.
              </p>

            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Services;