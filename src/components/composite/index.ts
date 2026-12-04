// Composite Components
// Note: Astro .astro components are imported directly in .astro pages, not via this barrel file.
// This barrel exports JS/TS components only.
export { Footer } from './Footer';
export { Hero, type HeroProps } from './Hero';
export { ProductCard, type ProductCardProps } from './ProductCard';
export { FeatureCard, type FeatureCardProps } from './FeatureCard';
export { MarketCard, type MarketCardProps } from './MarketCard';
export { CTABar, type CTABarProps } from './CTABar';
export { ProductDetail, type ProductDetailProps } from './ProductDetail';
export { DevCard, type DevCardProps } from './DevCard';
export { QuickstartCard, type QuickstartCardProps } from './QuickstartCard';
export { MachineCard, type MachineCardProps } from './MachineCard';
export { AuthCard, type AuthCardProps } from './AuthCard';
export { CodeTabs } from '../ui/CodeBlock';
