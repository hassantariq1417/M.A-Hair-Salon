/* MA Hair Studio — Tweaks panel app.
   Renders only the floating panel and pushes values onto CSS variables /
   body classes that the existing vanilla site already reads. */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#e11217",
  "surface": "warm",
  "heroVeil": 100,
  "displayFont": "Anton"
}/*EDITMODE-END*/;

// hex -> "r,g,b" for the translucent accent glows
function hexToRgb(hex) {
  const h = String(hex).replace('#', '');
  const x = h.length === 3 ? h.replace(/./g, (c) => c + c) : h;
  const n = parseInt(x, 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
}

const FONT_STACK = {
  Anton: "'Anton',sans-serif",
  Oswald: "'Oswald',sans-serif",
  'Bebas Neue': "'Bebas Neue',sans-serif",
};

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--red', t.accent);
    root.style.setProperty('--red-rgb', hexToRgb(t.accent));
    root.style.setProperty('--hero-veil', String(t.heroVeil / 100));
    root.style.setProperty('--ff-display', FONT_STACK[t.displayFont] || FONT_STACK.Anton);
    document.body.classList.remove('tone-warm', 'tone-black', 'tone-espresso');
    document.body.classList.add('tone-' + t.surface);
  }, [t.accent, t.heroVeil, t.displayFont, t.surface]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Brand" />
      <TweakColor label="Accent" value={t.accent}
        options={['#e11217', '#c8a276', '#2f6df0', '#1f8a5b']}
        onChange={(v) => setTweak('accent', v)} />

      <TweakSection label="Surface" />
      <TweakRadio label="Background" value={t.surface}
        options={[
          { value: 'warm', label: 'Warm' },
          { value: 'espresso', label: 'Espresso' },
          { value: 'black', label: 'Black' },
        ]}
        onChange={(v) => setTweak('surface', v)} />
      <TweakSlider label="Hero darkness" value={t.heroVeil} min={40} max={130} unit="%"
        onChange={(v) => setTweak('heroVeil', v)} />

      <TweakSection label="Type" />
      <TweakRadio label="Display font" value={t.displayFont}
        options={['Anton', 'Oswald', 'Bebas Neue']}
        onChange={(v) => setTweak('displayFont', v)} />
    </TweaksPanel>
  );
}

ReactDOM.createRoot(document.getElementById('tweaks-root')).render(<App />);
