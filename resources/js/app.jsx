import '../css/app.css';
import 'aos/dist/aos.css';
import { createInertiaApp } from '@inertiajs/react';

createInertiaApp({
    title: (title) => (title ? `${title} · Lysora` : 'Lysora'),
});
