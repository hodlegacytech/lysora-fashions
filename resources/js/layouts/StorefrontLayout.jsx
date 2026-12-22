import Footer from '../components/Footer';
import Header from '../components/Header';
import StorefrontMotion from '../components/StorefrontMotion';

export default function StorefrontLayout({ children }) {
    return (
        <div className="storefront">
            <StorefrontMotion />
            <Header />
            <main className="storefront__main">{children}</main>
            <Footer />
        </div>
    );
}
