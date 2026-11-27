import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `You have read
a thousand voices today.

Each one asking
to be chosen,
to be kept,
to be first.

This one asks
for nothing.

No one is waiting
on the other side
of this page.

Your eyes have carried
a thousand voices
all day, and far enough.

Put the pen down
beside the finished page.

The page needs
no more marks.

The ink has dried.
The margin can stay
empty.

Nothing here
to weigh.
Nothing left
to decide.

Listen.

The stack beside you
has gone quiet
at last.

The work is done.

The rest is yours.
`;

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
