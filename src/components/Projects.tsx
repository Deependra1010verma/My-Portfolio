import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
    {
        title: 'E-Commerce Platform',
        desc: 'A full-stack e-commerce solution with Next.js, Stripe, and a custom CMS.',
        tech: ['Next.js', 'TypeScript', 'Tailwind', 'Stripe'],
        github: '#',
        demo: '#',
        image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80',
    },
    {
        title: 'AI Chat Application',
        desc: 'Real-time chat interface powered by OpenAI with personalized context memory.',
        tech: ['React', 'Node.js', 'Socket.io', 'OpenAI'],
        github: '#',
        demo: '#',
        image: 'https://images.unsplash.com/photo-1593642532744-d377ab507dc8?auto=format&fit=crop&w=800&q=80',
    },
    {
        title: 'DeFi Dashboard',
        desc: 'Cryptocurrency portfolio tracker with live market data and responsive charts.',
        tech: ['Vue', 'D3.js', 'Firebase', 'Web3'],
        github: '#',
        demo: '#',
        image: 'https://images.unsplash.com/photo-1639762681485-074b7f4ecdf4?auto=format&fit=crop&w=800&q=80',
    }
];

const Projects = () => {
    return (
        <section id="projects" className="section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>
                        Featured <span className="text-gradient">Projects</span>
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', textAlign: 'center', maxWidth: '600px', margin: '0 auto 4rem', fontSize: '1.1rem' }}>
                        A selection of my recent work. Explore to see how I solve complex problems with elegant solutions.
                    </p>
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem' }}>
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
                        >
                            <div className="glass-panel" style={{
                                overflow: 'hidden',
                                flexGrow: 1,
                                display: 'flex',
                                flexDirection: 'column',
                                transition: 'transform var(--transition-normal)'
                            }}
                                onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-5px)')}
                                onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}>

                                <div style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
                                    <div style={{
                                        position: 'absolute', inset: 0,
                                        background: 'linear-gradient(to bottom, transparent, var(--bg-primary))',
                                        opacity: 0.6,
                                        zIndex: 1
                                    }}></div>
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform var(--transition-slow)' }}
                                        onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
                                        onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                                    />
                                </div>

                                <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                                    <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{project.title}</h3>
                                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', flexGrow: 1 }}>{project.desc}</p>

                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                                        {project.tech.map((t, i) => (
                                            <span key={i} style={{
                                                fontSize: '0.8rem',
                                                padding: '0.25rem 0.75rem',
                                                borderRadius: '999px',
                                                backgroundColor: 'rgba(255,255,255,0.05)',
                                                border: '1px solid var(--border-subtle)',
                                                color: 'var(--text-secondary)'
                                            }}>
                                                {t}
                                            </span>
                                        ))}
                                    </div>

                                    <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
                                        <a href={project.github} className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <Github size={18} /> Code
                                        </a>
                                        <a href={project.demo} className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <ExternalLink size={18} /> Live Demo
                                        </a>
                                    </div>
                                </div>

                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
