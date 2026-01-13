import React, { useState } from 'react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Sending...');

        try {
            // Use relative path for deployment, Vercel/Vite proxy handles the rest
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setStatus('Message sent successfully!');
                setFormData({ name: '', email: '', message: '' });
            } else {
                setStatus('Failed to send message.');
            }
        } catch (error) {
            console.error(error);
            setStatus('Error sending message.');
        }
    };

    return (
        <section id="contact" className="section">
            <div className="container">
                <h2 className="section-title">Contact Me</h2>
                <div style={styles.formContainer}>
                    <form onSubmit={handleSubmit} style={styles.form}>
                        <div style={styles.inputGroup}>
                            <label htmlFor="name" style={styles.label}>Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                style={styles.input}
                            />
                        </div>
                        <div style={styles.inputGroup}>
                            <label htmlFor="email" style={styles.label}>Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                style={styles.input}
                            />
                        </div>
                        <div style={styles.inputGroup}>
                            <label htmlFor="message" style={styles.label}>Message</label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows="5"
                                style={styles.textarea}
                            ></textarea>
                        </div>
                        <button type="submit" className="btn" style={{ width: '100%' }}>Send Message</button>
                        {status && <p style={styles.status}>{status}</p>}
                    </form>
                </div>
            </div>
        </section>
    );
};

const styles = {
    formContainer: {
        maxWidth: '600px',
        margin: '0 auto',
        backgroundColor: 'var(--bg-secondary)',
        padding: '2rem',
        borderRadius: '8px',
        border: '1px solid var(--border-color)'
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem'
    },
    inputGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem'
    },
    label: {
        color: 'var(--text-secondary)'
    },
    input: {
        padding: '0.75rem',
        borderRadius: '4px',
        border: '1px solid var(--border-color)',
        backgroundColor: 'var(--bg-color)',
        color: 'var(--text-primary)',
        outline: 'none'
    },
    textarea: {
        padding: '0.75rem',
        borderRadius: '4px',
        border: '1px solid var(--border-color)',
        backgroundColor: 'var(--bg-color)',
        color: 'var(--text-primary)',
        outline: 'none',
        resize: 'vertical'
    },
    status: {
        textAlign: 'center',
        marginTop: '1rem',
        color: 'var(--accent-color)'
    }
};

export default Contact;
