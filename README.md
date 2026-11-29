# World News — Sunday, 29 November 2026

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/Ohjangbum/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/Ohjangbum/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

A one-page newspaper front page summing up the world's news of Sunday,
29 November 2026, built for make.fun's
[news-image-20261129](https://make.fun/bounty/news-image-20261129) bounty.

## What's in the image

- **Lead — Taiwan:** voters pass the nuclear referendum 7,434,677 yes to
  4,557,768 no (62%), ending Taiwan's "nuclear-free homeland" energy policy.
- **Taiwan — local elections:** the opposition KMT wins 11 of 22 mayor and
  county posts; the DPP rises from 5 to 10; Taipei mayor Chiang Wan-an is
  re-elected with 53.7%.
- **Strait of Hormuz:** two more tankers explode and catch fire after hitting
  mines near Khasab port, Iran's IRGC Navy says.
- **Kuwait:** two Italian technicians killed by falling debris from intercepted
  drones that hit a military site; a Kuwaiti and a Pakistani wounded.
- **Gaza:** funerals held for the two MSF watchmen killed outside an MSF clinic
  on Friday night; MSF staff killed in Gaza now number 17.
- **Afghanistan:** an explosion at a mining-explosives depot beside a school in
  Asadabad, Kunar, kills 10 and wounds 110, most of them children.
- **Spain — snap election:** Spain votes today; polls open 09:00–20:00 CET,
  38.7 million eligible, 350 Congress seats, 176 for a majority.
- **Ukraine:** President Zelensky confirms the sea-drone strike that sank the
  Russian corvette Merkury on 22 November was conducted without prior
  coordination with European partners.
- **Davis Cup:** Spain beat Great Britain 2–0 in Bologna and are into the final
  — Alcaraz beat Fery 6–2, 6–1.
- **In brief:** hackers breach Cloud One, the US Air Force's flagship cloud
  platform (Reuters); Myanmar airstrikes kill about 60, including 21 at a
  wedding venue in Moe Bye; the 100th Macy's Thanksgiving Day Parade steps off
  on Saturday after its first-ever postponement; a magnitude 5.0 quake strikes
  off Manhattan Beach, Los Angeles, with no major damage; a tribunal rejects
  Argentina's bid to halt oil drilling off the Falkland Islands.

## How it was made

The page is drawn programmatically so every word is exact — no AI image
generator, so no garbled text. `build/page.html` lays out the front page
(nameplate, lead story, world map with story dots, UTC timeline and date
check, six-story grid, KMT/Davis Cup strip, five in-brief items with drawn
scenes, region counts) and `build/render.mjs` screenshots it at 1024×1024 with
Playwright to `entry.png`. 14 stories, 8 regions, 15 drawn scenes.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png, byte-identical on every run
```

`main.ts` (Node 22, standard library only) copies `entry.png` to
`/output/entry.png`. No network.

## License

MIT — see `LICENSE`.
