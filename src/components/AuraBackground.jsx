// "Warm Ash" aura: fixed to the viewport (one screen tall) behind all content.
// Gradients for light vs dark live in global.css, keyed off <html data-mode>.
export default function AuraBackground() {
  return (
    <div className="aura" aria-hidden="true">
      <div className="aura-layer aura-1" />
      <div className="aura-layer aura-2" />
    </div>
  );
}
