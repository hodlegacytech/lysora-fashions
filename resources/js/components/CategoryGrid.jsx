import handbags from '../assets/images/categories/handbags.png';
import accessories from '../assets/images/categories/accessories.png';
import formalWear from '../assets/images/categories/formal-wear.png';
import shoes from '../assets/images/categories/shoes.png';
import jewelry from '../assets/images/categories/jewelry.png';
import activewear from '../assets/images/categories/activewear.png';

const categories = [
    { href: '/#handbags', image: handbags, label: 'Handbags', alt: 'Cream handbag', light: false },
    { href: '/#accessories', image: accessories, label: 'Accessories', alt: 'Patterned silk scarf', light: false },
    { href: '/#formal-wear', image: formalWear, label: 'Formal Wear', alt: 'Formal draped dress', light: true },
    { href: '/#shoes', image: shoes, label: 'Shoes', alt: 'Burgundy heels', light: false },
    { href: '/#jewelry', image: jewelry, label: 'Jewelry', alt: 'Gold hoop earrings', light: false },
    { href: '/#activewear', image: activewear, label: 'Activewear', alt: 'Activewear set', light: true },
];

export default function CategoryGrid() {
    return (
        <section className="category-grid" aria-label="Shop by category">
            {categories.map((category, index) => (
                <a
                    key={category.label}
                    className={`category-grid__tile${category.light ? ' category-grid__tile--light' : ''}`}
                    href={category.href}
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                >
                    <img src={category.image} alt={category.alt} />
                    <span className="category-grid__label">{category.label}</span>
                </a>
            ))}
        </section>
    );
}
