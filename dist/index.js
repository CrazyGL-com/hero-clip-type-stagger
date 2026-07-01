import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroAnimationFrame, useHeroReady } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';
const W = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };
function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
function ClipTypeStaggerHero(props) {
    const { rootRef, reducedMotion, heading = 'set in motion', trigger = 'loop', perLetterDur = 700, stagger = 50, loopAfter = 3.5, textColor = '#ffffff', fontSize = 110, headingFontFamily = 'Inter', headingFontWeight = '800', transparentBackground = false, bgColor = '#0a0c14', } = props;
    useHeroReady(props);
    const weight = W[String(headingFontWeight)] ?? '800';
    React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit')
        return; try {
        loadGoogleFont(headingFontFamily, { weights: ['400', '500', '600', '700', '800', '900'] });
    }
    catch { /* */ } }, [headingFontFamily]);
    const letters = React.useMemo(() => Array.from(String(heading || '')), [heading]);
    const refs = React.useRef([]);
    const t = React.useRef(0);
    React.useEffect(() => { t.current = 0; }, [trigger, heading]);
    useHeroAnimationFrame(rootRef, ({ delta }) => {
        if (reducedMotion) {
            for (const el of refs.current)
                if (el) {
                    el.style.clipPath = 'inset(0)';
                    el.style.transform = 'translateY(0)';
                }
            return;
        }
        const dur = Math.max(0.2, perLetterDur / 1000);
        const stg = Math.max(0, stagger / 1000);
        const N = letters.length;
        const totalIntro = dur + stg * Math.max(0, N - 1);
        // `globalT` is the choreography clock in seconds.
        let globalT = 0;
        if (trigger === 'loop') {
            t.current += delta;
            const cycle = totalIntro + Math.max(0, loopAfter);
            globalT = loopAfter > 0 ? (t.current % cycle) : Math.min(totalIntro, t.current);
        }
        else {
            t.current += delta;
            globalT = Math.min(totalIntro, t.current);
        }
        for (let i = 0; i < N; i++) {
            const el = refs.current[i];
            if (!el)
                continue;
            const local = easeOutCubic(Math.max(0, Math.min(1, (globalT - i * stg) / dur)));
            el.style.clipPath = `inset(0 0 ${(1 - local) * 100}% 0)`;
            el.style.transform = `translateY(${(1 - local) * 30}%)`;
        }
    });
    const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", system-ui` : 'system-ui';
    return (_jsxs(_Fragment, { children: [_jsx("crazygl-stage", { style: { background: transparentBackground ? 'transparent' : bgColor } }), _jsx("crazygl-content", { children: _jsx("div", { className: "crazygl-cts-h", style: { fontFamily: ff, fontWeight: weight, fontSize: `${Math.max(20, fontSize)}px`, color: textColor }, children: letters.map((ch, i) => (_jsx("span", { className: "crazygl-cts-cell", children: _jsx("span", { ref: (el) => { refs.current[i] = el; }, className: "crazygl-cts-c", children: ch === ' ' ? ' ' : ch }) }, i))) }) })] }));
}
export default function ClipTypeStagger(props) { return _jsx(CrazyGLWrapper, { hero: ClipTypeStaggerHero, metadata: metadata, ...props }); }
export { metadata };
