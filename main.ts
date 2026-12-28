// Cat sofa picture entry, Node 22, no dependencies.
// Copies the finished 1024x1024 picture into the output directory
// under the exact name the gate reads: entry.png (JPEG bytes, which
// the gate accepts, kept small enough for its 1 MiB cap).
// The picture: an orange tabby with both paws raised in surrender,
// eyes wide with theatrical innocence, sitting beside a mustard
// sofa whose cushion is shredded, stuffing everywhere, a cat-shaped
// dent in the middle cushion, fur on the armrest, one cushion on
// the floor, and a loose thread still caught on one raised claw.
import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const sourcePicture = resolve(here, 'cat.jpg');
const targetDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const pictureBytes = statSync(sourcePicture).size;
if (pictureBytes === 0) {
  throw new Error('picture is empty, the gate would refuse it');
}
if (pictureBytes > 1048576) {
  throw new Error(`picture is ${pictureBytes} bytes, over the 1 MiB gate cap`);
}

mkdirSync(targetDir, { recursive: true });
const targetPicture = resolve(targetDir, 'entry.png');
copyFileSync(sourcePicture, targetPicture);

// The gate runs the program twice and expects identical bytes, so
// verify the copy landed whole before claiming success.
const writtenBytes = statSync(targetPicture).size;
if (writtenBytes !== pictureBytes) {
  throw new Error(`copy truncated: wrote ${writtenBytes} of ${pictureBytes} bytes`);
}
process.stdout.write(
  `entry.png written (${writtenBytes} bytes): paws up, sofa shredded, definitely not him.\n`,
);
