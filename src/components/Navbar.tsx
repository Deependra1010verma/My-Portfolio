import { useState } from 'react';
import { Menu, X, Github, Linkedin } from 'lucide-react';

const Navbar = ({ scrollY }: { scrollY: number }) => {
    const [isOpen, setIsOpen] = useState(false);
    const isScrolled = scrollY > 50;

    return (
        <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-panel border-b-0' : 'bg-transparent'}`} style={{ padding: isScrolled ? '1rem 0' : '1.5rem 0', borderBottom: isScrolled ? 'none' : '1px solid transparent' }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <a href="#" className="logo" style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'var(--font-display)' }}>
                    <span className="text-gradient">Portfolio.</span>
                </a>

                {/* Desktop Nav */}
                <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-nav">
                    <a href="#about" className="nav-link">About</a>
                    <a href="#projects" className="nav-link">Projects</a>
                    <a href="#contact" className="nav-link">Contact</a>
                </nav>

                {/* Socials & Actions */}
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }} className="desktop-socials">
                    <a href="https://github.com" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }}><Github size={20} /></a>
                    <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)' }}><Linkedin size={20} /></a>
                    <button className="btn-primary" style={{ padding: '0.5rem 1.5rem', fontSize: '0.9rem' }}>Resume</button>
                </div>

                {/* Mobile Toggle */}
                <button className="mobile-toggle" style={{ display: 'none', color: 'var(--text-primary)' }} onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            <style>{`
        @media (max-width: 768px) {
          .desktop-nav, .desktop-socials { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
        </header>
    );
};

export default Navbar;
