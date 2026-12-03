
'use client';
import {Settings} from '../flux-ui/Settings';
import type {Lang} from './useLanguage';
import type {Theme} from './ThemeToggle';
export default function SettingsSheet({lang,toggleLanguage,theme,selectTheme,onClose}:{lang:Lang;toggleLanguage:()=>void;theme:Theme;selectTheme:(theme:Theme)=>void;onClose:()=>void}){
 return <Settings app="bubble" language={lang} onLanguage={value=>{if(value!==lang)toggleLanguage();}} theme={theme} onTheme={selectTheme} onClose={onClose} description={lang==='zh'?'每日更新的 AI 市场研究，仅供教育与参考，不构成投资建议。':'Daily AI market research for education, not investment advice.'}/>;
}
