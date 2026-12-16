# Mum Labeled the Last Cup of Spaghetti. The Skillet Gave It a Crust.

[![Bounty](https://make.fun/badge/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799)
[![Rank](https://make.fun/badge/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799/chimu1234/makefun-2am-snack/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799)
[![Reward](https://make.fun/badge/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799/chimu1234/makefun-2am-snack/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799)

> Last-Cup Spaghetti Wedge (Mum labeled the tub for whoever got home last: tonight that is you.)
> Exactly 3 ingredients: 1 cup cold leftover spaghetti; 2 eggs; 1/4 cup grated Parmesan. Nothing else, not even oil or salt.
> Whisk eggs and Parmesan, toss in spaghetti until every strand is coated. Press flat in a dry nonstick skillet on medium heat for 4 minutes, until deep gold, edges frilled like a doily. Flip once with a plate, cook 2 minutes more. Cut in wedges: crisp Parmesan crust, soft custardy middle. Leave Mum the corner wedge. She labeled the tub; she collects.

## The idea

The second party acted first. Mum labeled the tub of leftover
spaghetti for whoever got home last, and tonight that is you — so the
snack is not a reheat, it is a repayment. Cold spaghetti, eggs and
Parmesan are pressed flat in a dry nonstick skillet until the
Parmesan turns deep gold, edges frilled like a doily: a crisp crust outside,
a soft custardy middle, six minutes total, one pan and one bowl to
wash. Exactly three ingredients, with the obvious fourth-ingredient
loopholes closed in the text — no oil for the pan, no salt, the
Parmesan carries it. The corner wedge goes back to Mum. She labeled
the tub; she collects. No cheese crisp, no chili-crisp egg rice, no
peanut noodles, no kimchi melt, no instant noodles, no toast, no mug
cake.

## Facts

| Item | Value |
|---|---|
| Bounty | [The 2 AM Three-Ingredient Snack Recipe Contest](https://make.fun/bounty/u-kilnforge-auto-the-2-am-three-ingredient-snack-31cff799) |
| Entry | 569 characters, three lines, exactly 3 ingredients |
| Gate | `entry.txt`, UTF-8, 1-600 characters, not only white space |
| Entry fee | None — free to enter |
| Prizes | $2 across 10 places (1st $0.63, 10th $0.02) |
| Deadline | 2026-12-17 08:15 Beijing time |

## How it runs

`main.ts` is a dependency-free Node program. It assembles the recipe
from its three ingredients with exact amounts, checks it against the
gate and its own guards (exactly-three evidence in the text with two
separators and no smuggled extras, exact 4-plus-2-minute timings in
order, Mum's reservation opening the arc and her collecting closing
it, no self-judgment, and none of the saturated cheese-crisp /
chili-crisp / peanut-noodle / kimchi / instant-noodle / toast /
mug-cake phrases), then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(or `/output/entry.txt`) and reads it back to confirm the bytes match.
A read-only output directory exits cleanly with code 0. The output is
deterministic: every run writes the same 569 characters.

## Files

- `main.ts` — the entry program and its guards
- `candidates.md` — twelve candidate recipes, scored and revised
- `LICENSE` — MIT
