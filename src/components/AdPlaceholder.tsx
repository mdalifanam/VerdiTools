import {SITE_CONFIG} from '../lib/site';

interface AdPlaceholderProps {
  slotId: string;
  format?: 'horizontal' | 'rectangle' | 'in-article';
  className?: string;
}

/**
 * Reusable AdSense placement container.
 * Remains completely disabled (renders nothing) while SITE_CONFIG.adsEnabled is false
 * so no fake advertisements or empty boxes appear before approval and configuration.
 */
export function AdPlaceholder({
  slotId,
  format = 'horizontal',
  className = '',
}: AdPlaceholderProps) {
  if (!SITE_CONFIG.adsEnabled || !SITE_CONFIG.adsenseClientId) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      data-ad-slot={slotId}
      data-ad-format={format}
      className={`w-full overflow-hidden ${className}`}
    />
  );
}
