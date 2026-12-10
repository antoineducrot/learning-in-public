# Retro — round 22
- Worked: the prediction was tiny and checkable (structural typing, no adapter), and a mutation proved the new guard fires.
- Mistake: reverted a mutation with git checkout on a file holding unrelated uncommitted work. Use stash, or reverse the exact edit.
- Next time: commit the green change before mutating.
