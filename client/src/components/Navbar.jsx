import React from 'react';

const Navbar = () => {
    return (
        <nav style={styles.nav}>
            <div className="container" style={styles.container}>
                <div style={styles.logo}>Harshit Bhorgade's Portfolio</div>
                <ul style={styles.links}>
                    <li><a href="#hero" className="nav-link">Home</a></li>
                    <li><a href="#about" className="nav-link">About</a></li>
                    <li><a href="#services" className="nav-link">Services</a></li>
                    <li><a href="#projects" className="nav-link">Projects</a></li>
                    <li><a href="#contact" className="nav-link">Contact</a></li>
                </ul>
            </div>
            <style>{`
                .nav-link {
                    font-size: 1rem;
                    font-weight: 500;
                    color: var(--text-primary);
                    position: relative;
                    text-decoration: none;
                    transition: color 0.3s ease;
                }
                .nav-link:hover {
                    color: var(--accent-color);
                }
                .nav-link::after {
                    content: '';
                    position: absolute;
                    width: 0;
                    height: 2px;
                    bottom: -5px;
                    left: 0;
                    background-color: var(--accent-color);
                    transition: width 0.3s ease;
                }
                .nav-link:hover::after {
                    width: 100%;
                }
            `}</style>
        </nav>
    );
};

const styles = {
    nav: {
        position: 'fixed',
        top: 0,
        width: '100%',
        backgroundColor: 'rgba(10, 25, 47, 0.85)', // Deep Navy transparent
        backdropFilter: 'blur(10px)',
        zIndex: 1000,
        padding: '1.2rem 0',
        transition: 'all 0.3s ease'
    },
    container: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    logo: {
        fontSize: '1.5rem',
        fontWeight: '700',
        color: 'var(--accent-color)',
        letterSpacing: '1px'
    },
    links: {
        display: 'flex',
        gap: '2.5rem',
        listStyle: 'none',
        margin: 0,
        padding: 0
    },
    link: {
        fontSize: '1rem',
        fontWeight: '500',
        color: 'var(--text-primary)',
        position: 'relative'
    }
};

export default Navbar;
