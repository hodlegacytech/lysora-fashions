import Footer from '../components/Footer';
import Header from '../components/Header';
import StorefrontMotion from '../components/StorefrontMotion';

export default function StorefrontLayout({ children, tone = 'default' }) {
    return (
        <div className={`storefront${tone === 'auth' ? ' storefront--auth' : ''}`}>
            <StorefrontMotion />
            <Header />
            <main className="storefront__main">{children}</main>
            <Footer />
        </div>
    );
}

export function AuthLayout({ children }) {
    return <StorefrontLayout tone="auth">{children}</StorefrontLayout>;
}
