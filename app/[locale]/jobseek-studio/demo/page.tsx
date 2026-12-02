import {JobSeekSubpage} from '@/components/jobseek/JobSeekSubpage';
import {isValidLocale} from '@/lib/i18n';
import {notFound} from 'next/navigation';
export const metadata={title:'JobSeek Studio | Practice Lab'};
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isValidLocale(locale))notFound();return <JobSeekSubpage locale={locale} view="demo" />;}
