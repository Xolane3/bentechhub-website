import Hero from "../components/Hero";
import { motion } from "framer-motion";

function Home() {
  const cards = [
    {
      title: "Technology Services",
      text: "Networking, cloud setup, server infrastructure and managed IT services for SMEs."
    },
    {
      title: "Skills Academy",
      text: "Training programs in Networking, Cloud and Cybersecurity."
    },
    {
      title: "Talent Platform",
      text: "Recruiters can discover verified technology talent."
    }
  ];

  return (
    <>
      <Hero />
      <div className="container py-5">
        <h2 className="text-center mb-5">BenTechHub Ecosystem</h2>
        <div className="row">
          {cards.map((c, i) => (
            <motion.div key={i} className="col-md-4 mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.3, duration: 0.6 }}
            >
              <div className="card shadow h-100">
                <div className="card-body">
                  <h5>{c.title}</h5>
                  <p>{c.text}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;