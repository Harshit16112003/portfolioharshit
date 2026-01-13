import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaLinkedin, FaGithub, FaFacebook, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer style={styles.footer}>
            <div className="container">
                <p style={{ marginBottom: '1.5rem' }}>&copy; {new Date().getFullYear()} Harshit Bhorgade. All rights reserved.</p>

                {/* Contact Icons */}
                <div style={styles.contactInfo}>
                    <div style={styles.contactItem}>
                        <FaPhoneAlt style={styles.icon} />
                        <span>+91 6265641092</span>
                    </div>
                    <div style={styles.contactItem}>
                        <FaEnvelope style={styles.icon} />
                        <span>bhorgadeharshit@gmail.com</span>
                    </div>
                </div>

                {/* Social Icons */}
                <div style={styles.socials}>
                    <a href="https://www.linkedin.com/in/harshit-bhorgade-7bb386248" target="_blank" rel="noopener noreferrer" className="social-link"><FaLinkedin /></a>
                    <a href="https://github.com/Harshit16112003" target="_blank" rel="noopener noreferrer" className="social-link"><FaGithub /></a>
                    <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="social-link"><FaFacebook /></a>
                    <a href="https://wa.me/916265641092" target="_blank" rel="noopener noreferrer" className="social-link"><FaWhatsapp /></a>
                </div>
            </div>
            <style>{`
                .social-link {
                    color: var(--text-secondary);
                    font-size: 1.5rem;
                    transition: all 0.3s ease;
                    display: inline-flex;
                }
                .social-link:hover {
                    color: var(--accent-color);
                    transform: translateY(-3px) scale(1.1);
                }
            `}</style>
        </footer>
    );
};

const styles = {
    footer: {
        backgroundColor: '#000',
        padding: '3rem 0',
        textAlign: 'center',
        color: 'var(--text-secondary)',
        borderTop: '1px solid var(--border-color)'
    },
    contactInfo: {
        display: 'flex',
        justifyContent: 'center',
        gap: '2rem',
        flexWrap: 'wrap',
        marginBottom: '1.5rem'
    },
    contactItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        color: 'var(--text-primary)',
        fontSize: '1.1rem'
    },
    icon: {
        color: 'var(--accent-color)'
    },
    socials: {
        display: 'flex',
        justifyContent: 'center',
        gap: '1.5rem',
        marginTop: '1.5rem'
    },
    socialLink: {
        color: 'var(--text-secondary)',
        fontSize: '1.5rem',
        transition: 'color 0.3s',
        cursor: 'pointer'
    }
};

export default Footer;
