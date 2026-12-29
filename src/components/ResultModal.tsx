import React from 'react';
import { useGame } from '../context/GameContext';

export const ResultModal: React.FC = () => {
  const { lastResult, isResultModalOpen, nextRound, allCharacters } = useGame();

  if (!isResultModalOpen || !lastResult) return null;

  const { isValid, pointsAwarded, submittedAnswer, matchedCharacter, criteria, isTimeout, isSurrender, isFlash, reason, player } = lastResult;

  // Find all characters from our database that would have satisfied the 3 criteria (when local validators exist)
  const validAlternates = allCharacters.filter(char =>
    criteria.every(crit => (typeof crit.validator === 'function' ? crit.validator(char) : false))
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 backdrop-blur-md p-4 animate-fadeIn">
      <div className="w-full max-w-md bg-surface rounded-2xl shadow-2xl p-space-lg flex flex-col max-h-[90vh] overflow-y-auto border border-surface-container-high/60 relative">
        {/* Soft Ambient Glow */}
        <div
          className={`absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-32 rounded-full blur-2xl pointer-events-none ${
            isValid ? 'bg-tertiary/15' : 'bg-error/15'
          }`}
        />

        {/* Hero Feedback Header */}
        <div className="text-center my-1 relative z-10">
          <div
            className={`inline-flex items-center gap-2 px-space-md py-1.5 rounded-full mb-space-xs shadow-sm font-montserrat font-bold text-sm ${
              isValid
                ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                : 'bg-error-container text-on-error-container'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">
              {isValid ? 'verified' : isTimeout ? 'timer_off' : 'close'}
            </span>
            <span>
              {isValid
                ? isFlash
                  ? 'Réponse Flash ! (+2s bonus)'
                  : 'Bonne réponse !'
                : isTimeout
                ? 'Temps Écoulé !'
                : isSurrender
                ? 'Abandon volontaire'
                : 'Pas tout à fait...'}
            </span>
          </div>

          <h2 className="font-montserrat font-extrabold text-2xl text-on-surface tracking-tight mt-1">
            {isValid ? (matchedCharacter?.name || submittedAnswer) : 'Manqué pour ce tour'}
          </h2>
          <p className="text-on-surface-variant font-jakarta text-xs">
            Tour joué par <span className="font-bold text-primary">{player.name}</span>
          </p>
        </div>

        {/* Points Banner */}
        <div className="flex items-center justify-between p-space-md rounded-xl bg-surface-container-lowest shadow-sm my-space-md border border-surface-container">
          <div className="flex items-center gap-space-sm">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center shadow-sm ${
                isValid
                  ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                  : 'bg-error-container text-on-error-container'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">
                {isValid ? 'add_circle' : 'remove_circle'}
              </span>
            </div>
            <div>
              <p className="font-montserrat font-bold text-xs text-on-surface-variant">
                {isValid ? 'Gain du tour' : 'Sanction appliquée'}
              </p>
              <p className="font-jakarta text-xs text-on-surface">
                {isValid ? (isFlash ? 'Rapidité + Exactitude' : 'Critères validés') : 'Pénalité de score'}
              </p>
            </div>
          </div>
          <div className="text-right">
            <span
              className={`font-montserrat font-extrabold text-2xl tracking-tight ${
                isValid ? 'text-tertiary' : 'text-error'
              }`}
            >
              {pointsAwarded > 0 ? `+${pointsAwarded}` : pointsAwarded} pts
            </span>
          </div>
        </div>

        {/* Character Card Preview if matched or submitted */}
        {matchedCharacter && (
          <div className="relative overflow-hidden rounded-xl bg-surface-container-lowest p-space-md shadow-sm border border-surface-container mb-space-md flex items-center gap-3">
            <div className="relative flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden shadow bg-surface-container">
              <img
                src={matchedCharacter.imageUrl}
                alt={matchedCharacter.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-montserrat font-bold text-[10px] text-primary uppercase bg-surface-container px-2 py-0.5 rounded self-start mb-0.5">
                {matchedCharacter.anime}
              </span>
              <h3 className="font-montserrat font-bold text-base text-on-surface truncate">
                {matchedCharacter.name}
              </h3>
              <p className="font-jakarta text-xs text-on-surface-variant truncate">
                {matchedCharacter.mainPower}
              </p>
            </div>
          </div>
        )}

        {/* Explanation Reason if failed */}
        {!isValid && reason && (
          <div className="w-full bg-error-container/40 rounded-xl p-space-sm text-left flex items-start gap-2 mb-space-md border border-error/20">
            <span className="material-symbols-outlined text-error text-[18px] mt-0.5 flex-shrink-0">
              info
            </span>
            <p className="font-jakarta text-xs text-on-surface leading-relaxed">
              {reason}
            </p>
          </div>
        )}

        {/* Criteria Checklist */}
        <div className="space-y-1.5 mb-space-lg">
          <p className="font-montserrat font-bold text-[10px] uppercase tracking-wider text-on-surface-variant mb-1">
            Vérification des critères
          </p>
          {criteria.map((crit, i) => {
            const satisfies = matchedCharacter
              ? typeof crit.validator === 'function'
                ? crit.validator(matchedCharacter)
                : isValid
              : isValid;
            return (
              <div
                key={crit.id}
                className={`flex items-center gap-2.5 p-2 rounded-lg shadow-sm border ${
                  satisfies
                    ? 'bg-surface-container-lowest border-tertiary/30'
                    : 'bg-surface-container-low/70 border-error/20'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-xs ${
                    satisfies
                      ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                      : 'bg-error-container text-on-error-container'
                  }`}
                >
                  <span className="material-symbols-outlined text-[13px]">
                    {satisfies ? 'check' : 'close'}
                  </span>
                </div>
                <span className="font-jakarta text-xs text-on-surface flex-1">
                  {crit.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Alternative correct answers suggestions */}
        {!isValid && validAlternates.length > 0 && (
          <div className="mb-space-lg bg-surface-container-low p-space-sm rounded-xl">
            <span className="font-montserrat font-bold text-[10px] text-on-surface-variant uppercase tracking-wider block mb-1">
              Personnages qui marchaient :
            </span>
            <div className="flex flex-wrap gap-1.5">
              {validAlternates.slice(0, 4).map(char => (
                <span
                  key={char.id}
                  className="px-2 py-0.5 rounded-full bg-surface-container-lowest text-primary text-xs font-semibold shadow-xs"
                >
                  {char.name} ({char.anime})
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Action Button: Next Round */}
        <button
          onClick={nextRound}
          className="w-full h-12 rounded-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-secondary text-on-primary font-montserrat font-bold text-sm tracking-wider uppercase shadow-lg active:scale-95 transition-transform"
        >
          <span>Tour Suivant</span>
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};
