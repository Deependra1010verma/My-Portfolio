import { motion } from 'framer-motion';
import { Code2, Layout, Database, Terminal } from 'lucide-react';

const skills = [
    { icon: <Layout size={24} />, title: 'Frontend Development', desc: 'React, Next.js, Vue, Tailwind CSS' },
    { icon: <Database size={24} />, title: 'Backend Engineering', desc: 'Node.js, Express, PostgreSQL, MongoDB' },
    { icon: <Code2 size={24} />, title: 'API Design', desc: 'RESTful architectures, GraphQL, tRPC' },
    { icon: <Terminal size={24} />, title: 'DevOps & Tooling', desc: 'Git, Docker, CI/CD, AWS, Vercel' },
];

const About = () => {
    return (
        <section id="about" className="section" style={{ background: 'var(--bg-secondary)', zIndex: 1 }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>
                        About <span className="text-gradient">Me</span>
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', textAlign: 'center', maxWidth: '700px', margin: '0 auto 4rem', fontSize: '1.1rem' }}>
                        I am a passionate software engineer with a strong focus on creating high-performance, accessible, and beautifully designed digital products. From conceptualization to deployment, I enjoy every step of the development process.I have build many websites.
                    </p>
                </motion.div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2rem'
                }}>
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className="glass-panel"
                            style={{ padding: '2rem', transition: 'transform var(--transition-normal)' }}
                            onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-5px)')}
                            onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
                        >
                            <div style={{
                                color: 'var(--accent-cyan)',
                                marginBottom: '1rem',
                                backgroundColor: 'rgba(0, 240, 255, 0.1)',
                                width: '50px',
                                height: '50px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                borderRadius: '12px'
                            }}>
                                {skill.icon}
                            </div>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{skill.title}</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{skill.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default About;
