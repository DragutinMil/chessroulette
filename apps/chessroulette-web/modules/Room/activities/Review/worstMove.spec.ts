import { getWorstMove, getWorstMoveHint } from './util';
import type { EvaluationMove } from './movex/types';

// evals[i] = ocena posle polupoteza i (ugao belog)
const review = (evals: number[], best: Record<number, string> = {}) =>
  evals.map(
    (e, i) =>
      ({
        moveNum: Math.floor(i / 2) + 1,
        moveCalc: i + 1,
        move: `m${i}`,
        moveLan: ['a2', 'a3'],
        topMove: ['a2', 'a4'],
        eval: e,
        diff: (e - (evals[i - 1] ?? 0)).toFixed(2),
        bestMoves: [best[i] ?? `best${i}`],
      } as EvaluationMove)
  );

const flat = [0, 0, 0, 0, 0, 0];

describe('getWorstMove', () => {
  it('uzima najveci pad belog', () => {
    const r = review([...flat, -2, -2, -4.5]);
    expect(getWorstMove(r, 'black')?.move).toBe('m8');
  });

  it('za crnog okrece ocenu', () => {
    const r = review([...flat, 0, 3, 3]);
    expect(getWorstMove(r, 'white')?.move).toBe('m7');
    expect(getWorstMove(r, 'black')).toBeNull();
  });

  it('mat u vec izgubljenoj partiji ne pregazi pravu gresku', () => {
    const r = review([...flat, -6, -6, -998, -50000]);
    expect(getWorstMove(r, 'black')?.move).toBe('m6');
  });

  it('prosuta dobijena partija je greska', () => {
    const r = review([...flat, 8, 8, 0]);
    expect(getWorstMove(r, 'black')?.move).toBe('m8');
  });

  it('potez koji je i engine predlagao se preskace', () => {
    const r = review([...flat, -3], { 5: 'm6' });
    expect(getWorstMove(r, 'black')).toBeNull();
  });
});

describe('getWorstMoveHint', () => {
  it('daje indeks poteza u notaciji i bolji potez', () => {
    const r = review([...flat, 0, 3], { 6: 'Nf6' });
    expect(getWorstMoveHint(r, 'white')).toEqual({
      focusedIndex: [3, 1],
      content: 'Move 4, m7. Your worst move this game. Nf6 was better.',
    });
  });

  it('bez greske nema skoka', () => {
    expect(getWorstMoveHint(review(flat), 'white').focusedIndex).toBeNull();
  });
});
