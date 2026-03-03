import { motion } from 'framer-motion';
import { Mail, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Prevent default and reset logic goes here for demo
        alert("Message sent successfully!");
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <section id="contact" className="section" style={{ position: 'relative', zIndex: 1, background: 'var(--bg-secondary)' }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>
                        Get In <span className="text-gradient">Touch</span>
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', textAlign: 'center', maxWidth: '600px', margin: '0 auto 4rem', fontSize: '1.1rem' }}>
                        Interested in working together or just want to say hi? I'm always open to discussing new projects, creative ideas, or opportunities.
                    </p>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(300px, 2fr)', gap: '4rem', alignItems: 'start' }} className="contact-grid">

                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Contact Information</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ padding: '1rem', backgroundColor: 'rgba(157, 0, 255, 0.1)', borderRadius: '12px', color: 'var(--accent-purple)' }}>
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Email</h4>
                                    <a href="mailto:ddeependra2004@gmail.com" style={{ fontSize: '1.1rem', fontWeight: 500 }} className="nav-link">ddeependra2004@gmail.com</a>
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ padding: '1rem', backgroundColor: 'rgba(0, 240, 255, 0.1)', borderRadius: '12px', color: 'var(--accent-cyan)' }}>
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Location</h4>
                                    <p style={{ fontSize: '1.1rem', fontWeight: 500 }}>New Delhi, India</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="glass-panel"
                        style={{ padding: '2.5rem' }}
                    >
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="form-row">
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label htmlFor="name" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Your Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        style={{
                                            padding: '0.8rem 1rem',
                                            borderRadius: '8px',
                                            background: 'rgba(255,255,255,0.03)',
                                            border: '1px solid var(--border-subtle)',
                                            color: 'var(--text-primary)',
                                            outline: 'none',
                                            transition: 'border-color var(--transition-fast)'
                                        }}
                                        onFocus={(e) => e.target.style.borderColor = 'var(--accent-cyan)'}
                                        onBlur={(e) => e.target.style.borderColor = 'var(--border-subtle)'}
                                    />
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label htmlFor="email" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Your Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        style={{
                                            padding: '0.8rem 1rem',
                                            borderRadius: '8px',
                                            background: 'rgba(255,255,255,0.03)',
                                            border: '1px solid var(--border-subtle)',
                                            color: 'var(--text-primary)',
                                            outline: 'none',
                                            transition: 'border-color var(--transition-fast)'
                                        }}
                                        onFocus={(e) => e.target.style.borderColor = 'var(--accent-purple)'}
                                        onBlur={(e) => e.target.style.borderColor = 'var(--border-subtle)'}
                                    />
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label htmlFor="message" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Message</label>
                                <textarea
                                    id="message"
                                    rows={5}
                                    required
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    style={{
                                        padding: '0.8rem 1rem',
                                        borderRadius: '8px',
                                        background: 'rgba(255,255,255,0.03)',
                                        border: '1px solid var(--border-subtle)',
                                        color: 'var(--text-primary)',
                                        outline: 'none',
                                        resize: 'none',
                                        transition: 'border-color var(--transition-fast)'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = 'var(--accent-cyan)'}
                                    onBlur={(e) => e.target.style.borderColor = 'var(--border-subtle)'}
                                ></textarea>
                            </div>

                            <button type="submit" className="btn-primary" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', marginTop: '1rem' }}>
                                Send Message <Send size={18} />
                            </button>
                        </form>
                    </motion.div>

                </div>
            </div>

            <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </section>
    );
};

export default Contact;
