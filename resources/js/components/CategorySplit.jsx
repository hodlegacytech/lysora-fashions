import formalWear from '../assets/images/editorial/formal-wear.jpg';
import accessories from '../assets/images/editorial/accessories.jpg';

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
            {panels.map((panel) => (
                <a key={panel.label} className="category-split__panel" href={panel.href}>
                    <img src={panel.image} alt={panel.alt} />
                    <span className="category-split__cta">{panel.label}</span>
                </a>
            ))}
        </section>
    );
}
