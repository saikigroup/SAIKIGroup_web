import {JobSeekSubpage} from '@/components/jobseek/JobSeekSubpage';
import {isValidLocale} from '@/lib/i18n';
import {notFound} from 'next/navigation';
export const metadata={title:'JobSeek Studio | Checkout',robots:{index:false,follow:false}};
export default async function Page({params,searchParams}:{params:Promise<{locale:string}>;searchParams:Promise<{plan?:string|string[]}>}){const {locale}=await params;if(!isValidLocale(locale))notFound();const query=await searchParams;const planCode=typeof query.plan==='string'?query.plan:undefined;return <JobSeekSubpage locale={locale} view="checkout" planCode={planCode}/>;}
