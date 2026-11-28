# Sum up 27 November's world news in one image

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127)

A one-image summary of the world's news on Friday 27 November 2026: the EU summit's failure on the budget and the Ukraine loan, Russian threats to Ukraine's grid, the strike on an MSF clinic in Gaza, Serbia's student candidate, Estonia's border closures, the Iran-war energy shock, Uganda's mRNA Ebola vaccine trial, the UN's 16 hunger hotspots and a storm-hit US Black Friday.

The poster is drawn by hand in `poster.svg`, rendered to `entry.png` by `render.sh` (headless Chrome), and `main.ts` copies it to `/output/entry.png`.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
