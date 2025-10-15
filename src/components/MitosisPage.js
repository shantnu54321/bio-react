import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './MitosisPage.css';

const MitosisPage = () => {
  const [visibleSections, setVisibleSections] = useState(new Set());
  const sectionRefs = useRef([]);

  const mitosisData = [
    {
      id: 'overview',
      title: 'Mitosis - Overview',
      content: `Mitosis is the process of cell division where a single cell divides to produce two genetically identical daughter cells. This fundamental biological process is essential for growth, development, and tissue repair in multicellular organisms. Mitosis ensures that each daughter cell receives an exact copy of the parent cell's chromosomes.`
    },
    {
      id: 'interphase',
      title: 'Interphase',
      content: `Interphase is the preparatory stage before mitosis begins. During this phase, the cell grows, carries out its normal metabolic functions, and replicates its DNA. The chromosomes are not yet visible, but the cell is actively preparing for division. This is the longest phase of the cell cycle.`
    },
    {
      id: 'prophase',
      title: 'Prophase',
      content: `In prophase, the chromatin condenses into visible chromosomes. Each chromosome consists of two identical sister chromatids joined at the centromere. The nuclear envelope begins to break down, and the mitotic spindle starts to form from the centrosomes, which move to opposite poles of the cell.`
    },
    {
      id: 'metaphase',
      title: 'Metaphase',
      content: `During metaphase, the chromosomes align at the equatorial plane of the cell, forming the metaphase plate. The spindle fibers attach to the centromeres of each chromosome, ensuring they are properly positioned for separation. This alignment is crucial for equal distribution of genetic material.`
    },
    {
      id: 'anaphase',
      title: 'Anaphase',
      content: `Anaphase is characterized by the separation of sister chromatids. The spindle fibers shorten, pulling the chromatids apart toward opposite poles of the cell. Each chromatid is now considered an individual chromosome. This ensures that each daughter cell will receive an identical set of chromosomes.`
    },
    {
      id: 'telophase',
      title: 'Telophase',
      content: `In telophase, the chromosomes arrive at opposite poles and begin to decondense back into chromatin. Nuclear envelopes reform around each set of chromosomes, creating two distinct nuclei. The spindle apparatus disassembles, and the cell prepares for cytokinesis.`
    },
    {
      id: 'cytokinesis',
      title: 'Cytokinesis',
      content: `Cytokinesis is the final stage where the cytoplasm divides, resulting in two separate daughter cells. In animal cells, a cleavage furrow forms and pinches the cell in two. In plant cells, a cell plate forms that develops into a new cell wall. Each daughter cell enters interphase, completing the cell cycle.`
    }
  ];

  useEffect(() => {
    sectionRefs.current = sectionRefs.current.slice(0, mitosisData.length);
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections(prev => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.3 }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      sectionRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  const TypewriterText = ({ text, isVisible, delay = 0 }) => {
    const [displayText, setDisplayText] = useState('');
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
      if (!isVisible) {
        setDisplayText('');
        setCurrentIndex(0);
        return;
      }

      const timer = setTimeout(() => {
        if (currentIndex < text.length) {
          setDisplayText(prev => prev + text[currentIndex]);
          setCurrentIndex(prev => prev + 1);
        }
      }, 20);

      return () => clearTimeout(timer);
    }, [currentIndex, isVisible, text]);

    return <span>{displayText}</span>;
  };

  return (
    <div className="mitosis-container">
      <nav className="mitosis-nav">
        <Link to="/" className="back-btn">
          ← Back to CellExplorer
        </Link>
      </nav>

      <header className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="gradient-text">Mitosis</span>
          </h1>
          <p className="hero-subtitle">
            The Process of Cell Division
          </p>
        </div>
        <div className="scroll-indicator">
          <span>Scroll to explore</span>
          <div className="arrow"></div>
        </div>
      </header>

      <main className="content-sections">
        {mitosisData.map((section, index) => (
          <section
            key={section.id}
            id={section.id}
            ref={el => sectionRefs.current[index] = el}
            className={`content-section ${visibleSections.has(section.id) ? 'visible' : ''}`}
          >
            <div className="section-content">
              <h2 className="section-title">
                {section.title}
              </h2>
              <div className="section-text">
                <TypewriterText 
                  text={section.content}
                  isVisible={visibleSections.has(section.id)}
                  delay={index * 100}
                />
              </div>
            </div>
            <div className="section-number">
              {String(index + 1).padStart(2, '0')}
            </div>
          </section>
        ))}
      </main>

      <footer className="page-footer">
        <p>Cell Biology • Mitosis Process • Educational Resource</p>
      </footer>
    </div>
  );
};

export default MitosisPage;