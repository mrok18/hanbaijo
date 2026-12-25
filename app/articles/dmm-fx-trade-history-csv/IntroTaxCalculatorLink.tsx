'use client';

import Link from 'next/link';

const calculatorPath = '/tools/fx-tax-calculator';

function recordIntroClick() {
  const hostname = window.location.hostname;
  if (hostname !== 'hanbaijo.com' && hostname !== 'www.hanbaijo.com') return;
  if (window['ga-disable-G-J7HHCQK42T'] === true) return;

  try {
    window.gtag?.('event', 'dmm_fx_tax_calculator_intro_click', {
      link_url: calculatorPath,
      placement: 'article_intro',
      transport_type: 'beacon',
    });
  } catch {
    // Keep the link usable if analytics fails.
  }
}

export default function IntroTaxCalculatorLink() {
  return (
    <Link href={calculatorPath} onClick={recordIntroClick}>
      年間損益から税額の目安を計算
    </Link>
  );
}
