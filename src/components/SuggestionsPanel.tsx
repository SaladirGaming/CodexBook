import type { GiftSuggestion } from '../types';

interface Props {
  suggestions: GiftSuggestion[];
}

function SuggestionsPanel({ suggestions }: Props) {
  if (!suggestions.length) {
    return <p className="muted">Noch keine Vorschläge. Füge Freund:innen hinzu, um loszulegen.</p>;
  }

  return (
    <div className="grid">
      {suggestions.map((suggestion) => (
        <article className="card" key={suggestion.id}>
          <p className="eyebrow">{suggestion.friendInterests.join(', ')}</p>
          <h3>{suggestion.title}</h3>
          <p className="muted">{suggestion.description}</p>
          <div className="badge">Bezug: {suggestion.rationale}</div>
        </article>
      ))}
    </div>
  );
}

export default SuggestionsPanel;
