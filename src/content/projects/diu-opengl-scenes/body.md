## Scene Architecture & Coordinate Grid

Both scenes run on a fixed 2D orthographic projection (`150 × 150` for the DIU Knowledge Tower cityscape and `150 × 100` for the Windmill countryside). Every building facade, roof slope, road marking, and vehicle silhouette was mapped manually onto Cartesian coordinates without visual scene editors, video tutorials, or AI code generation.

```mermaid
flowchart LR
  Input["<b>Keyboard Input</b><br/>Up / Down arrow keys"] --> State["<b>Lighting & Sun State</b><br/>Sun elevation & RGB sky/facade channels"]
  Timer["<b>Frame Timer</b><br/>Periodic update loop"] --> Motion["<b>Translation Offsets</b><br/>Bus, cars, and drifting clouds"]
  State --> Render["<b>2D Orthographic Render</b><br/>Layered polygons & trigonometric circles"]
  Motion --> Render
```

## Daffodil Knowledge Tower Scene

Modeled after Daffodil International University's iconic **Knowledge Tower** at the Ashulia campus, this 1,121-line scene layers the academic building's geometric facade, glass panels, campus road, animated DIU bus, passing cars, and drifting clouds. Pressing the up and down arrow keys shifts the sun position and smoothly transitions the sky, grass, road, and building glass colors between bright daytime and night mode.

## Windmill Scenery

The second 525-line lab project renders a multi-layered countryside landscape anchored by detailed 2D windmills, moving clouds, and road traffic. Like the campus cityscape, it uses trigonometric triangle-fan circles for the sun and vehicle wheels and supports interactive keyboard-driven day/night cycling.

## Lessons Learned

Authoring over 1,600 lines of raw coordinate geometry and transformation-stack animations by hand built lasting intuition for how 2D rendering pipelines, matrix isolation, and state-driven frame updates work—fundamentals that still carry over into modern web graphics, layout engines, and UI performance work.
