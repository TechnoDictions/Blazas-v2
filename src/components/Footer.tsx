import Link from 'next/link';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer style={{
            borderTop: '1px solid var(--border)',
            padding: '2rem 1.5rem',
            backgroundColor: 'var(--background)',
            color: 'var(--muted-foreground)'
        }}>
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '1rem'
            }}>
                <div>
                    <p style={{ margin: 0, fontSize: '0.875rem' }}>
                        &copy; {currentYear} Blazas. All rights reserved.
                    </p>
                </div>

                <nav style={{
                    display: 'flex',
                    gap: '1.5rem',
                    fontSize: '0.875rem'
                }}>
                    <Link href="/privacy-policy" style={{ transition: 'color 0.2s' }} className="footer-link">
                        Privacy Policy
                    </Link>
                    <Link href="/disclaimer" style={{ transition: 'color 0.2s' }} className="footer-link">
                        Disclaimer
                    </Link>
                    <Link href="/terms-and-conditions" style={{ transition: 'color 0.2s' }} className="footer-link">
                        Terms & Conditions
                    </Link>
                    <style>{`
            .footer-link:hover { color: var(--foreground) !important; }
          `}</style>
                </nav>
            </div>
        </footer>
    );
}
