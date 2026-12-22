import iconicBanner from '../assets/images/editorial/inherently-iconic.png';

export default function IconicBanner() {
    return (
        <section className="iconic-banner" aria-label="Inherently iconic">
            <div className="iconic-banner__frame" data-aos="fade-up">
                <img src={iconicBanner} alt="Woman in a beige suit seated on a gold disc" />
                <h2 className="iconic-banner__title" data-aos="fade" data-aos-delay="200">
                    Inherently Iconic.
                </h2>
                <a className="iconic-banner__cta btn-hover" href="/#shop" data-aos="fade" data-aos-delay="350">
                    Discover More
                </a>
            </div>
        </section>
    );
}
