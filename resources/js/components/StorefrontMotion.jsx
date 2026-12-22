import { useEffect } from 'react';

export default function StorefrontMotion() {
    useEffect(() => {
        let aos;
        let cancelled = false;

        const refresh = () => {
            aos?.refresh();
        };

        import('aos').then((module) => {
            if (cancelled) {
                return;
            }

            aos = module.default;
            aos.init({
                duration: 900,
                easing: 'ease-out-cubic',
                once: true,
                offset: 24,
                disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
            });

            window.addEventListener('load', refresh);
            window.addEventListener('resize', refresh);
            window.requestAnimationFrame(refresh);
        });

        return () => {
            cancelled = true;
            window.removeEventListener('load', refresh);
            window.removeEventListener('resize', refresh);
        };
    }, []);

    return null;
}
