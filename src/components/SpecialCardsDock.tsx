import React from 'react';
import { CardType, SpecialCard } from '../types/game';

interface SpecialCardsDockProps {
  cards: SpecialCard[];
  activeCard: CardType | null;
  onUseCard: (id: CardType) => void;
  disabled?: boolean;
}

export const SpecialCardsDock: React.FC<SpecialCardsDockProps> = ({
  cards,
  activeCard,
  onUseCard,
  disabled = false
}) => {
  return (
    <div className="flex flex-col gap-1.5 my-space-sm select-none">
      <div className="flex items-center justify-between px-1">
        <span className="font-montserrat font-bold text-[10px] text-on-surface-variant uppercase tracking-wider">
          Cartes Tactiques Spéciales
        </span>
        {activeCard && (
          <span className="font-montserrat font-bold text-[10px] text-secondary uppercase animate-pulse">
            Effet Actif : {activeCard}
          </span>
        )}
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
        {cards.map(card => {
          const isConsumed = card.consumed;
          const isCurrentActive = activeCard === card.id;

          return (
            <button
              key={card.id}
              disabled={disabled || isConsumed || isCurrentActive}
              onClick={() => onUseCard(card.id)}
              className={`flex-shrink-0 flex items-center gap-2 px-3 py-2 rounded-xl border text-left transition-all duration-200 active:scale-95 ${
                isConsumed
                  ? 'bg-surface-container-low/60 border-surface-container opacity-40 cursor-not-allowed'
                  : isCurrentActive
                  ? 'bg-secondary text-on-secondary border-secondary shadow-md ring-2 ring-secondary/50 scale-105'
                  : 'bg-surface-container-lowest border-surface-container hover:border-primary/50 text-on-surface shadow-sm'
              }`}
            >
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs ${
                  isCurrentActive
                    ? 'bg-on-secondary/20 text-on-secondary'
                    : 'bg-surface-container-low text-primary'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">{card.icon}</span>
              </div>

              <div className="flex flex-col pr-1">
                <span className="font-montserrat font-bold text-[11px] leading-tight flex items-center gap-1">
                  {card.name}
                  {card.badge && (
                    <span
                      className={`text-[9px] px-1 rounded font-extrabold ${
                        isCurrentActive ? 'bg-white/20' : 'bg-surface-container text-primary'
                      }`}
                    >
                      {card.badge}
                    </span>
                  )}
                </span>
                <span className="font-jakarta text-[10px] text-on-surface-variant truncate max-w-[90px]">
                  {card.description}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
