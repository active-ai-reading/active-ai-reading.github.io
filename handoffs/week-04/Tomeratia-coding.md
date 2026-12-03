# Handoff - Reimplement - week 4 (Tokenization survey)

**What I tried.** I typed the survey's three BPE code listings (Codes 3.1-3.3) exactly as printed, ran them on two novels, and checked three claims from the text: the two decoders are equivalent, the iterative one wastes work, and BPE "surfaces morphemes". I also wrote an independent implementation, to make sure the listings agree with something I did not copy.

**What was harder than expected.**
- The PDF lost the indentation of two lines, so the code did not run as copied.
- Ties matter: the merge list only matched my version once I used the same tie-break rule (first pair seen wins). The survey does not mention this.
- The survey's trainer is slow (46 s vs 5 s for 1,000 merges). Measure the run time of a small case before you start a big one.

**One tip.** Pick claims you can check in a few minutes of compute. A test over thousands of inputs (I used 7,831 held-out words and about 5,000 random strings) is more convincing than a few hand examples, and it is still cheap.
