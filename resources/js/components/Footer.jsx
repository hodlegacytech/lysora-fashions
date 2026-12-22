import { Link } from '@inertiajs/react';
import { FaFacebookF, FaInstagram } from 'react-icons/fa';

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
                            <FaFacebookF aria-hidden="true" />
                        </a>
                        <a href="/#instagram" aria-label="Instagram">
                            <FaInstagram aria-hidden="true" />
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
