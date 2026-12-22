import formalWear from '../assets/images/editorial/formal-wear.png';
import accessories from '../assets/images/editorial/accessories.png';

const panels = [
    {
        href: '/#formal-wear',
        image: formalWear,
        label: 'Shop Formal Wear',
        alt: 'Formal evening gown',
    },
    {
        href: '/#accessories',
        image: accessories,
        label: 'Shop Accessories',
        alt: 'Sunglasses on a stone block',
    },
];

export default function CategorySplit() {
    return (
        <section className="category-split" aria-label="Featured categories">
            {panels.map((panel, index) => (
                <a
                    key={panel.label}
                    className="category-split__panel"
                    href={panel.href}
                    data-aos="fade-up"
                    data-aos-delay={index * 150}
                >
                    <img src={panel.image} alt={panel.alt} />
                    <span className="category-split__cta btn-hover">{panel.label}</span>
                </a>
            ))}
        </section>
    );
}
