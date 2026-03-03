import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="section" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            paddingTop: '6rem'
        }}>
            <div className="container">
                <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span style={{
                            display: 'inline-block',
                            padding: '0.5rem 1rem',
                            borderRadius: '9999px',
                            backgroundColor: 'rgba(0, 240, 255, 0.1)',
                            color: 'var(--accent-cyan)',
                            fontWeight: 600,
                            fontSize: '0.875rem',
                            marginBottom: '1.5rem',
                            border: '1px solid rgba(0, 240, 255, 0.2)'
                        }}>
                            Available for new projects
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        style={{
                            fontSize: 'clamp(3rem, 8vw, 5.5rem)',
                            marginBottom: '1.5rem',
                            letterSpacing: '-0.02em',
                            lineHeight: 1.1
                        }}
                    >
                        Crafting Digital <br />
                        <span className="text-gradient">Experiences</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        style={{
                            fontSize: '1.25rem',
                            color: 'var(--text-secondary)',
                            marginBottom: '2.5rem',
                            maxWidth: '600px',
                            margin: '0 auto 2.5rem'
                        }}
                    >
                        I'm a Full-stack Developer building scalable web applications with modern technologies and stunning design.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}
                    >
                        <a href="#projects" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            View Work <ArrowRight size={18} />
                        </a>
                        <a href="/resume.pdf" className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            Resume <Download size={18} />
                        </a>
                    </motion.div>
                </div>

                {/* Floating elements for visual interest */}
                <motion.div
                    animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                        position: 'absolute',
                        top: '20%',
                        right: '10%',
                        width: '100px',
                        height: '100px',
                        borderRadius: '20px',
                        background: 'linear-gradient(135deg, var(--accent-purple), transparent)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        backdropFilter: 'blur(5px)',
                        opacity: 0.2,
                        zIndex: -1,
                        transform: 'rotate(15deg)'
                    }}
                />
                <motion.div
                    animate={{ y: [15, -15, 15], rotate: [0, -10, 0] }}
                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                        position: 'absolute',
                        bottom: '20%',
                        left: '10%',
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, var(--accent-cyan), transparent)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        backdropFilter: 'blur(5px)',
                        opacity: 0.2,
                        zIndex: -1
                    }}
                />
            </div>
        </section>
    );
};

export default Hero;
