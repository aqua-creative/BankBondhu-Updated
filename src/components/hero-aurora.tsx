import { createRoot } from 'react-dom/client';
import { AuroraBackground } from '@/components/ui/aurora-background';

export function mountSiteAurora(container: Element) {
  const host = container.querySelector('#site-aurora');
  if (!host) throw new Error('The site Aurora mount point is missing.');
  const root = createRoot(host);
  root.render(<AuroraBackground className="site-aurora" showRadialGradient={false} aria-hidden="true">{null}</AuroraBackground>);
  return () => root.unmount();
}

export function mountHeroAurora(container: Element) {
  const host = container.querySelector('[data-hero-aurora]');
  if (!host) return () => {};
  const root = createRoot(host);
  root.render(<AuroraBackground className="bankbondhu-aurora" aria-hidden="true">{null}</AuroraBackground>);
  return () => root.unmount();
}
