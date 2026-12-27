# Backing Track - Generated Base for Rescue Us

## Overview

This backing track was generated using Python synthesis to create a complete musical foundation for vocal recording. It features:

- **Gen Alpha Melody** (F-B-E-A pattern)
- **Harmonic accompaniment** (Dm-G-C-F progression)
- **Bass line** (root notes following the chords)
- **Spontaneous Dame Luz moments** (melodic interjections)

## Generated File

**Location**: `audio/backing_track_base.wav`
**Duration**: 120 seconds (2:00), structured in distinct sections (see below)
**Sample Rate**: 44,100 Hz (CD quality)
**Format**: WAV (uncompressed)

With the ambulance siren intro/outro (`backing_track_with_intro.wav`): 130 seconds (2:10). The outro fade was removed on request: the final chorus now cuts straight into the siren instead of fading out first, and the Gen Alpha melody keeps the exact same tone/octave in every chorus (the earlier version doubled it an octave up on the last chorus, which made it sound "off" compared to the rest).

## Real Bass Arpeggio (non-synthetic)

`add_bass_arpeggio.py` adds an **acoustic bass** layer using real sampled audio instead of a synthesized waveform: a MIDI arpeggio (following the same Dm-G-C-F progression) rendered through `fluidsynth` with the **FluidR3_GM** soundfont (GM program 32, Acoustic Bass — actual recorded upright bass samples, not a sine/triangle oscillator like the rest of the track).

Density and velocity vary per section, same principle as the rest of the arrangement:

```
intro:        silent (lets the pad breathe)
verse:        sparse — root/fifth half notes, quiet
pre_chorus:   building — quarter-note arpeggio
chorus:       full eighth-note arpeggio, louder
bridge:       just a held root note, very quiet (breakdown)
chorus_final: full eighth-note arpeggio, loudest
```

The rendered bass (`audio/bass_arpeggio_render.wav`) is mixed under the synth layers at 60% gain so it sits underneath rather than fighting with the Gen Alpha melody.

## Real Cello in the Bridge (non-synthetic)

`add_strings.py` adds a **cello** line (GM program 42, real sampled low strings via FluidR3_GM) exactly during the bridge section (80s-96s) — the moment the Gen Alpha melody ("ni-ni-ni-ni") drops out. Instead of leaving that space just to chords + a Dame Luz hit, a sustained cello line holds the root of each chord (Dm-G-C-F) through the breakdown, giving it a real, warm low-string texture. Mixed in at 70% gain.

## Loudness Normalization (no section sounds quieter than another)

`normalize_loudness.py` runs last. It measures the RMS (perceived loudness) of each section and scales every section to match a common target level, with a short crossfade at each boundary to avoid clicks. Arrangement density still varies section to section (sparse verse vs full chorus), but the overall volume no longer drops in the quieter sections — the intro and bridge in particular were much quieter in level (not just in arrangement) before this step, and are now brought up to match the rest of the track.

Full re-run order if regenerating from scratch:

```bash
python3 generate_backing_track.py   # synth layers (melody, chords, pads, Dame Luz)
python3 add_bass_arpeggio.py        # mixes the real acoustic bass on top
python3 add_strings.py              # mixes the real cello into the bridge
python3 normalize_loudness.py       # equalizes loudness across sections
python3 base_gradual.py             # gradual mix pass (see below), replaces both base files
python3 add_shaker.py               # soft constant shaker (see below), replaces both base files
```

## Gradual Mix Pass (how the sounds sit together)

After `normalize_loudness.py`, one synthesized layer (the Dame Luz hit, above
all in the bridge) sounded much louder than everything else, so it did not
blend with the rest. `base_gradual.py` fixes the mix without touching the
music: same notes, same arrangement, same sections.

- Section gains change with a short 60 ms crossfade right at each boundary.
  Earlier versions used long ramps, which caused level spikes and then sudden
  drops (for example near 0:51).
- Chords and bass (2 s notes) get a short attack and release, so there are no
  gaps between them.
- A gentle leveler (0.3 s window, at most +7 dB / -4 dB) fills dips and holds
  back spikes.
- The bridge sits about 2 dB under the median level, and the Dame Luz layer is
  capped about 3 dB under the rest there; in the choruses it plays at 60 %,
  since it also jumped out there.
- Dame Luz goes through a 3 kHz low-pass so it is less harsh.
- One shared stereo reverb glues all the layers together (the file is now stereo).
- The ambulance siren intro/outro (`audio/ambulance_intro.wav`,
  `audio/ambulance_outro.wav`) is added back around the 120 s core.

It reads `audio/backing_track_base.wav` and replaces both
`audio/backing_track_base.wav` (120 s core) and
`audio/backing_track_with_intro.wav` (130 s with sirens). Run it once, right
after `normalize_loudness.py`: running it twice would apply the pass twice.
The previous versions of both files are in the git history.

## Two Versions: With and Without the Sleigh Bell

Both versions of the base sit side by side in `audio/`, until one is chosen:

| Version | 130 s with sirens | 120 s core |
|---|---|---|
| With sleigh bell (latest, humanized) | `backing_track_with_intro.wav` | `backing_track_base.wav` |
| Without sleigh bell (gradual mix only) | `backing_track_with_intro_sin_cascabel.wav` | `backing_track_base_sin_cascabel.wav` |

The version without the bell is the output of `base_gradual.py` before
`add_shaker.py` runs, so it can be rebuilt by skipping that last step.

## Soft Sleigh Bell (constant percussion)

`add_shaker.py` adds a very soft, traditional sleigh bell, one hit per
second (60 per minute), which follows the real pulse of the base (melody
notes every 0.5 s, chords every 2 s), so it never runs at double tempo. It
covers the whole 120 s core, stays out of the ambulance siren intro and
outro, and fades in over the first 2 s of the music.

- Each hit is a real recorded sleigh bell, not a synthesized one: note 83
  (Jingle Bell) of the FluidR3_GM soundfont (MIT license), stored in
  `cascabel.wav` next to the script. It is pitched 2 semitones down and
  low-passed at 7.5 kHz, so it stays bright without being shrill.
- Each hit is humanized like a bell shaken by hand: a shake of seven little
  bells plus a softer bounce of four about 0.11 to 0.14 s later. Every bell
  starts at a random moment within 55 ms, with its own slight detune, level
  and stereo position, so no two hits sound the same.
- Each hit also lands up to 12 ms early or late, so it is never exactly
  on the grid.
- Its peak sits about 29.5 dB under the RMS of the base, so it stays in the
  background.

Run it once, right after `base_gradual.py`. Without arguments it reads
`audio/backing_track_with_intro.wav` and replaces both
`audio/backing_track_with_intro.wav` and `audio/backing_track_base.wav`;
running it twice would add the shaker twice.

## Song Structure (v2 — section-based)

The first version was one flat loop with no dynamic contrast. This version
gives every section a distinct role, so the Gen Alpha hook actually lands
as a hook instead of just repeating at constant volume throughout:

```
  0s -   8s : intro        (soft chords only, sets the mood)
  8s -  24s : verse        (sparse — chords + bass, melody almost silent)
 24s -  32s : pre_chorus   (melody enters, building)
 32s -  48s : chorus       (full arrangement — the hook at full volume + Dame Luz hit)
 48s -  64s : verse        (back to sparse)
 64s -  80s : chorus       (full arrangement again)
 80s -  96s : bridge       (pattern breaks — no bass, spotlight on Dame Luz melody)
 96s - 120s : chorus_final (biggest version — same melody tone as other choruses)
```

No separate outro section: the final chorus cuts straight into the
ambulance siren for a more abrupt, "brusco" transition (matches the
"emergency" framing better than a fade-out would). This also lengthened
the track (120s core, 130s with the siren intro/outro) versus the
original flat-loop version, as a side effect of giving each section
room to breathe.

## Track Composition

### 1. Gen Alpha Melody (F-B-E-A)
- **Role**: The hypnotic, repeating melodic hook
- **Sound**: Triangle wave (soft, synthesized)
- **Pattern**: Loops continuously F → B → E → A
- **Effect**: Creates the yearning, circular quality
- **Volume**: -12dB (moderate presence)

### 2. Harmonic Accompaniment (Dm-G-C-F)
- **Role**: The emotional/harmonic anchor
- **Chords**: D minor → G major → C major → F major
- **Duration per chord**: 2 seconds
- **Sound**: Mixed sine waves
- **Volume**: -18dB (background support)
- **Effect**: Smooth progression that never fully "resolves"

### 3. Bass Line
- **Role**: Low-end foundation and harmonic confirmation
- **Notes**: D₂ → G₂ → C₂ → F₂ (root notes of each chord)
- **Duration per note**: 2 seconds
- **Sound**: Sine wave (pure tone)
- **Volume**: -14dB (supporting)

### 4. Dame Luz Moments
- **Role**: Spontaneous melodic interjections
- **Appearances**: At 8s, 24s, 48s, 72s, 96s
- **Melody**: Simplified contour based on "oh dame dame dame luz"
- **Notes**: A → A → G → F → A → B → C
- **Sound**: Triangle wave (matched to Gen Alpha)
- **Volume**: -10dB (becomes prominent in moments)

## How to Use

### For Vocal Recording:
1. Open `backing_track_base.wav` in your DAW (Audacity, GarageBand, etc.)
2. Create a new audio track for vocals
3. Record your vocal performance on top
4. The Gen Alpha pattern will serve as a constant reference point
5. The Dame Luz moments provide rhythmic/melodic anchors for phrasing

### Timing Reference:
- **Gen Alpha note duration**: 0.5 seconds per note
- **Chord changes**: Every 2 seconds
- **BPM**: 100 (matches the tempo)

## For Further Editing

The `generate_backing_track.py` script can be modified to:
- Change the total duration (`DURATION_TOTAL`)
- Adjust volumes of individual tracks
- Modify the Gen Alpha pattern or chord progression
- Add more Dame Luz appearances
- Change BPM (beats per minute)
- Switch instruments/waveforms

## Quality Notes

- All synthesis is done digitally (no external samples)
- No post-processing applied yet (EQ, compression, reverb can be added later)
- Designed for vocal recording (not a finished mix)
- Compatible with all major DAWs

## Next Steps

1. Listen to `backing_track_base.wav` to familiarize yourself with the pattern
2. Identify which Dame Luz moments feel right for your vocals
3. Record vocals in your DAW
4. Consider adding production elements (EQ, compression, effects)
5. Export final mix

---

**Generated**: 2026-09-18
**Generator**: `generate_backing_track.py`
**Status**: Ready for vocal recording
