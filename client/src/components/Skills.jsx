import React from 'react';
import { FaStar, FaUserGraduate, FaLaptopCode, FaSchool, FaCode } from 'react-icons/fa';

const Skills = () => {
    const data = [
        {
            title: 'B.Tech in Computer Science',
            institution: 'Acropolis Institute of Technology and Research (2024 - Present)',
            rating: 5,
            description: 'Currently pursuing Computer Science Engineering. Focusing on Data Structures, Algorithms, and Full Stack Web Development.',
            isEducation: true,
            icon: <FaUserGraduate />
        },
        {
            title: 'Web Development',
            institution: 'Self-Taught & Projects',
            rating: 4.5,
            description: 'Proficient in MERN Stack (MongoDB, Express, React, Node.js). Built multiple responsive websites and backend systems.',
            isEducation: false,
            icon: <FaLaptopCode />
        },
        {
            title: 'Higher Secondary (12th)',
            institution: 'Multipurpose Excellence School Seoni (2022 - 2023)',
            rating: 5,
            description: 'Completed schooling with huge interest in Mathematics and Computer Science. Secured 96%.',
            isEducation: true,
            icon: <FaSchool />
        },
        {
            title: 'Programming & DSA',
            institution: 'C++ & Python',
            rating: 4,
            description: 'Strong grasp of core programming concepts, OOPs, and problem-solving using Data Structures and Algorithms.',
            isEducation: false,
            icon: <FaCode />
        }
    ];

    const renderStars = (rating) => {
        const stars = [];
        for (let i = 0; i < 5; i++) {
            stars.push(
                <FaStar
                    key={i}
                    style={{
                        color: i < Math.floor(rating) ? '#FFD700' : '#444',
                        fontSize: '14px',
                        marginRight: '2px'
                    }}
                />
            );
        }
        return <div style={{ display: 'flex', alignItems: 'center' }}>{stars} <span style={{ marginLeft: '8px', fontSize: '12px', color: '#888' }}>{rating}.0</span></div>;
    };

    return (
        <section id="skills" className="section">
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <p style={{ color: 'var(--accent-color)', letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.9rem', marginBottom: '10px' }}>My Journey</p>
                    <h2 className="section-title" style={{ margin: 0, left: 'auto', transform: 'none' }}>Skills & Education</h2>
                </div>

                <div style={styles.grid}>
                    {data.map((item, index) => (
                        <div key={index} style={styles.timelineItem}>
                            <div style={styles.connector}>
                                <div style={styles.dot}></div>
                                <div style={styles.line}></div>
                            </div>
                            <div style={styles.card}>
                                <div style={styles.cardHeader}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <div style={styles.iconBox}>{item.icon}</div>
                                        <h3 style={styles.title}>{item.title}</h3>
                                    </div>
                                    {renderStars(item.rating)}
                                </div>
                                <p style={styles.institution}>{item.institution}</p>
                                <p style={styles.description}>{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {/* Hover effects */}
            <style>{`
                .section-title::after { display: none; } /* Override default underline for this section if needed */
            `}</style>
        </section>
    );
};

const styles = {
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))',
        gap: '3rem 4rem',
        padding: '0 1rem'
    },
    timelineItem: {
        display: 'flex',
        position: 'relative'
    },
    connector: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginRight: '20px',
        marginTop: '5px'
    },
    dot: {
        width: '16px',
        height: '16px',
        backgroundColor: '#d2b48c', // Beige/Gold color from screenshot
        borderRadius: '50%',
        border: '4px solid #1a1a1a', // Dark border to separate from bg
        zIndex: 2
    },
    line: {
        width: '2px',
        flex: 1,
        backgroundColor: 'rgba(210, 180, 140, 0.3)', // Faint connecting line
        marginTop: '-2px'
    },
    card: {
        backgroundColor: '#111', // Very dark card background
        padding: '2rem',
        borderRadius: '8px',
        flex: 1,
        border: '1px solid #222',
        boxShadow: '0 4px 20px rgba(0,0,0,0.5)'
    },
    cardHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '0.5rem',
        flexWrap: 'wrap',
        gap: '10px'
    },
    title: {
        fontSize: '1.25rem',
        fontWeight: 'bold',
        color: '#fff',
        margin: 0
    },
    iconBox: {
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--accent-color)',
        fontSize: '1.2rem'
    },
    institution: {
        fontSize: '0.9rem',
        color: '#888',
        fontStyle: 'italic',
        marginBottom: '1.5rem'
    },
    description: {
        fontSize: '0.95rem',
        lineHeight: '1.6',
        color: '#aaa',
        margin: 0
    }
};

export default Skills;
