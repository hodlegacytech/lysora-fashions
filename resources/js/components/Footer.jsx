import { Link } from '@inertiajs/react';

const shopLinks = [
    { label: 'New Arrivals', href: '/#new' },
    { label: 'Handbags', href: '/#handbags' },
    { label: 'Accessories', href: '/#accessories' },
    { label: 'Formal Wear', href: '/#formal' },
    { label: 'Shoes', href: '/#shoes' },
    { label: 'Jewelry', href: '/#jewelry' },
    { label: 'Activewear', href: '/#activewear' },
];

const discoverLinks = [
    { label: 'Our Story', href: '/#story' },
    { label: 'All Collections', href: '/#collections' },
    { label: 'Featured Products', href: '/#shop' },
    { label: 'Contact Us', href: '/#contact' },
    { label: 'Blog Post', href: '/#blog' },
];

const careLinks = [
    { label: 'My Account', href: '/login' },
    { label: 'Track Your Order', href: '/#track-order' },
    { label: 'Shipping & Delivery', href: '/#shipping' },
    { label: 'Returns & Exchanges', href: '/#returns' },
    { label: 'FAQs', href: '/#faqs' },
];

function FooterColumn({ title, links }) {
    return (
        <div className="storefront-footer__col">
            <h2>{title}</h2>
            <div className="storefront-footer__links">
                {links.map((item) =>
                    item.href.startsWith('/login') ? (
                        <Link key={item.label} href={item.href}>
                            {item.label}
                        </Link>
                    ) : (
                        <a key={item.label} href={item.href}>
                            {item.label}
                        </a>
                    ),
                )}
            </div>
        </div>
    );
}

export default function Footer() {
    return (
        <footer className="storefront-footer">
            <Link href="/" className="storefront-footer__logo">
                LYSORA
            </Link>

            <div className="storefront-footer__columns">
                <FooterColumn title="Shop" links={shopLinks} />
                <FooterColumn title="Discover" links={discoverLinks} />
                <FooterColumn title="Client Care" links={careLinks} />

                <div className="storefront-footer__col storefront-footer__stay">
                    <h2>Stay In Style</h2>
                    <p>An invitation to discover new collections, exclusive updates, and the world of Lysora.</p>
                    <form
                        className="storefront-footer__form"
                        onSubmit={(event) => event.preventDefault()}
                    >
                        <label className="sr-only" htmlFor="footer-email">
                            Enter Your Email Address
                        </label>
                        <input
                            id="footer-email"
                            type="email"
                            name="email"
                            placeholder="Enter Your Email Address"
                        />
                        <button type="submit" aria-label="Subscribe">
                            <span aria-hidden="true">→</span>
                        </button>
                    </form>
                    <div className="storefront-footer__social">
                        <a href="/#facebook" aria-label="Facebook">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path
                                    fill="currentColor"
                                    d="M14.2 8.2h2.3V5h-2.3c-2.6 0-4.3 1.7-4.3 4.4v1.7H7.5v3.2h2.4V21h3.3v-6.7h2.5l.5-3.2h-3V9.6c0-.9.4-1.4 1-1.4Z"
                                />
                            </svg>
                        </a>
                        <a href="/#instagram" aria-label="Instagram">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <rect x="3" y="3" width="18" height="18" rx="5" fill="currentColor" />
                                <circle cx="12" cy="12" r="4.15" fill="none" stroke="#121212" strokeWidth="1.7" />
                                <circle cx="16.55" cy="7.45" r="1.15" fill="#121212" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>

            <div className="storefront-footer__base">
                <p>© 2026 LYSORA FASHIONS LLC. All Rights Reserved.</p>
                <p>
                    <a href="/#privacy">Privacy Policy</a>
                    <span aria-hidden="true"> | </span>
                    <a href="/#terms">Terms & Conditions</a>
                </p>
            </div>
        </footer>
    );
}
