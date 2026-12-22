import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Bricolage_Grotesque, Caveat } from 'next/font/google';
import { Navigation } from '@/components/navigation/Navigation';
import { Footer } from '@/components/layout/Footer';
import { site } from '@/data/site';
import { THEME } from '@/data/theme';
import { Scribble } from '@/components/sketch/Scribble';
import './globals.css';
const sans = localFont({src:'../public/fonts/Manrope.ttf',variable:'--font-sans',display:'swap'});
const serif = localFont({src:'../public/fonts/InstrumentSerif-Italic.ttf',variable:'--font-serif',display:'swap',weight:'400',style:'italic'});
const display = Bricolage_Grotesque({subsets:['latin'],variable:'--font-bricolage',display:'swap',axes:['opsz','wdth']});
const hand = Caveat({subsets:['latin'],variable:'--font-caveat',display:'swap'});
export const metadata: Metadata = {title:{default:`Althafar Ali — ${site.role}`,template:'%s | Althafar Ali'},description:site.description,openGraph:{type:'website',siteName:'Althafar Ali',title:`Althafar Ali — ${site.role}`,description:site.description},twitter:{card:'summary_large_image',title:`Althafar Ali — ${site.role}`,description:site.description},...(site.url ? {metadataBase:new URL(site.url)} : {}),robots:site.url ? {index:true,follow:true} : {index:false,follow:false}};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en" data-theme={THEME} className={`${sans.variable} ${serif.variable} ${display.variable} ${hand.variable}`}><body><a className="skip-link" href="#main">Skip to content</a><Navigation/>{children}<Footer/><Scribble/></body></html>;
}
