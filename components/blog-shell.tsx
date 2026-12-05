'use client';

import type { ReactNode } from 'react';
import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';
import { FloatingWhatsAppButton } from './floating-whatsapp';
import { useLanguage } from './language-provider';
import { enquiryMessage, enquiryUrl } from '@/lib/business';

export function BlogShell({ children }: { children: ReactNode }) {
  const { t } = useLanguage();
  const enquire = (subject: string) => window.location.assign(enquiryUrl(t(enquiryMessage, { subject: t(subject) })));
  return <>
    <SiteHeader onEnquire={enquire} blogPage/>
    <main id="main" className="blog-page">{children}</main>
    <SiteFooter onEnquire={enquire}/>
    <FloatingWhatsAppButton onClick={() => enquire('a water filter for my home')}/>
  </>;
}
