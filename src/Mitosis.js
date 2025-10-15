import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './App.css';

function MitosisPage() {
  return (
    <div className="mitosis-page">
      <div className="background-overlay"></div>
      
      <main className="main-content">
        <section className="hero-section">
          <div className="hero-container">
            <motion.div
              className="hero-content"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="hero-title">
                <span className="accent-text">Mitosis</span>
              </h1>
              
              <p className="hero-description">
                Explore the process of cell division where a single cell divides to produce two identical daughter cells.
              </p>

              <div className="mitosis-stages">
                <div className="stage-card">
                  <h3>Prophase</h3>
                  <p>Chromosomes condense and become visible</p>
                </div>
                <div className="stage-card">
                  <h3>Metaphase</h3>
                  <p>Chromosomes align at the equator</p>
                </div>
                <div className="stage-card">
                  <h3>Anaphase</h3>
                  <p>Chromosomes separate and move to poles</p>
                </div>
                <div className="stage-card">
                  <h3>Telophase</h3>
                  <p>Nuclear membranes reform</p>
                </div>
              </div>

              <motion.div
                className="hero-actions"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <Link to="/">
                  <motion.button
                    className="btn btn-primary"
                    whileHover={{ 
                      scale: 1.05,
                      boxShadow: "0 10px 30px rgba(74, 0, 224, 0.3)"
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Back to Home
                  </motion.button>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default MitosisPage;