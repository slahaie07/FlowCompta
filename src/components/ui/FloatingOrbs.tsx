/**
 * Orbes dorés et bleus flottants en arrière-plan du hero.
 * CSS pur, aucun JavaScript d'animation : deux halos flous qui dérivent
 * lentement. Masqués aux technologies d'assistance et figés si
 * l'utilisateur préfère les mouvements réduits (voir index.css).
 */
export function FloatingOrbs() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="orb-float-slow absolute -top-24 right-[8%] h-72 w-72 rounded-full bg-gold/[0.07] blur-[90px]" />
      <div className="orb-float-slower absolute top-1/3 -left-20 h-80 w-80 rounded-full bg-sapphire/[0.09] blur-[100px]" />
      <div className="orb-float-slow absolute -bottom-32 left-[30%] h-64 w-64 rounded-full bg-gold/[0.05] blur-[80px]" />
    </div>
  );
}
