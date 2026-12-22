import activewear from '../assets/images/gallery/activewear.jpg';
import sunglasses from '../assets/images/gallery/sunglasses.jpg';
import goldProfile from '../assets/images/gallery/gold-profile.jpg';
import bluePortrait from '../assets/images/gallery/blue-portrait.jpg';
import earring from '../assets/images/gallery/earring.jpg';
import goldCuff from '../assets/images/gallery/gold-cuff.jpg';
import whiteDress from '../assets/images/gallery/white-dress.jpg';

function InstagramMark() {
    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3.15" y="3.15" width="17.7" height="17.7" rx="5.1" fill="none" stroke="currentColor" strokeWidth="1.65" />
            <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.65" />
            <circle cx="16.7" cy="7.35" r="1.05" fill="currentColor" />
        </svg>
    );
}

function GalleryTile({ src, alt, feature = false }) {
    return (
        <figure className={feature ? 'social-gallery__tile social-gallery__tile--feature' : 'social-gallery__tile'}>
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
                <GalleryTile src={activewear} alt="Woman in a sage activewear set holding a yoga mat" />
                <div className="social-gallery__stack social-gallery__stack--even">
                    <GalleryTile src={sunglasses} alt="Black sunglasses held against a pale wall" />
                    <GalleryTile src={goldProfile} alt="Woman in profile wearing gold jewelry" />
                </div>
                <GalleryTile
                    feature
                    src={bluePortrait}
                    alt="Woman in dark sunglasses against a blue background"
                />
                <div className="social-gallery__stack social-gallery__stack--offset">
                    <GalleryTile src={earring} alt="Close-up of a gold drop earring" />
                    <GalleryTile src={goldCuff} alt="Woman in a brown top wearing a wide gold cuff" />
                </div>
                <GalleryTile src={whiteDress} alt="Woman in a white dress seated by a window" />
            </div>
        </section>
    );
}
