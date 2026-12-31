# The I Ching and Algorithmic Thinking · Interactive lab

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · Companion to the [author’s manuscript](../The_I_Ching_and_Algorithmic_Thinking_v1.0.pdf), version 1.0.

[English](https://kimphuctran.github.io/book-labs/i-ching/?lang=en) · [Français](https://kimphuctran.github.io/book-labs/i-ching/?lang=fr) · [Nederlands](https://kimphuctran.github.io/book-labs/i-ching/?lang=nl) · [Tiếng Việt](https://kimphuctran.github.io/book-labs/i-ching/?lang=vi)

[![Six lines and the decision to release an AI service](preview.webp)](https://kimphuctran.github.io/book-labs/i-ching/)

## Three experiments

1. **Six lines.** Select any of the 64 hexagrams by number, name or six-digit code. Change the top line of 43. The pilot and the resources remain the same. What new option does the decision maker have? Then start with 2 and complete the checks in a permitted sequence. The prerequisites in §3.2 admit 11 records and six complete paths. A record outside this set is still a valid hexagram.
2. **What AI loses.** Compare [43 and 1](https://kimphuctran.github.io/book-labs/i-ching/?lang=en&hex=43&tab=1). Both map to 111111 under the inner-line transformation N. The report alone cannot certify permission. Compare deferral cost 1 with expected release loss 8p only when release is available. The cutoff is p = 1/8. The slider starts at 7.7%, close to the book’s 1/13. Entropy is calculated for uniformly sampled inputs among all 64 configurations.
3. **Human-Centered Learning Mechanics.** In [the revised-limit experiment](https://kimphuctran.github.io/book-labs/i-ching/?lang=en&hex=1&tab=2&v=2&h=250), compare 0.050625 with a linear estimate of 0.05. Try the largest admissible step on the slider, 0.236. The outcomes depend on the functions in §5.5. The selected hexagram records readiness separately. Passing one risk test cannot authorise release of a new version.

The symbolic names are identifiers. The line assignments are a modern example from Tables 1.1 and 2.1 of the book. This educational model uses no predictions from divination, user data or external model service.

## Reproduce the lab

Open [the standalone HTML](https://github.com/kimphuctran/the-i-ching-and-algorithmic-thinking/raw/refs/heads/master/lab/index.html) locally. The app needs no network after download. The copy-link button records the language, selected number, view and numeric controls in the URL. The query values p and h use thousandths.

Run the following inside this folder with Node.js. No packages are required.

```sh
node model.test.js
node build.js
```

The build combines the HTML template, CSS, data tables, model, views and interactions. The published file is the same standalone build in [book-labs/i-ching](https://github.com/kimphuctran/book-labs/tree/master/i-ching).

## Reading conventions

Line 1 is the bottom line, printed first in a digit string. A solid line carries 1. The numeric address sums the six values with weights 1, 2, 4, 8, 16 and 32. The received number is a separate identifier. For example, 63 has address 21 and 64 has address 42. The [Unicode Yijing chart](https://www.unicode.org/charts/PDF/U4DC0.pdf) and the [traditional upper and lower trigram pairs](https://en.wikipedia.org/wiki/List_of_hexagrams_of_the_I_Ching) provide cross-checks for the figures. Short glosses vary across translations.

© 2026 Kim Phuc Tran. [Citation](../CITATION.cff)
