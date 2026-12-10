## Simplicity / software design

6. ◐ InfoQ — Rich Hickey, *Simple Made Easy* (notes + timing, not the video) — https://www.infoq.com/presentations/Simple-Made-Easy/
   Honest note: I read the **InfoQ summary**, I didn't watch/transcribe the talk. According to these notes: simple ≠ easy; simple = "one twist" (not intertwined); reliability tools (tests, types) are useful but "secondary", they don't enforce simplicity. To watch for real in round 2.
7. ◐ Bitlyst (M. Fallahnejad, 13 Nov 2026) — *A Philosophy of Software Design Summary* — https://bitlyst.blog/p/a-philosophy-of-software-design-book-summary
   Summary of Ousterhout (I haven't read the book): complexity = what makes code hard to change; deep modules (small interface, lots of functionality); "define errors out of existence"; criticism: Ousterhout vs Clean Code (function length, comments, TDD). Takeaway used directly in the experiment (idempotent cancellation).
8. ★ Dan McKinley — *Choose Boring Technology* (conference version) — https://boringtechnology.club/
   "Happiness comes from shipping stuff."; master few tools; new tech isn't better, you just don't know its flaws yet; a process for adding tech that goes through human discussions.
9. ★ Alexis King (lexi-lambda) — *Parse, don't validate* (2019) — https://lexi-lambda.github.io/blog/2019/11/05/parse-don-t-validate/
   "Parse, don't validate." Takeaway: turn the input into a more precise type once, at the boundary, rather than re-checking everywhere; make functions total (Haskell, but the idea carries over to TS+zod).
