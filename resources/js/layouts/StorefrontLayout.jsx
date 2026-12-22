import Footer from '../components/Footer';
import Header from '../components/Header';

export default function StorefrontLayout({ children }) {
    return (
        <div className="storefront">
            <Header />
            <main className="storefront__main">{children}</main>
            <Footer />
        </div>
    );
}
