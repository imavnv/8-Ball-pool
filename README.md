# 8 Ball Pool Game

A 2D 8 ball pool game built with JavaScript and HTML5 Canvas. I built this while following tutorials to learn how elastic collisions work in 2D by actually implementing them.


![Screenshot](./assets/sprites/Screenshot.png)

## Features
- Two-player turn-based gameplay (Red vs Yellow)
- Realistic ball-to-ball and ball-to-wall elastic collisions
- Aim and shoot with the cue stick, with adjustable power
- Pocket detection and score tracking
- Pocketing the black 8 ball

## How to Play
1. Move the mouse to aim the cue stick around the white ball.
2. Hold and drag (or use the power bar on the left) to set shot power.
3. Release to shoot.
4. Pot all your balls (Red or Yellow), then pot the black ball to win.

## How to Run
1. Clone the repo:
   ```bash
   git clone <your-repo-url>
   cd <project-folder>
   ```
2. Start a local server (needed so assets load):
   ```bash
   python3 -m http.server 8000
   ```
3. Open `http://localhost:8000` in your browser.

## Project Structure
| File | Purpose |
|------|---------|
| `index.html` | Entry point |
| `game.js` | Main game loop and logic |
| `Gameworld.js` | Manages balls, stick, and table state |
| `WhiteBall.js` | Cue ball behaviour |
| `Stick.js` | Cue stick aiming and shooting |
| `Vector2.js` | 2D vector math helper |
| `canvas.js` | Canvas drawing helpers |
| `color.js` | Color definitions |
| `assests.js` | Asset loading |
| `input/` | Mouse input handling |
| `assets/` | Sprites and images |

## What I Learned
- Elastic collision between circles in 2D
- Vector math (dot product, normalization, reflection)
- The game loop and frame-based animation
- Organizing a project into separate modules



