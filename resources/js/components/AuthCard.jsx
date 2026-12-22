export default function AuthCard({ eyebrow, title, copy, children }) {
    return (
        <section className="storefront-auth">
            <div className="storefront-auth__card">
                <p className="storefront-auth__eyebrow">{eyebrow}</p>
                <h1>{title}</h1>
                {copy && <p className="storefront-auth__copy">{copy}</p>}
                {children}
            </div>
        </section>
    );
}
