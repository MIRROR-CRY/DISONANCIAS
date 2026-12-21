# DISONANCIAS Publication — Data & Decisions

**Date:** 2026-09-24  
**Context:** Decision session on pricing, Bandcamp landing page, and single release

## ARTIST BACKSTORY (from ARTIST_PROFILE.md, not yet used in Bandcamp copy)

MIRROR CRY is a fictional persona with a coherent backstory: grew up in San Borja, 
Santiago, in a small apartment. Had internet access but no physical instruments. 
Learned code out of necessity/curiosity, learned music through streaming, always 
filtered through headphones.

Around 2024-2025, MIRROR CRY noticed the music scene was saturated with fake 
authenticity: AI artists pretending to be human, singers faking acoustic realness, 
boilerplate DAW production. Nothing felt honest.

The question was simple: no instruments, but code, in a scene already full of lies 
anyway, so why pretend? That's how the idea was born: backing tracks 100% generated 
in Python. Spoken vocals, not sung. Claude used for assistance (refactoring, lyric 
polish), but all creative decisions kept human. Not "AI-generated", but 
"AI-assisted composition".

The question that follows the character: why does "real music" have to mean acoustic 
instruments? Why is a guitarist more honest than a rhythm generator? Where does 
honesty actually live?

DISONANCIAS grew out of that question. Not protest songs. Questions.

**Original artist name was VOID CHILD**, changed to MIRROR CRY because VOID CHILD 
was already taken on some platforms.

## FINAL DECISIONS

### Pricing
- **Minimum:** $1.50 USD
- **Strategy:** Pay-what-you-want (PWYW) enabled
- **Rationale:**
  - Bandcamp default (April 2025) for singles: $1.50
  - 40% of fans pay more on average
  - Round number, not fake (avoids 0.99/0.50 marketing sound)
  - Accessible but respects the work
  - Goal: ~48 purchases to reach $100 USD (minimum withdrawal)

### Landing Page
- **File:** `/home/user/Emma-HQ/MIRROR-CRY_DISONANCIAS/bandcamp-landing.html`
- **Status:** Merged to main on Emma-HQ (PR #2)
- **Features:**
  - Professional Bandcamp-style design
  - Header with waveform
  - Complete tracklist with roles (V1, Bridge, V2, Chorus)
  - Album concept section
  - Artist info (MIRROR CRY)
  - Links to GitHub, Spotify, Apple Music
  - Responsive + Bloomberg dark theme (#0a0a0a)

### DISONANCIAS Album — Structure
| # | Short Name | Full Name | Duration | Role | Theme |
|---|---|---|---|---|---|
| 1 | Kicking Stones | Second Floor (Kicking Stones) | 2:15 | Verse 1 | Political lie: systems fail but we pretend they work |
| 2 | Rescue Us | Rescue Us | 4:12 | Bridge | Personal lie: cognitive dissonance we knowingly maintain |
| 3 | Medio Limón | Medio Limón | 3:45 | Verse 2 | Inherited lie: traditions are constructions, not eternal |
| 4 | Sin Título | Sin Título | 2:58 | Chorus | Collective admission: we're all living these lies |

### Separate GitHub Repository
- **Target:** `MIRROR-CRY/DISONANCIAS` (organization name in all caps)
- **Status:** Push blocked, Claude GitHub App not authorized for `mirror-cry` org yet
- **Needed:** Install app at https://github.com/apps/claude/installations/select_target OR reconnect GitHub at https://claude.ai/customize/connectors
- **Workaround used:** Code-only zip (186KB, docs + .py + .ly files, no audio) delivered for manual upload
- **Album cover:** `ALBUM_DISONANCIAS.jpg` (zapatillas + reloj), to use as artist avatar

---

## TRACK 1: SECOND FLOOR (KICKING STONES)

### Publication Model
- **Type:** Released as standalone single on Bandcamp (no album references in description/about)
- **Conceptually:** Still Verse 1 of the DISONANCIAS macro-structure, but not marketed that way in this release
- **Price:** $1.50 or more (individual track purchase enabled)
- **Featured track:** Yes (cued up for Discover)
- **Description:** Pasted into Bandcamp draft, confirmed final
- **STATUS: PUBLISHED** → https://mirrorcry.bandcamp.com/track/second-floor-kicking-stones
- **Page background:** Custom image applied (`bandcamp-page-background.jpg`), dark theme colors set

### RouteNote Distribution
- **Status:** Submitted, pending review (typical wait: 17-30+ business days)
- **UPC:** 5064140398330
- **ISRC:** GZJQK2605378
- **Release type:** Single, 1 track
- **Duration:** 2:15
- **Created:** 24/09/26
- **Distribution model:** Free (85% royalties, 15% to RouteNote)
- **Selected stores:** All stores including YouTube Content ID (confirmed 0 third-party samples used, qualifies)
- **Pricing tier (iTunes/Amazon/Tencent):** Standard
- **Territories:** Worldwide (no restrictions added)
- **Genre:** Primary Rock, Secondary Electronic
- **Preview start time:** 0:59 (the Chorus, per hook analysis)
- **Audio file used:** `SecondFloorKickingStones_RouteNote.flac` (44.1kHz/16-bit, converted from the 48kHz WAV master since RouteNote doesn't accept WAV or 48kHz)
- **Artwork:** `ALBUM_DISONANCIAS_3000.jpg` (resized to 3000x3000px, original was 2296x2296)
- **Pending follow-up:** Once live on Spotify, add synced lyrics via Musixmatch (free, separate process, not part of RouteNote's upload flow)

### Social Media Setup
- **Instagram/TikTok handle:** mirrorcry / mirror.cry were taken, went with a variant (mirrorcry.music suggested)
- **Instagram bio (set):** "Synthesis is more honest than pretending to play guitar. New single ↓" (the project's core thematic line, doubles as bio)
- **Promo video:** `Kicking Stones v2/promo/tiktok_trend_hook_promo.mp4` — trend template video + Chorus hook (0:59-1:14) audio, 15s
- **TikTok/Reels length decision:** kept at 15s (not extended to 30s) based on 2026 data showing 11-18s as the highest-virality window for loop rate and completion rate

### Bandcamp Page Design (Edit Design panel)
- **Background Image:** `bandcamp-page-background.jpg` (1280x1440px, generated with `tools/generate_bandcamp_background.py`)
- **Background Behavior:**
  - Repeat: none (neither horizontal nor vertical, since it's a solid full-page image)
  - Align: Center
  - Position: Fixed
- **Colors (changed from Bandcamp defaults):**
  | Field | Default | Set to |
  |---|---|---|
  | Body Color | `#FFFFFF` | `#0a0a0a` |
  | Text Color | `#363636` | `#dddddd` |
  | Secondary Text Color | `#888888` | kept default |
  | Link Color | `#0687F5` | kept default (reads fine on dark bg) |
  | Background Color | `#F8F8F8` | `#0a0a0a` |

### Metadata
- **Full Title:** Second Floor (Kicking Stones)
- **Artist:** MIRROR CRY
- **Duration:** 2:15
- **BPM:** 148

### Audio File
- **Bandcamp upload:** `KickingStonesv8.wav` (26MB, lossless) — published on Bandcamp
- **Repo copy (final, published):** `Kicking Stones v2/final_master/KickingStonesv8.wav`
- **Repo copy (older draft):** `Kicking Stones v2/final_master/KickingStonesv5.mp3`

### Social Media Hook (TikTok/Reels/Shorts)
- **Timestamp:** 0:59 to 1:15 (16s), the Chorus (verified against 
  `Kicking Stones v2/lyrics_with_timestamps.txt`, the source of truth for timing)
- **Why:** First-pass RMS energy analysis (librosa) estimated 0:50, off by 9s. The 
  actual aligned lyric timestamps confirm the Chorus starts at 0:59 
  ("Winged solutions for a failing frame") and runs through 1:18 
  ("Kicking stones against grey walls..."), right after the Pre-Chorus buildup 
  and before the spoken-word Bridge at 1:19.
- **Preview clip generated:** `tiktok_hook_preview.wav` (ffmpeg cut, 59s-75s, with 
  0.05s fade-in / 0.5s fade-out to remove the pop from cutting mid-waveform)
- **KNOWN ISSUE: clipping in the master.** Measured 1.9% of samples at full scale 
  (±1.0) across the whole master, 3.0% in the hook clip specifically. This is 
  digital clipping/distortion baked into the mastered WAV, not something a clean 
  cut can fix. Audible as harshness/breakup, especially in the loud Chorus section. 
  Should be addressed before wider promotion: re-master with more headroom 
  (lower the limiter ceiling below 0dBFS, e.g. -1dB).
- **Lyrics for the clip:**
  ```
  Winged solutions for a failing frame
  The architect would die of shame
  We have no place in the design
  Just kicking stones against grey walls
  We're just wasting time
  Kicking stones against grey walls...
  ```

### Bandcamp Description (FINAL, as pasted on Bandcamp, no em dashes, no album references)
```
Kicking stones against grey walls. The gesture of being surplus to the system's design.

A critique of institutions that promise reconstruction and deliver only more ruins. 
The phrase "national reconstruction" appears twice in Chilean history, 53 years apart: 
once from a law faculty celebrating the 1973 coup, once from a president's plan in 2026. 
Same words, opposite memories. Forgotten by most, treasured by some.

Chilean youth unemployment sits at 24.6% in 2026. Almost 40 years after Los Prisioneros 
sang about a generation left "kicking stones," the number of young people left out of 
the system's design hasn't moved.

The song names its targets directly. The pulpit mic, a nod to ex-minister Mara Sedini. 
The second floor's assessors, the unelected advisors who work from La Moneda's second 
floor and end up governing more than whoever was elected. The Brick, El Ladrillo, drawn 
up by the Chicago Boys before the coup and put to work after it, still the skeleton 
under the model today. Shock ink, the Shock Doctrine, the same word used for economic 
therapy and for torture in the same period. Concrete giants, the grey brutalist towers 
of Santiago, monuments to a development that stalled. Blood on ground where only bikes 
should run, the Alameda, where the state has answered protest with force more than once.

"Those who have power make choices that create poverty," a line drawn from 
Why Nations Fail by Daron Acemoglu and James A. Robinson.

Code-generated hip-hop rhythm at 148 BPM. Vocals deliberately declamatory (parlato), 
not melodically pitched. Thinking aloud, not performing.
```

### Bandcamp "About This Track" (FINAL, short, technical, no em dashes)
```
Backing track composed in Python (librosa, music21, NumPy), 148 BPM, 
syncopated hip-hop rhythm with stochastic variations and minimalist synthesis.

Vocal delivery: 32% of frames within ±20 cents of defined pitch. Declamatory, 
not melodic. Synthesis is more honest than pretending to play guitar.
```

**Rationale for split:** Description (release-level, shown first and prominently) 
carries the full narrative: politics, history, references. About This Track 
(inside the individual track editor) stays short and technical, production notes 
only. Visual/video concept moved out of both, kept as internal documentation since 
it's not relevant to the audio release itself.

### Track Credits (FINAL for Bandcamp)
```
Composition, production, vocals: Emmanuel Norambuena
Code generator: Python (librosa, music21, NumPy)
Assistance: Claude (code refactoring, lyrics refinement)
Location: Santiago, Chile
```

### Lyrics (FINAL)
```
[Intro]

[Verse 1]
Singers taunting on pulpit mic
keep working the show
While 2nd floor's assessors
continue the mega-reform

[Verse 2]
In the shadow of concrete giants
where shock ink is warm
Like people's blood running
down where only bikes should run

[Pre-Chorus]
Looking at winged solutions
Watching the model decay
From "The Brick" to the rubble
Just improvising the ruins today

[Chorus]
Winged solutions for a failing frame
The architect would die of shame
We have no place in the design
Just kicking stones against grey walls
We're just wasting time
Kicking stones against grey walls...

[Bridge]
"Those who have power make choises that create poverty"

[Chorus]
Winged solutions for a failing frame
The architect would die of shame
We have no place in the design
Just kicking stones against grey walls
We're just wasting time
Kicking stones against grey walls...

[Post-Chorus]
We're just wasting time
Kicking stones against grey walls...
(Kicking stones against grey walls...)

[Outro]
The masterplan
The mega-reform
The architect would die of shame
Just kicking stones
Just hitting rocks
Against grey walls
They will never stop
```

### Lyrics — Real-World References (internal documentation, not on Bandcamp)
- **"pulpit mic"** → ex-minister Mara Sedini
- **"2nd floor's assessors" / "second floor"** → "los asesores del segundo piso": Chilean political term for the second floor of La Moneda (presidential palace), where presidential advisors work. Common shorthand for the unelected advisors who actually govern behind the elected president.
- **"The Brick" ("El Ladrillo")** → economic policy blueprint by the Chicago Boys, drafted in the weeks before the 1973 coup against Salvador Allende, not under the dictatorship. Put into practice once the dictatorship began, and still the foundation of Chile's economic model.
- **"shock ink"** → the Shock Doctrine (Naomi Klein), the economic shock therapy applied under the dictatorship. "Shock" is a double reference: shock economics AND the shock treatment used in torture during the same period.
- **"concrete giants"** → the grey brutalist buildings of Santiago (San Borja, Los Héroes), the "white elephants" of Chilean modernist/developmentalist architecture, now decaying.
- **"Those who have power make choises that create poverty"** → quote from *Why Nations Fail* by Daron Acemoglu and James A. Robinson. Full quote: "As we will show, poor countries are poor because those who have power make choices that create poverty. They get it wrong not by mistake or ignorance but on purpose."
- **"where only bikes should run"** → the blood spilled on Alameda (Santiago's main avenue), referencing state violence during protests.

### Video Concept (internal documentation only, not on Bandcamp track page)
- **Locations:** Split-screen
  - San Borja, Santiago (decaying brutalist buildings)
  - Humberstone Saltpeter Office, Atacama (ghost town)
- **Intro Visual:**
  - UC Law School clipping from 1973 (audio of Kast 2026 plays over)
  - Alteration of Humberstone sign → "KICKINGSTONES"

### Tags (Bandcamp, already entered)
experimental, post-punk, spoken word, code-composition, ambient, electronic

### References (for internal documentation, not public-facing)
- **Los Prisioneros — "Pateando Piedras" / "El Baile de los que Sobran"** (1986)
- **Molchat Doma** — Belarusian post-punk/cold wave, sovietwave
- **Txefas — "Demasiau"** — Spanish post-punk, existential exhaustion
- **Candelabro — "Fracaso"** / **"Estación Central"** — Chilean generational catharsis

### Naming note
Original working title was "Kicking Stones" alone, directly matching Los Prisioneros' 
"Pateando Piedras." Changed to "Second Floor (Kicking Stones)" to avoid being seen as 
derivative, since Los Prisioneros (especially Jorge González) are iconoclastic reference 
points in Chile and direct homage risks mockery. New title keeps the stones/ruins metaphor, 
adds a San Borja architectural reference (second floor), and reads as distinct.

---

## TRACKS 2-4 (Pending data compilation)

- [ ] Rescue Us — early composition phase, melody base defined, not mastered
- [ ] Medio Limón — lyrics drafted, backing track in development, Spanish language
- [ ] Sin Título — nothing composed yet, only style reference (Lumineers "Ho Hey")

---

## Git & Branches (Emma-HQ repo, internal docs only)

### Current Status (2026-09-24)
- **Main branch:** main
- **Working branch:** claude/song-landing-code-oj18pi
- **Merged PRs:**
  - #1: docs: browser-optimization-for-claude
  - #2: feat: add Bandcamp landing page for DISONANCIAS

### Key Commits
- e524f6d: feat: add MIRROR-CRY DISONANCIAS album project
- 74daada: Merge PR #1 (browser research)
- 5b0c658: feat: add Bandcamp landing page
- 05c1040: Merge PR #2 (landing page)

---

## Next Steps

- [ ] Authorize Claude GitHub App for `mirror-cry` org (or reconnect connector)
- [ ] Push code-only content to `MIRROR-CRY/DISONANCIAS` once authorized
- [ ] Finish Bandcamp draft for "Second Floor (Kicking Stones)" and publish
- [ ] Compile data for Rescue Us (Track 2)
- [ ] Compile data for Medio Limón (Track 3)
- [ ] Compile data for Sin Título (Track 4)
- [ ] Coordinate with RouteNote for Spotify/Apple Music distribution (full album, later)

---

**Important note:** Update this document after EVERY decision.
No using compaction as excuse to lose data. ✅
