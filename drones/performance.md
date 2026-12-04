# Drone game — performance notes (2026-11-21)

## What was measured
Chrome on this desktop, which has no graphics card, so every pixel is painted by the processor. That makes it a
worst case: on a normal computer Chrome paints the canvas on the graphics card and all of the numbers below shrink a lot.
Window 1920 x 1080. "Frame time" is the whole frame as the browser sees it; "game code" is only the JavaScript in the page.

| situation | before | after |
|---|---|---|
| start, screen still dark | 47 ms/frame (21 fps) | 16.5 ms/frame (60 fps, the browser's cap) |
| everything lit, over the lagoon, 9 m up | 79 ms/frame (13 fps) | 28 ms/frame (35 fps) |
| game code (physics, input, issuing the drawing) | 0.1–0.2 ms | 0.04–0.1 ms |

## Where the time went
The game's own code is negligible. Nearly all the time is the browser painting full-screen layers, once per frame:
1. the whole 2000 x 2000 ground picture drawn rotated and scaled onto the screen;
2. a second 2000 x 2000 picture (the "what has been surveyed" mask) combined with the first, pixel by pixel, over the whole screen;
3. a dimming layer over everything but the live rectangle;
4. 102 grid lines and the map outline, re-drawn every frame;
5. the finished frame composited onto the page (unavoidable).
Removing the mask alone saved 22 ms; removing the mask, the ground and the grid left 23 ms — i.e. the screen-sized passes are the cost, not any one clever thing.

## What was changed
- One "seen" picture of the map now holds the ground surveyed so far, already dimmed. Each frame draws that picture once,
  plus the bright live rectangle (a small clipped copy). The mask pass and the dimming pass are gone.
- Grid lines, the map outline and the helipad are painted into the ground picture once at load instead of every frame.
- The screen canvas is opaque (no transparency to blend with the page) and "desynchronized" (lower input-to-screen latency).
- Nothing changed in how the game looks or plays.

## How to get more, if ever needed
- The frame rate is capped at the monitor's refresh rate by the browser (requestAnimationFrame); 60 fps on a 60 Hz screen is the maximum,
  144 on a 144 Hz screen. Nothing in the page can exceed that, and nothing needs to.
- Check chrome://gpu says "Canvas: Hardware accelerated". If it says software, that alone costs more than everything else combined.
- Draw only the visible part of the map picture (crop the source rectangle) — helps most when zoomed in.
- Cap the device pixel ratio at 1 on very high-resolution screens (4K, Retina) — quarter the pixels, at the cost of some crispness.
- Move the ground drawing to WebGL — the biggest possible win, but a rewrite of the drawing code; not worth it for this game.
