import React from 'react';

interface RulesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RulesModal: React.FC<RulesModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-md p-4 animate-fadeIn">
      <div className="w-full max-w-lg bg-surface rounded-2xl shadow-2xl p-space-lg flex flex-col max-h-[85vh] overflow-y-auto border border-surface-container-high/60 relative">
        <div className="flex items-center justify-between pb-space-xs mb-space-sm border-b border-surface-container">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[24px]">menu_book</span>
            <h2 className="font-montserrat font-bold text-lg text-on-surface">Règles d'Otakukritere</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="space-y-4 text-xs font-jakarta text-on-surface-variant leading-relaxed">
          <section>
            <h3 className="font-montserrat font-bold text-sm text-on-surface mb-1 text-primary">
              ⚡ Le Concept
            </h3>
            <p>
              À chaque tour, <strong className="text-on-surface">3 critères</strong> sont révélés (Univers, physique, pouvoirs, rôle, etc.).
              Tu disposes de <strong className="text-error">10 secondes</strong> pour saisir un personnage d'anime qui valide simultanément les 3 critères !
            </p>
          </section>

          <section>
            <h3 className="font-montserrat font-bold text-sm text-on-surface mb-1 text-primary">
              🏆 Système de Points
            </h3>
            <ul className="space-y-1.5 list-disc list-inside">
              <li><strong className="text-tertiary">+5 pts</strong> : Bonne réponse validant les 3 critères.</li>
              <li><strong className="text-tertiary">+2 pts BONUS</strong> : Réponse flash en moins de 3 secondes.</li>
              <li><strong className="text-error">-5 pts</strong> : Mauvaise réponse ou abandon volontaire.</li>
              <li><strong className="text-error">-7 pts</strong> : Dépassement du temps (Time Out à 0s).</li>
            </ul>
          </section>

          <section>
            <h3 className="font-montserrat font-bold text-sm text-on-surface mb-1 text-primary">
              🃏 Les Cartes Spéciales
            </h3>
            <div className="grid grid-cols-2 gap-2 mt-1">
              <div className="p-2 rounded-lg bg-surface-container-lowest border border-surface-container">
                <span className="font-montserrat font-bold text-xs text-on-surface flex items-center gap-1">
                  💥 DOUBLE
                </span>
                <p className="text-[11px] text-on-surface-variant mt-0.5">Multiplie par 2 les points gagnés ou perdus.</p>
              </div>
              <div className="p-2 rounded-lg bg-surface-container-lowest border border-surface-container">
                <span className="font-montserrat font-bold text-xs text-on-surface flex items-center gap-1">
                  ⏳ SABOTAGE
                </span>
                <p className="text-[11px] text-on-surface-variant mt-0.5">Réduit le chrono du répondeur à 5 secondes.</p>
              </div>
              <div className="p-2 rounded-lg bg-surface-container-lowest border border-surface-container">
                <span className="font-montserrat font-bold text-xs text-on-surface flex items-center gap-1">
                  🦹 VOL (STEAL)
                </span>
                <p className="text-[11px] text-on-surface-variant mt-0.5">Récupère les 5 pts si le joueur actif échoue.</p>
              </div>
              <div className="p-2 rounded-lg bg-surface-container-lowest border border-surface-container">
                <span className="font-montserrat font-bold text-xs text-on-surface flex items-center gap-1">
                  🔄 RESET
                </span>
                <p className="text-[11px] text-on-surface-variant mt-0.5">Change le 3e critère pour un tout nouveau.</p>
              </div>
              <div className="p-2 rounded-lg bg-surface-container-lowest border border-surface-container">
                <span className="font-montserrat font-bold text-xs text-on-surface flex items-center gap-1">
                  🛡️ BOUCLIER
                </span>
                <p className="text-[11px] text-on-surface-variant mt-0.5">Annule toute pénalité en cas d'erreur.</p>
              </div>
              <div className="p-2 rounded-lg bg-surface-container-lowest border border-surface-container">
                <span className="font-montserrat font-bold text-xs text-on-surface flex items-center gap-1">
                  🎲 CHAOS SWAP
                </span>
                <p className="text-[11px] text-on-surface-variant mt-0.5">Passe le tour au joueur suivant par surprise.</p>
              </div>
            </div>
          </section>
        </div>

        <button
          onClick={onClose}
          className="mt-space-lg w-full h-11 rounded-full bg-primary text-on-primary font-montserrat font-bold text-xs uppercase tracking-wider"
        >
          J'ai compris, Let's Play !
        </button>
      </div>
    </div>
  );
};
