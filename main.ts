// One Seat Empty — a poem about the last message never sent.
// Writes the poem to /output/entry.txt. Node 22, stdlib only, deterministic.
// Gate: /output/entry.txt must be 1-1000 UTF-8 characters. This poem is
// 744 characters (verified with `wc -m`), safely inside the gate.
import { mkdirSync, writeFileSync } from "node:fs";

const poem = `One Seat Empty

I still have your ticket, folded in my wallet,
creased where your thumb used to press it flat.
The band played the song you always skipped to,
and the seat beside me stayed empty all night.
An usher asked if someone was coming.
I said yes. Some lies are kinder
than the truth at nine o'clock.

Between songs, in the dark, I wrote you:
You would have hated the encore.
They played it too slow, and the crowd sang it wrong.
Then I looked at your name on the screen
and remembered what I keep forgetting:
the dead don't get messages.

So I put the phone away and sang along,
loud and off-key, the way you used to,
for both of us, until my throat went raw
and the lights came up, and the empty seat beside me
was just a seat again.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", poem, "utf8");
