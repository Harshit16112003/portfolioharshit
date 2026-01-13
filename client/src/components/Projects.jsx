import React from 'react';

const Projects = () => {
    const projects = [
        {
            title: 'To-Do List App',
            description: 'It helps you manage tasks easily by organizing them, setting priorities, and tracking deadlines.',
            tags: ['HTML', 'CSS', 'Js'],
            icon: '📝'
        },
        {
            title: 'Resume Generator',
            description: 'The system is developed to provide an easy means for creating a professional looking resume.',
            tags: ['HTML', 'CSS', 'Js'],
            icon: '📄'
        },
        {
            title: 'UniNote',
            description: 'UniNote is a revolutionary platform designed for the university, unifying students, faculty, and alumni.',
            tags: ['NextJs', 'NodeJs'],
            icon: '🎓'
        }
    ];

    return (
        <section id="projects" className="section">
            <div className="container">
                <h2 className="section-title">PROJECTS</h2>
                <div style={styles.grid}>
                    {projects.map((project, index) => (
                        <div key={index} style={styles.card} className="project-card">
                            <div style={styles.iconWrapper}>
                                <div style={styles.cardIcon} className="project-icon">{project.icon}</div>
                            </div>
                            <h3 style={styles.cardTitle}>{project.title}</h3>
                            <p style={styles.cardDesc}>{project.description}</p>

                            <div style={styles.tags}>
                                {project.tags.map(tag => (
                                    <span key={tag} style={styles.tag}>{tag}</span>
                                ))}
                            </div>

                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn" style={styles.sourceBtn}>Source Code</a>
                        </div>
                    ))}
                </div>
            </div>
            <style>{`
                .project-card {
                    position: relative;
                    z-index: 1;
                    overflow: hidden;
                }
                
                /* Create the glowing border effect using a pseudo-element behind the card */
                .project-card::before {
                    content: '';
                    position: absolute;
                    top: -2px; left: -2px; right: -2px; bottom: -2px;
                    background: linear-gradient(45deg, var(--accent-color), transparent, var(--accent-secondary), transparent);
                    background-size: 400% 400%;
                    z-index: -1;
                    border-radius: 18px; /* Slightly larger than card */
                    opacity: 0;
                    transition: opacity 0.3s ease;
                }

                .project-card:hover::before {
                    opacity: 1;
                    animation: borderGlow 3s ease infinite;
                }

                .project-card:hover {
                    transform: translateY(-10px);
                    box-shadow: 0 10px 30px -10px rgba(0, 240, 255, 0.3);
                    /* The border is now handled by the ::before pseudo element's background popping through */
                }

                .project-card:hover .project-icon {
                    transform: scale(1.2);
                    filter: drop-shadow(0 0 10px var(--accent-color));
                }

                @keyframes borderGlow {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
            `}</style>
        </section>
    );
};

const styles = {
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2.5rem',
        marginTop: '2rem'
    },
    card: {
        backgroundColor: 'var(--bg-secondary)',
        padding: '2.5rem',
        borderRadius: '16px',
        textAlign: 'center',
        transition: 'all 0.3s ease',
        boxShadow: '0 10px 30px -15px rgba(2,12,27,0.7)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        height: '100%',
        height: '100%',
        // Border handled by CSS pseudo-element
    },
    iconWrapper: {
        marginBottom: '1.5rem',
        height: '80px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    },
    cardIcon: {
        fontSize: '4rem',
        transition: 'transform 0.4s ease, filter 0.4s ease',
        cursor: 'default'
    },
    cardTitle: {
        fontSize: '1.5rem',
        marginBottom: '1rem',
        color: 'var(--text-primary)'
    },
    cardDesc: {
        color: 'var(--text-secondary)',
        marginBottom: '2rem',
        fontSize: '0.95rem',
        flex: 1
    },
    tags: {
        display: 'flex',
        justifyContent: 'center',
        gap: '1rem',
        marginBottom: '2rem',
        flexWrap: 'wrap'
    },
    tag: {
        fontSize: '0.85rem',
        padding: '0.5rem 1rem',
        backgroundColor: 'rgba(0, 240, 255, 0.1)', // Cyan tint
        color: 'var(--accent-color)', // Cyan
        borderRadius: '50px',
        fontWeight: '500'
    },
    sourceBtn: {
        padding: '0.6rem 1.5rem',
        fontSize: '0.9rem',
        marginTop: 'auto'
    }
};

export default Projects;
