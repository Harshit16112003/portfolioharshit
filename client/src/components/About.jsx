import React from 'react';
import profileImg from '../assets/harshit_profile_hq.jpg';
import { FaLinkedin, FaGithub, FaFacebook, FaWhatsapp } from 'react-icons/fa';

const About = () => {
    return (
        <section id="about" className="section">
            <div className="container" style={styles.container}>
                {/* Image Side */}
                <div style={styles.imageSection}>
                    <div style={styles.pattern}></div>
                    <div style={styles.imgWrapper}>
                        <img src={profileImg} alt="Harshit Bhorgade" style={styles.img} />
                    </div>
                </div>

                {/* Content Side */}
                <div style={styles.contentSection}>
                    <div style={styles.label}>About Me</div>
                    <h2 style={styles.title}>Harshit Bhorgade's Details</h2>
                    <p style={styles.description}>
                        I am a passionate Computer Science student and Full Stack Developer.
                        I love building functional and aesthetically pleasing websites.
                        I am always eager to learn new technologies and apply them to solve real-world problems.
                    </p>

                    <div style={styles.infoGrid}>
                        <div style={styles.infoBox}>
                            <span style={styles.infoLabel}>Name</span>
                            <span style={styles.infoValue}>Harshit Bhorgade</span>
                        </div>
                        <div style={styles.infoBox}>
                            <span style={styles.infoLabel}>Email</span>
                            <span style={styles.infoValue}>bhorgadeharshit@gmail.com</span>
                        </div>
                        <div style={styles.infoBox}>
                            <span style={styles.infoLabel}>Address</span>
                            <span style={styles.infoValue}>Seoni, Madhya Pradesh, India</span>
                        </div>
                        <div style={styles.infoBox}>
                            <span style={styles.infoLabel}>Phone No.</span>
                            <span style={styles.infoValue}>+91 6265641092</span>
                        </div>

                        {/* Social Profiles */}
                        <div style={styles.infoBox}>
                            <span style={styles.infoLabel}><FaLinkedin style={{ marginRight: '5px', verticalAlign: 'middle' }} /> LinkedIn</span>
                            <a href="https://www.linkedin.com/in/harshit-bhorgade-7bb386248" target="_blank" rel="noopener noreferrer" style={styles.link}>Harshit Bhorgade</a>
                        </div>
                        <div style={styles.infoBox}>
                            <span style={styles.infoLabel}><FaGithub style={{ marginRight: '5px', verticalAlign: 'middle' }} /> GitHub</span>
                            <a href="https://github.com/Harshit16112003" target="_blank" rel="noopener noreferrer" style={styles.link}>Harshit16112003</a>
                        </div>
                        <div style={styles.infoBox}>
                            <span style={styles.infoLabel}><FaFacebook style={{ marginRight: '5px', verticalAlign: 'middle' }} /> Facebook</span>
                            <span style={styles.infoValue}>Harshit Daharwal</span>
                        </div>
                        <div style={styles.infoBox}>
                            <span style={styles.infoLabel}><FaWhatsapp style={{ marginRight: '5px', verticalAlign: 'middle' }} /> WhatsApp</span>
                            <a href="https://wa.me/916265641092" target="_blank" rel="noopener noreferrer" style={styles.link}>+91 6265641092</a>
                        </div>
                    </div>
                </div>
            </div>
            <style>{`
                /* Dotted pattern effect */
                .pattern-dots {
                    background-image: radial-gradient(#333 1px, transparent 1px);
                    background-size: 10px 10px;
                }
            `}</style>
        </section>
    );
};

const styles = {
    container: {
        display: 'flex',
        alignItems: 'center',
        gap: '4rem',
        flexWrap: 'wrap'
    },
    imageSection: {
        flex: 1,
        minWidth: '300px',
        position: 'relative',
        display: 'flex',
        justifyContent: 'center'
    },
    imgWrapper: {
        width: '100%',
        maxWidth: '400px',
        height: '500px', // Taller aspect ratio as per screenshot
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
        zIndex: 2,
        backgroundColor: '#111'
    },
    img: {
        width: '100%',
        height: '100%',
        objectFit: 'cover'
    },
    pattern: {
        position: 'absolute',
        top: '-40px',
        left: '20px', // Adjusted for visual balance
        width: '200px',
        height: '200px',
        backgroundImage: 'radial-gradient(#444 2px, transparent 2px)',
        backgroundSize: '20px 20px',
        zIndex: 1
    },
    contentSection: {
        flex: 1.2,
        minWidth: '350px'
    },
    label: {
        color: 'var(--accent-color)',
        fontSize: '2.5rem',
        marginBottom: '1rem',
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: '2px'
    },
    title: {
        fontSize: '2.5rem',
        color: '#fff',
        marginBottom: '1.5rem',
        lineHeight: 1.2
    },
    description: {
        color: '#aaa',
        marginBottom: '3rem',
        lineHeight: 1.8,
        fontSize: '1.05rem'
    },
    infoGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem'
    },
    infoBox: {
        backgroundColor: '#111',
        padding: '1.5rem',
        borderRadius: '8px',
        border: '1px solid #222',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem'
    },
    infoLabel: {
        color: 'var(--accent-color)', // Gold/Beige color from screenshot theme or use accent
        fontSize: '0.9rem',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        display: 'flex',
        alignItems: 'center'
    },
    infoValue: {
        color: '#fff',
        fontSize: '1.1rem',
        fontWeight: '500'
    },
    link: {
        color: '#fff',
        fontSize: '1.1rem',
        fontWeight: '500',
        textDecoration: 'none',
        transition: 'color 0.3s'
    }
};

export default About;
