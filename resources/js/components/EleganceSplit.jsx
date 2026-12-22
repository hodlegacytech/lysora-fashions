import elegancePersonal from '../assets/images/editorial/elegance-personal.jpg';

export default function EleganceSplit() {
    return (
        <section className="elegance-split" aria-label="Elegance is personal">
            <div className="elegance-split__media">
                <img src={elegancePersonal} alt="Woman in a white suit holding a tan handbag on stone steps" />
            </div>
            <div className="elegance-split__copy">
                <h2>Elegance Is Personal.</h2>
                <p>
                    Fashion that celebrates individuality, confidence, and modern femininity. At Lysora, every collection is
                    an invitation to express yourself without limits.
                </p>
                <a href="/#story">Our Story</a>
            </div>
            <p className="elegance-split__handle">@LysoraFashions</p>
        </section>
    );
}
