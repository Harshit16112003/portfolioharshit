import React from 'react';
import profileImg from '../assets/profile.png';

const Hero = () => {
    return (
        <section id="hero" className="hero-section">
            <div className="container hero-container">
                <div className="hero-text fade-in">
                    <h1 className="hero-title">
                        Hi, I'm <br />
                        <span className="hero-name">Harshit Bhorgade</span>
                    </h1>
                    <p className="hero-subtitle">
                        A Web Developer with a great eye for Design.
                        I enjoy Crafting Unique Web Experiences & Building Software Solutions.
                    </p>
                    <div className="hero-buttons">
                        <a href="#contact" className="btn">Contact</a>
                        <a href="https://drive.google.com/file/d/1SrjKIM1Ug2X4imKt_42C6wMCSrcLiYsK/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ marginLeft: '1rem' }}>Resume</a>
                    </div>
                </div>
                <div className="hero-image fade-in">
                    <div className="img-wrapper">
                        <img src={profileImg} alt="Harshit Bhorgade" />
                    </div>
                </div>
            </div>

            <style>{`
                .hero-section {
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    padding-top: 80px;
                    background: radial-gradient(circle at top right, #112240 0%, var(--bg-color) 60%);
                }
                .hero-container {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    width: 100%;
                }
                .hero-text {
                    flex: 1;
                    max-width: 600px;
                }
                .hero-title {
                    font-size: 3.5rem;
                    line-height: 1.1;
                    margin-bottom: 1.5rem;
                    font-weight: 700;
                }
                .hero-name {
                    color: white; /* Name in white/light as per screen */
                    text-shadow: 0 0 10px rgba(255,255,255,0.3);
                }
                .hero-subtitle {
                    font-size: 1.25rem;
                    color: var(--text-secondary);
                    margin-bottom: 2.5rem;
                    line-height: 1.6;
                }
                .hero-image {
                    flex: 1;
                    display: flex;
                    justify-content: center;
                    position: relative;
                }
                .img-wrapper {
                    width: 350px;
                    height: 350px;
                    border-radius: 50%;
                    overflow: hidden;
                    border: 4px solid var(--accent-color);
                    box-shadow: 0 0 30px var(--accent-glow), 0 0 60px rgba(138, 43, 226, 0.3);
                    animation: float 6s ease-in-out infinite;
                    background: #000;
                }
                .img-wrapper img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
                
                @media (max-width: 768px) {
                    .hero-container {
                        flex-direction: column-reverse;
                        text-align: center;
                    }
                    .hero-text {
                        margin-top: 2rem;
                    }
                    .img-wrapper {
                        width: 250px;
                        height: 250px;
                    }
                    .hero-title {
                        font-size: 2.5rem;
                    }
                }
            `}</style>
        </section>
    );
};

export default Hero;
