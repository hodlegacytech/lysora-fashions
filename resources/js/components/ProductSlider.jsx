import { useEffect, useRef, useState } from 'react';
import siennaHandbag from '../assets/images/products/sienna-handbag.png';
import noirEveningDress from '../assets/images/products/noir-evening-dress.png';
import aureliaEarrings from '../assets/images/products/aurelia-earrings.png';
import vivienneHeels from '../assets/images/products/vivienne-heels.png';

const defaultProducts = [
    {
        name: 'The Sienna Handbag',
        price: '$189.00',
        image: siennaHandbag,
        tone: 'handbag',
    },
    {
        name: 'The Noir Evening Dress',
        price: '$249.00',
        image: noirEveningDress,
        tone: 'dress',
    },
    {
        name: 'The Aurelia Earrings',
        price: '$79.00',
        image: aureliaEarrings,
        tone: 'earrings',
    },
    {
        name: 'The Vivienne Heels',
        price: '$159.00',
        image: vivienneHeels,
        tone: 'heels',
    },
];

function visibleCount() {
    if (typeof window === 'undefined') {
        return 4;
    }

    if (window.innerWidth <= 800) {
        return 1;
    }

    if (window.innerWidth < 1520) {
        return 2;
    }

    return 4;
}

export default function ProductSlider({ products = defaultProducts, label = 'Featured products' }) {
    const slides = [...products, ...products];
    const viewportRef = useRef(null);
    const busyRef = useRef(false);
    const [visible, setVisible] = useState(4);
    const [cardWidth, setCardWidth] = useState(0);
    const [index, setIndex] = useState(0);
    const [animate, setAnimate] = useState(false);
    const maxIndex = Math.max(0, slides.length - visible);
    const canGoPrev = index > 0;
    const canGoNext = index < maxIndex;

    useEffect(() => {
        const update = () => {
            const nextVisible = visibleCount();
            const width = viewportRef.current?.clientWidth ?? 0;
            setVisible(nextVisible);
            setCardWidth(width / nextVisible);
        };

        update();
        window.addEventListener('resize', update);

        return () => window.removeEventListener('resize', update);
    }, []);

    useEffect(() => {
        busyRef.current = false;
        setAnimate(false);
        setIndex((current) => Math.min(current, Math.max(0, slides.length - visible)));
    }, [visible, slides.length]);

    const move = (step) => {
        if (busyRef.current) {
            return;
        }

        const nextIndex = index + step;

        if (nextIndex < 0 || nextIndex > maxIndex) {
            return;
        }

        busyRef.current = true;
        setAnimate(true);
        setIndex(nextIndex);
    };

    const handleTransitionEnd = (event) => {
        if (event.target !== event.currentTarget) {
            return;
        }

        busyRef.current = false;
    };

    return (
        <section className="product-slider" aria-label={label}>
            <div className="product-slider__viewport" ref={viewportRef}>
                <div
                    className={`product-slider__track${animate ? ' is-animated' : ''}`}
                    style={{ transform: `translateX(-${index * cardWidth}px)` }}
                    onTransitionEnd={handleTransitionEnd}
                >
                    {slides.map((product, slideIndex) => (
                        <article
                            className={`product-slider__card product-slider__card--${product.tone}`}
                            key={`${product.name}-${slideIndex}`}
                            style={cardWidth ? { flexBasis: `${cardWidth}px`, width: `${cardWidth}px` } : undefined}
                            {...(slideIndex < products.length
                                ? {
                                      'data-aos': 'fade',
                                      'data-aos-delay': String(slideIndex * 150),
                                  }
                                : {})}
                        >
                            <img src={product.image} alt={product.name} />
                            <div className="product-slider__meta">
                                <h2>{product.name}</h2>
                                <p>{product.price}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
            {canGoPrev && (
                <button className="product-slider__nav product-slider__prev" type="button" onClick={() => move(-1)} aria-label="Previous products">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M10 3.2 5 8l5 4.8" />
                    </svg>
                </button>
            )}
            {canGoNext && (
                <button className="product-slider__nav product-slider__next" type="button" onClick={() => move(1)} aria-label="Next products">
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M6 3.2 11 8 6 12.8" />
                    </svg>
                </button>
            )}
        </section>
    );
}
