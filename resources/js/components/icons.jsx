import { HiOutlineHeart, HiOutlineSearch, HiOutlineShoppingBag } from 'react-icons/hi';

export function SearchIcon() {
    return <HiOutlineSearch aria-hidden="true" className="storefront-icon" strokeWidth={1.5} />;
}

export function HeartIcon() {
    return <HiOutlineHeart aria-hidden="true" className="storefront-icon" strokeWidth={1.5} />;
}

export function BagIcon() {
    return <HiOutlineShoppingBag aria-hidden="true" className="storefront-icon" strokeWidth={1.5} />;
}

export function MenuIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="storefront-icon">
            <path d="M4.5 7.5h15M4.5 12h15M4.5 16.5h15" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
    );
}

export function CloseIcon() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="storefront-icon">
            <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
    );
}
