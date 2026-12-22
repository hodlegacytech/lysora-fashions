import elegancePersonal from '../assets/images/editorial/elegance-personal.jpg';

export default function EleganceSplit() {
    return (
        <section className="elegance-split" aria-label="Elegance is personal">
            <div className="elegance-split__media" data-aos="fade-up">
                <img src={elegancePersonal} alt="Woman in a white suit holding a tan handbag on stone steps" />
            </div>
            <div className="elegance-split__copy">
                <h2 data-aos="fade-up" data-aos-delay="150">Elegance Is Personal.</h2>
                <p data-aos="fade-up" data-aos-delay="300">
                    Fashion that celebrates individuality, confidence, and modern femininity. At Lysora, every collection is
                    an invitation to express yourself without limits.
                </p>
                <a className="btn-hover" href="/#story" data-aos="fade-up" data-aos-delay="450">Our Story</a>
            </div>
            <p className="elegance-split__handle" data-aos="fade" data-aos-delay="550">@LysoraFashions</p>
        </section>
    );
}
