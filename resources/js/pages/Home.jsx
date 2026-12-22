import { Head } from '@inertiajs/react';
import CategoryGrid from '../components/CategoryGrid';
import CategorySplit from '../components/CategorySplit';
import EleganceSplit from '../components/EleganceSplit';
import HeroSlider from '../components/HeroSlider';
import IconicBanner from '../components/IconicBanner';
import ProductSlider from '../components/ProductSlider';
import SocialGallery from '../components/SocialGallery';
import StorefrontLayout from '../layouts/StorefrontLayout';
import soleneSunglasses from '../assets/images/products/solene-sunglasses.png';
import celesteCuff from '../assets/images/products/celeste-cuff.png';
import museActiveSet from '../assets/images/products/muse-active-set.png';
import valentinaGown from '../assets/images/products/valentina-gown.png';

const lookbookProducts = [
    {
        name: 'The Solene Sunglasses',
        price: '$95.00',
        image: soleneSunglasses,
        tone: 'sunglasses',
    },
    {
        name: 'The Celeste Cuff',
        price: '$89.00',
        image: celesteCuff,
        tone: 'cuff',
    },
    {
        name: 'The Muse Active Set',
        price: '$159.00',
        image: museActiveSet,
        tone: 'active',
    },
    {
        name: 'The Valentina Gown',
        price: '$289.00',
        image: valentinaGown,
        tone: 'gown',
    },
];

export default function Home() {
    return (
        <>
            <Head title="Home" />
            <HeroSlider />
            <ProductSlider />
            <CategorySplit />
            <CategoryGrid />
            <IconicBanner />
            <ProductSlider products={lookbookProducts} label="Lookbook products" />
            <EleganceSplit />
            <SocialGallery />
        </>
    );
}

Home.layout = StorefrontLayout;
