import React from 'react';

const Services = () => {
    const services = [
        {
            title: 'Web Development',
            desc: 'Creating responsive and modern web applications with cutting-edge technologies.',
            icon: 'https://cdn-icons-png.flaticon.com/512/3242/3242257.png'
        },
        {
            title: 'UI/UX Design',
            desc: 'Designing intuitive and beautiful user interfaces that users love.',
            icon: 'https://cdn-icons-png.flaticon.com/512/1256/1256628.png'
        },
        {
            title: 'Content Writing',
            desc: 'Crafting engaging and SEO-optimized content that resonates with audiences.',
            icon: 'https://cdn-icons-png.flaticon.com/512/2921/2921226.png'
        },
        {
            title: 'SEO Optimization',
            desc: 'Boosting your online visibility and driving organic traffic to your site.',
            icon: 'https://cdn-icons-png.flaticon.com/512/2721/2721291.png'
        },
        {
            title: 'Android Development',
            desc: 'Building native Android applications with smooth performance and great UX.',
            icon: 'https://cdn-icons-png.flaticon.com/512/226/226770.png'
        },
        {
            title: 'API Development',
            desc: 'Creating robust and scalable APIs for seamless system integrations.',
            icon: 'https://cdn-icons-png.flaticon.com/512/8254/8254530.png'
        }
    ];

    return (
        <section id="services" className="section">
            <div className="container">
                <h2 className="section-title">SERVICES</h2>
                <div style={styles.grid}>
                    {services.map((service, index) => (
                        <div key={index} style={styles.card} className="service-card">
                            <div style={styles.iconWrapper}>
                                <img src={service.icon} alt={service.title} style={styles.iconImg} />
                            </div>
                            <h3 style={styles.title}>{service.title}</h3>
                            <p style={styles.desc}>{service.desc}</p>
                            <button style={styles.btn} className="service-btn">KNOW MORE</button>
                        </div>
                    ))}
                </div>
            </div>
            <style>{`
                .service-card:hover {
                    box-shadow: 0 0 30px rgba(0, 240, 255, 0.4); /* Strong Cyan Glow */
                    transform: translateY(-5px);
                    border-color: #fff; /* White border on hover adds flash */
                }
                .service-btn {
                    transition: all 0.3s ease;
                }
                .service-btn:hover {
                    background-color: var(--accent-color) !important; /* Switch to Cyan */
                    color: #000 !important;
                    box-shadow: 0 0 30px rgba(0, 240, 255, 0.8);
                    transform: scale(1.05);
                }
            `}</style>
        </section>
    );
};

const styles = {
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
        marginTop: '2rem'
    },
    card: {
        backgroundColor: 'var(--bg-secondary)', // Black/Dark
        border: '1px solid var(--accent-color)', // Neon Cyan Border
        borderRadius: '16px',
        padding: '2.5rem 1.5rem',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        transition: 'all 0.3s ease',
        boxShadow: '0 0 10px rgba(0, 240, 255, 0.1)' // Faint Cyan Glow base
    },
    iconWrapper: {
        marginBottom: '1.5rem',
        backgroundColor: 'rgba(0, 240, 255, 0.1)', // Cyan tint
        padding: '1rem',
        borderRadius: '50%',
        width: '100px',
        height: '100px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: '1px solid rgba(0, 240, 255, 0.3)'
    },
    iconImg: {
        width: '60px',
        height: '60px',
        objectFit: 'contain'
    },
    title: {
        color: 'var(--accent-color)', // Cyan Title
        fontSize: '1.5rem',
        marginBottom: '1rem',
        fontWeight: 'bold',
        textShadow: '0 0 10px rgba(0, 240, 255, 0.3)'
    },
    desc: {
        color: 'var(--text-secondary)',
        marginBottom: '2rem',
        lineHeight: '1.6',
        fontSize: '0.95rem',
        flex: 1
    },
    btn: {
        backgroundColor: 'var(--accent-secondary)', // Electric Magenta button
        color: 'white',
        border: 'none',
        padding: '0.8rem 2rem',
        borderRadius: '5px', // Sharper corners fit Cyberpunk better
        fontWeight: 'bold',
        cursor: 'pointer',
        fontSize: '0.9rem',
        marginTop: 'auto',
        textTransform: 'uppercase',
        boxShadow: '0 0 15px rgba(255, 0, 60, 0.4)', // Magenta Glow
        letterSpacing: '1px'
    }
};

export default Services;
