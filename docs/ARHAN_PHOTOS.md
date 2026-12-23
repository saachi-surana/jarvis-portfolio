# Photos for /arhan

Drop files into `public/arhan/`. A slot with no file is hidden, so add them in any order.
JPG, PNG, WebP or AVIF (not HEIC). Names are lowercase, exactly as below.

| File | Shows in | Shape | Size |
|------|----------|-------|------|
| `profile/arhan.jpg` | ID card | 4:5 portrait | 1200 x 1500 |
| `builds/cello.jpg` | Mini cello and piano | 4:3 landscape | 1600 x 1200 |
| `builds/piano.jpg` | Mini cello and piano | 4:3 landscape | 1600 x 1200 |
| `builds/fll.jpg` | FIRST LEGO League | 4:3 landscape | 1600 x 1200 |
| `builds/bookends.jpg` | Bookends | 4:3 landscape | 1600 x 1200 |
| `legos/titanic.jpg` | Lego gallery | 4:3 landscape | 1600 x 1200 |
| `legos/lamborghini-sian.jpg` | Lego gallery | 4:3 landscape | 1600 x 1200 |
| `legos/ferrari-daytona-sp3.jpg` | Lego gallery | 4:3 landscape | 1600 x 1200 |
| `legos/bugatti-chiron.jpg` | Lego gallery | 4:3 landscape | 1600 x 1200 |
| `legos/koenigsegg-sadairs-spear.jpg` | Lego gallery | 4:3 landscape | 1600 x 1200 |
| `legos/red-bull-f1.jpg` | Lego gallery | 4:3 landscape | 1600 x 1200 |
| `frc/01-anything.jpg`, `frc/02-...` | Robotics build | 4:3 landscape | 1600 x 1200 |
| `photography/01-title.jpg`, `02-...` | Photography gallery | any, never cropped | 2400px long side |

- Slots with a fixed shape are cropped to fit, centered.
- `frc/` and `photography/` take any number of files, in filename order. The words after the
  number become the description for screen readers: `03-snowy-ridge.jpg` reads "Snowy ridge".
- **Before committing, run `npx tsx scripts/arhan-photos.ts --fix`.** Phone photos can contain the
  GPS location where they were taken, and anyone could download the original file. This removes it.
