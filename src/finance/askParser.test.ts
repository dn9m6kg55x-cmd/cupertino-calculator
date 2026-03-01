import { describe, expect, it } from 'vitest';
import { parseAskIntent } from './askParser';

describe('askParser', () => {
  it('parses tip query', () => {
    const intent = parseAskIntent('tip 20% on 86.40');
    expect(intent).toEqual({
      tool: 'tip',
      values: { tipPercent: '20', bill: '86.40', people: undefined }
    });
  });

  it('parses percent change query', () => {
    const intent = parseAskIntent('100 to 125');
    expect(intent).toEqual({
      tool: 'percent-change',
      values: { from: '100', to: '125' }
    });
  });

  it('parses loan query', () => {
    const intent = parseAskIntent('loan 450000 at 6.5 for 30 years');
    expect(intent).toEqual({
      tool: 'loan',
      values: { principal: '450000', apr: '6.5', years: '30' }
    });
  });

  it('returns null on unsupported query', () => {
    const intent = parseAskIntent('square root of 81');
    expect(intent).toBeNull();
  });

  it('supports arrow notation for percent change', () => {
    const intent = parseAskIntent('50 -> 75');
    expect(intent).toEqual({
      tool: 'percent-change',
      values: { from: '50', to: '75' }
    });
  });
});
