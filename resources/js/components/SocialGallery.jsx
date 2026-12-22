import activewear from '../assets/images/gallery/activewear.png';
import sunglasses from '../assets/images/gallery/sunglasses.png';
import goldProfile from '../assets/images/gallery/gold-profile.png';
import bluePortrait from '../assets/images/gallery/blue-portrait.png';
import earring from '../assets/images/gallery/earring.png';
import goldCuff from '../assets/images/gallery/gold-cuff.png';
import whiteDress from '../assets/images/gallery/white-dress.png';

function InstagramMark() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3.15" y="3.15" width="17.7" height="17.7" rx="5.1" fill="none" stroke="currentColor" strokeWidth="1.65" />
            <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.65" />
            <circle cx="16.7" cy="7.35" r="1.05" fill="currentColor" />
        </svg>
    );
}

function GalleryTile({ src, alt, feature = false, delay = 0 }) {
    return (
        <figure
            className={feature ? 'social-gallery__tile social-gallery__tile--feature' : 'social-gallery__tile'}
            data-aos="fade-up"
            data-aos-delay={delay}
        >
            <img src={src} alt={alt} />
            <span className="social-gallery__mark">
                <InstagramMark />
            </span>
        </figure>
    );
}

export default function SocialGallery() {
    return (
        <section className="social-gallery" aria-label="Lysora gallery">
            <div className="social-gallery__grid">
                <GalleryTile src={activewear} alt="Woman in a sage activewear set holding a yoga mat" delay={0} />
                <div className="social-gallery__stack social-gallery__stack--even">
                    <GalleryTile src={sunglasses} alt="Black sunglasses held against a pale wall" delay={100} />
                    <GalleryTile src={goldProfile} alt="Woman in profile wearing gold jewelry" delay={200} />
                </div>
                <GalleryTile
                    feature
                    src={bluePortrait}
                    alt="Woman in dark sunglasses against a blue background"
                    delay={300}
                />
                <div className="social-gallery__stack social-gallery__stack--offset">
                    <GalleryTile src={earring} alt="Close-up of a gold drop earring" delay={400} />
                    <GalleryTile src={goldCuff} alt="Woman in a brown top wearing a wide gold cuff" delay={500} />
                </div>
                <GalleryTile src={whiteDress} alt="Woman in a white dress seated by a window" delay={600} />
            </div>
        </section>
    );
}
