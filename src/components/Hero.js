import { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

function Hero() {
  const [showForm, setShowForm] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const navigate = useNavigate();

  const images = [
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b",
    "https://images.unsplash.com/photo-1518770660439-4636190af475",
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31",
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
  ];

  // Auto-switch images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage(prev => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm("service_9obgfad", "template_xkbvio7", e.target, "-ieCABlD5J1i-Kb86")
      .then(() => {
        alert("Request submitted successfully!");
        setShowForm(false);
      });
  };

  return (
    <section className="position-relative">
      {/* HERO IMAGE */}
      <div className="hero-background position-relative" style={{ height: "500px", overflow: "hidden" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            style={{
              backgroundImage: `url(${images[currentImage]})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              position: "absolute",
              inset: 0,
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "rgba(0,0,0,0.45)",
              }}
            ></div>
          </motion.div>
        </AnimatePresence>

        {/* HERO CONTENT */}
        <div
          className="position-absolute top-50 start-50 translate-middle text-center text-white"
          style={{ width: "90%", maxWidth: "650px", zIndex: 2 }}
        >
          <AnimatePresence>
            {!showForm ? (
              <motion.div
                key="content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ staggerChildren: 0.2 }}
              >
                {/* Icon */}
                <motion.img
                  src="https://cdn-icons-png.flaticon.com/512/1055/1055687.png"
                  width="90"
                  alt="tech icon"
                  initial={{ x: -100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 1 }}
                />

                {/* Headline */}
                <motion.h1
                  className="display-5 fw-bold mt-3"
                  initial={{ x: 100, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                >
                  Future of Network Engineering
                </motion.h1>

                {/* Paragraph */}
                <motion.p
                  className="lead"
                  initial={{ x: -100, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2 }}
                >
                  Building secure and scalable digital infrastructure for modern organizations and businesses.
                </motion.p>

                {/* Buttons */}
                <motion.div
                  className="d-flex justify-content-center flex-wrap gap-2 mt-3"
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <button
                    className="btn btn-info btn-lg"
                    onClick={() => navigate("/services")}
                  >
                    Explore Services
                  </button>
                  <button
                    className="btn btn-outline-light btn-lg"
                    onClick={() => setShowForm(true)}
                  >
                    Join Community
                  </button>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="p-4 rounded mx-auto"
                style={{
                  backdropFilter: "blur(12px)",
                  background: "rgba(255,255,255,0.15)",
                  border: "1px solid rgba(255,255,255,0.3)",
                  color: "white",
                }}
              >
                <FaTimes
                  size={22}
                  style={{ position: "absolute", top: "15px", right: "15px", cursor: "pointer" }}
                  onClick={() => setShowForm(false)}
                />
                <h4 className="mb-3">Join BenTechHub Academy</h4>
                <form onSubmit={sendEmail}>
                  <input name="name" className="form-control mb-3" placeholder="Full Name" required />
                  <input name="email" className="form-control mb-3" placeholder="Email Address" required />
                  <input name="contact" className="form-control mb-3" placeholder="Contact Number" />
                  <textarea name="message" className="form-control mb-3" placeholder="Message" />
                  <button className="btn btn-info w-100">Submit Request</button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* DOT INDICATORS */}
          <div className="d-flex justify-content-center gap-2 mt-3">
            {images.map((_, idx) => (
              <span
                key={idx}
                onClick={() => setCurrentImage(idx)}
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "50%",
                  background: idx === currentImage ? "#00f" : "#fff",
                  cursor: "pointer",
                  display: "inline-block",
                  border: "1px solid #000",
                }}
              ></span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;