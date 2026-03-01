export type AskIntent =
  | { tool: 'tip'; values: { bill: string; tipPercent: string; people?: string } }
  | { tool: 'percent-change'; values: { from: string; to: string } }
  | { tool: 'loan'; values: { principal: string; apr: string; years: string } };

export const parseAskIntent = (input: string): AskIntent | null => {
  const text = input.trim().toLowerCase();

  const tipMatch = text.match(
    /tip\s+(\d+(?:\.\d+)?)%?\s+(?:on|for)\s+(\d+(?:\.\d+)?)(?:\s+(?:split|among)\s+(\d+))?/
  );
  if (tipMatch) {
    return {
      tool: 'tip',
      values: {
        tipPercent: tipMatch[1],
        bill: tipMatch[2],
        people: tipMatch[3]
      }
    };
  }

  const changeMatch = text.match(/(-?\d+(?:\.\d+)?)\s*(?:to|->)\s*(-?\d+(?:\.\d+)?)/);
  if (changeMatch) {
    return {
      tool: 'percent-change',
      values: {
        from: changeMatch[1],
        to: changeMatch[2]
      }
    };
  }

  const loanMatch = text.match(
    /loan\s+(\d+(?:\.\d+)?)\s+(?:at\s+)?(\d+(?:\.\d+)?)%?\s+(?:for\s+)?(\d+(?:\.\d+)?)(?:\s*(years?|yrs?))?/
  );
  if (loanMatch) {
    return {
      tool: 'loan',
      values: {
        principal: loanMatch[1],
        apr: loanMatch[2],
        years: loanMatch[3]
      }
    };
  }

  return null;
};
