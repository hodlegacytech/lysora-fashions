import { Link, router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { BagIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon } from './icons';

const navItems = [
    { label: 'New', href: '/#new' },
    { label: 'Collections', href: '/#collections' },
    { label: 'Shop All', href: '/#shop' },
    { label: 'Sale', href: '/#sale', accent: true },
    { label: 'Our Story', href: '/#story' },
    { label: 'Contact', href: '/#contact' },
];

export default function Header() {
    const { auth } = usePage().props;
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);

    const logout = () => {
        setMenuOpen(false);
        router.post('/logout');
    };

    useEffect(() => {
        document.body.style.overflow = menuOpen || searchOpen ? 'hidden' : '';

        const onKeyDown = (event) => {
            if (event.key === 'Escape') {
                setMenuOpen(false);
                setSearchOpen(false);
            }
        };

        window.addEventListener('keydown', onKeyDown);

        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [menuOpen, searchOpen]);

    return (
        <header className="storefront-header">
            <div className="storefront-header__bar">
                <button
                    type="button"
                    className="storefront-header__menu-btn"
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    {menuOpen ? <CloseIcon /> : <MenuIcon />}
                </button>

                <Link href="/" className="storefront-logo" aria-label="Lysora home">
                    LYSORA
                </Link>

                <div className="storefront-header__actions">
                    {auth?.user ? (
                        <button type="button" className="storefront-header__login" onClick={logout}>
                            Logout
                        </button>
                    ) : (
                        <Link href="/login" className="storefront-header__login">
                            Login
                        </Link>
                    )}
                    <button
                        type="button"
                        className="storefront-icon-btn"
                        aria-label="Search"
                        onClick={() => setSearchOpen(true)}
                    >
                        <SearchIcon />
                    </button>
                    <Link href="/#wishlist" className="storefront-icon-btn" aria-label="Wishlist">
                        <HeartIcon />
                    </Link>
                    <Link href="/#bag" className="storefront-icon-btn" aria-label="Shopping bag">
                        <BagIcon />
                    </Link>
                </div>
            </div>

            <nav className="storefront-nav" aria-label="Primary">
                {navItems.map((item) => (
                    <a
                        key={item.label}
                        href={item.href}
                        className={`storefront-nav__link${item.accent ? ' storefront-nav__link--sale' : ''}`}
                    >
                        {item.label}
                    </a>
                ))}
            </nav>

            {menuOpen && (
                <div className="storefront-drawer">
                    <nav className="storefront-drawer__nav" aria-label="Mobile">
                        {navItems.map((item) => (
                            <a
                                key={item.label}
                                href={item.href}
                                className={`storefront-drawer__link${item.accent ? ' storefront-drawer__link--sale' : ''}`}
                                onClick={() => setMenuOpen(false)}
                            >
                                {item.label}
                            </a>
                        ))}
                        {auth?.user ? (
                            <button type="button" className="storefront-drawer__link" onClick={logout}>
                                Logout
                            </button>
                        ) : (
                            <Link href="/login" className="storefront-drawer__link" onClick={() => setMenuOpen(false)}>
                                Login
                            </Link>
                        )}
                    </nav>
                </div>
            )}

            {searchOpen && (
                <div className="storefront-search" role="dialog" aria-label="Search">
                    <form
                        className="storefront-search__form"
                        onSubmit={(event) => {
                            event.preventDefault();
                            setSearchOpen(false);
                        }}
                    >
                        <SearchIcon />
                        <input type="search" name="q" placeholder="Search Lysora" autoFocus />
                        <button type="button" className="storefront-icon-btn" aria-label="Close search" onClick={() => setSearchOpen(false)}>
                            <CloseIcon />
                        </button>
                    </form>
                </div>
            )}
        </header>
    );
}
