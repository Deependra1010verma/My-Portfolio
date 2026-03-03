const Footer = () => {
    return (
        <footer style={{ borderTop: '1px solid var(--border-subtle)', padding: '3rem 0', marginTop: '4rem', background: 'var(--bg-secondary)' }}>
            <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)' }}>
                    <span className="text-gradient">Portfolio.</span>
                </h2>
                <p style={{ color: 'var(--text-secondary)', textAlign: 'center', maxWidth: '400px' }}>
                    Building digital experiences that combine stunning design with flawless engineering.
                </p>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '1rem' }}>
                    &copy; {new Date().getFullYear()} Deependra Verma. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
