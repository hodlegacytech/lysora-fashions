import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import heroBg from '../assets/images/hero-bg.png';
import heroBg2 from '../assets/images/hero-bg-2.jpg';
import heroBg3 from '../assets/images/hero-bg-3.jpg';
import heroBg4 from '../assets/images/hero-bg-4.jpg';
import heroBg5 from '../assets/images/hero-bg-5.jpg';

const HANDLE_RATIO = 134 / 1080;
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

function paintHeroCtas(slider) {
    if (!slider) {
        return;
    }

    slider.querySelectorAll('.hero-slider__cta').forEach((cta) => {
        const label = cta.textContent.trim().toUpperCase();
        const width = 157;
        const height = 47;
        const scale = window.devicePixelRatio || 1;
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');

        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(height * scale);
        context.setTransform(scale, 0, 0, scale, 0, 0);
        context.fillStyle = '#f8f3e9';
        context.fillRect(0, 0, width, height);
        context.fillStyle = '#454545';
        context.font = '500 11px "Josefin Sans", sans-serif';
        context.letterSpacing = '0.65px';
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.fillText(label, width / 2 + 0.5, height / 2 + 2.1);
        cta.style.backgroundImage = `url("${canvas.toDataURL('image/png')}")`;
        cta.classList.add('is-painted');
    });
}

function layoutHeroImages(slider) {
    const frame = slider.getBoundingClientRect();
    const nav = document.querySelector('.storefront-nav');
    const header = document.querySelector('.storefront-header');
    const anchor = nav && getComputedStyle(nav).display !== 'none' ? nav : header;

    if (!anchor || frame.width === 0 || frame.height === 0) {
        return;
    }

    const gap = Math.max(24, Math.round(frame.height * 0.035));
    const targetHandleY = anchor.getBoundingClientRect().bottom + gap;

    slider.querySelectorAll('.hero-slider__image').forEach((image) => {
        if (!image.naturalWidth || !image.naturalHeight) {
            return;
        }

        const coverScale = Math.max(
            frame.width / image.naturalWidth,
            frame.height / image.naturalHeight,
        );

        if (image.dataset.layout !== 'handbag') {
            const renderedWidth = image.naturalWidth * coverScale;
            const renderedHeight = image.naturalHeight * coverScale;

            image.style.width = `${renderedWidth}px`;
            image.style.height = `${renderedHeight}px`;
            image.style.left = `${(frame.width - renderedWidth) / 2}px`;
            image.style.top = `${(frame.height - renderedHeight) / 2}px`;
            return;
        }

        const handleY = image.naturalHeight * HANDLE_RATIO;
        const scale = Math.max(coverScale, targetHandleY / handleY);
        const renderedWidth = image.naturalWidth * scale;
        const renderedHeight = image.naturalHeight * scale;
        let top = targetHandleY - handleY * scale;

        if (top > 0) {
            top = 0;
        }

        if (top + renderedHeight < frame.height) {
            top = frame.height - renderedHeight;
        }

        image.style.width = `${renderedWidth}px`;
        image.style.height = `${renderedHeight}px`;
        image.style.left = `${(frame.width - renderedWidth) / 2}px`;
        image.style.top = `${top}px`;
    });
}

const slides = [
    {
        image: heroBg,
        layout: 'handbag',
        caption: 'Carry the extraordinary',
        cta: 'Shop Handbags',
        href: '/#shop',
    },
    {
        image: heroBg2,
        caption: 'Carry the extraordinary',
        cta: 'Shop Handbags',
        href: '/#shop',
    },
    {
        image: heroBg3,
        caption: 'Carry the extraordinary',
        cta: 'Shop Handbags',
        href: '/#shop',
    },
    {
        image: heroBg4,
        caption: 'Carry the extraordinary',
        cta: 'Shop Handbags',
        href: '/#shop',
    },
    {
        image: heroBg5,
        caption: 'Carry the extraordinary',
        cta: 'Shop Handbags',
        href: '/#shop',
    },
];

export default function HeroSlider() {
    const sliderRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const timer = window.setInterval(() => {
            setActiveIndex((current) => (current + 1) % slides.length);
        }, 5000);

        return () => window.clearInterval(timer);
    }, []);

    useIsomorphicLayoutEffect(() => {
        const slider = sliderRef.current;

        if (!slider) {
            return undefined;
        }

        const updateLayout = () => layoutHeroImages(slider);
        const images = [...slider.querySelectorAll('.hero-slider__image')];

        updateLayout();
        images.forEach((image) => image.addEventListener('load', updateLayout));
        window.addEventListener('resize', updateLayout);

        const observer = new ResizeObserver(updateLayout);
        observer.observe(slider);

        let cancelled = false;
        const paint = () => {
            if (!cancelled) {
                paintHeroCtas(slider);
            }
        };

        if (document.fonts?.load) {
            document.fonts.load('500 11px "Josefin Sans"').then(paint).catch(paint);
        } else if (document.fonts?.ready) {
            document.fonts.ready.then(paint);
        } else {
            paint();
        }

        return () => {
            cancelled = true;
            images.forEach((image) => image.removeEventListener('load', updateLayout));
            window.removeEventListener('resize', updateLayout);
            observer.disconnect();
        };
    }, []);

    return (
        <section ref={sliderRef} className="hero-slider" aria-roledescription="carousel" aria-label="Featured collections">
            {slides.map((slide, index) => (
                <article
                    key={`${slide.caption}-${index}`}
                    className={`hero-slider__slide${index === activeIndex ? ' is-active' : ''}`}
                    aria-hidden={index !== activeIndex}
                >
                    <img
                        src={slide.image}
                        alt=""
                        className="hero-slider__image"
                        data-layout={slide.layout}
                    />
                    <div className="hero-slider__shade" aria-hidden="true" />
                    <div className="hero-slider__content">
                        <p className="hero-slider__caption">{slide.caption}</p>
                        <a href={slide.href} className="hero-slider__cta btn-hover">
                            {slide.cta}
                        </a>
                    </div>
                </article>
            ))}

            <div className="hero-slider__dots" role="tablist" aria-label="Slide navigation">
                {slides.map((slide, index) => (
                    <button
                        key={`dot-${index}`}
                        type="button"
                        role="tab"
                        aria-label={`Show slide ${index + 1}`}
                        aria-selected={index === activeIndex}
                        className={`hero-slider__dot${index === activeIndex ? ' is-active' : ''}`}
                        onClick={() => setActiveIndex(index)}
                    />
                ))}
            </div>
        </section>
    );
}
