import { FaLinkedin, FaFacebook, FaInstagram } from "react-icons/fa";

function Contact() {
  return (
    <div className="container py-5">
      <div className="row">
        {/* Contact Info */}
        <div className="col-md-6 mb-4">
          <h2 className="mb-4">Contact BenTechHub</h2>
          <p><strong>Phone:</strong> +27 67 203 3731</p>
          <p><strong>Email:</strong> benedictionmatlou@gmail.com</p>
          <p><strong>Location:</strong> Gauteng, South Africa, 21 Tunisia St, Ethafeni, Thembisa</p>

          {/* Social Icons */}
          <div className="d-flex gap-3 my-3">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-info fs-4"><FaLinkedin /></a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-primary fs-4"><FaFacebook /></a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-danger fs-4"><FaInstagram /></a>
          </div>

          {/* WhatsApp Button */}
          <a href="https://chat.whatsapp.com/DetiTe2ZWDU3WigYD5sTr1" target="_blank" rel="noopener noreferrer" className="btn btn-success mt-3">
            Join our WhatsApp Community
          </a>
        </div>

        {/* Map */}
        <div className="col-md-6">
          <iframe
            title="map"
            width="100%"
            height="350"
            className="rounded shadow"
            src="https://maps.google.com/maps?q=21%20Tunisia%20St,%20Ethafeni,%20Thembisa&t=&z=15&ie=UTF8&iwloc=&output=embed"
          ></iframe>
        </div>
      </div>
    </div>
  );
}

export default Contact;