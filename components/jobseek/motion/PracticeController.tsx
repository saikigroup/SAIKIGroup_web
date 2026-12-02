'use client';
import {useEffect} from 'react';
import type {Locale} from '@/lib/i18n';
import {initializePracticeOnly} from './native';
export function PracticeController({locale}:{locale:Locale}){useEffect(()=>{const root=document.getElementById('jobseek-landing');if(root)return initializePracticeOnly(root,locale);},[locale]);return null;}
