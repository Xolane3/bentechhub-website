function About() {
  return (
    <div className="container py-5">

      <div className="row align-items-center">

        <div className="col-md-6">

          <h1 className="mb-4">About BenTechHub</h1>

          <p className="lead">
            BenTechHub is a technology hub providing networking solutions,
            IT services and cybersecurity innovation.
          </p>

          <p>
            We specialize in enterprise networking, system support,
            and secure infrastructure for the digital world.
          </p>

          <p>
            Our mission is to empower businesses and learners with
            practical technology solutions and digital skills that
            drive innovation and growth across Africa.
          </p>

        </div>

        <div className="col-md-6 text-center">

          <img
            src="https://cdn-icons-png.flaticon.com/512/1055/1055687.png"
            alt="technology"
            className="img-fluid"
            width="350"
          />

        </div>

      </div>

    </div>
  );
}

export default About;