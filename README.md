# odin-Etch-a-Sketch

## Description

This project is a browser-based “sketchpad” inspired by the classic Etch-A-Sketch toy. It allows users to create a dynamic grid of squares, which change color when hovered over, simulating a pixel drawing experience. 

## Features

* Dynamic Grid Creation: By default, a 16×16 grid is generated using JavaScript.

* Hover Effect: Moving the mouse over a square changes its color, leaving a trail.

* Resizable Grid: A button allows the user to input a new number of squares per side (up to 100), regenerating the grid without changing the total container size (960px).

## Technologies Used

HTML

CSS (Flexbox)

JavaScript (DOM manipulation, events)

## Usage

Open index.html in your browser.

Hover over the grid squares to “draw.”

Click the New Grid button to enter a custom grid size (max 100). The existing grid will be replaced.

## Notes

* All grid squares are generated dynamically via JavaScript. No manual HTML divs.

* Flexbox is used to maintain square dimensions and evenly space the divs.

* Borders and margins are carefully managed to prevent layout issues.