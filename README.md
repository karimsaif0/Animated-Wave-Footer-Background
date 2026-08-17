# Animated Wave Footer Background

A lightweight, highly customizable animated wave background built as a Framer Code Component by Karim Saif.

## Introduction

**Animated Wave Footer Background** creates a layered horizontal wave made from responsive bars that continuously move with smooth, GPU-friendly transforms. It is designed to add depth and motion to footers, hero sections, landing pages, music/audio interfaces, and other interactive Framer layouts without relying on heavy animation libraries.

The component includes ready-to-use motion presets as well as a full Custom mode for designers who want precise control over the wave behavior.

## Great For

- Animated website footers
- Portfolio websites
- Hero and landing page backgrounds
- SaaS and product websites
- Creative agency websites
- Music and audio-inspired interfaces
- Interactive Framer experiences
- Decorative motion sections

## Features

- 🎛️ **7 motion presets** — Classic, Soft, Energetic, Deep, Minimal, Pulse, and Custom
- 🌊 **4 wave shapes** — Sine, Soft, Triangle, and Square
- ⚡ **Adjustable animation speed** and amplitude
- 📊 **Custom bar count and frequency** controls
- ↔️ **Forward and Reverse** motion directions
- 🎚️ **Phase offset** control
- 🎨 **Solid and Gradient** color modes
- 🌈 **Custom gradient start and end colors**
- 📐 **Wave width, bar spacing, and corner radius** controls
- 🌫️ **Fade Edges** option for softer compositions
- 🖱️ **Hover interaction** with adjustable intensity
- ♿ **ARIA label support** for accessible non-decorative use
- 🚀 **requestAnimationFrame-based animation**
- 👁️ **IntersectionObserver viewport optimization**
- 🧊 **GPU-friendly `translate3d` transforms**
- 🖼️ **Static renderer protection** for Framer Canvas/static rendering
- 📱 **Responsive sizing** using the component bounds

## Framer Preview

Try the component directly in the Framer Marketplace:

**https://www.framer.com/community/marketplace/components/animated-wave-footer/**

## Installation

1. Open the Framer Marketplace link above.
2. Add the component to your Framer project.
3. Place it inside a Frame, Section, or Footer.
4. Resize the component to fit your layout.
5. Choose a preset or switch to **Custom** for detailed motion controls.

## Customization

### Presets

Presets are intended to provide polished starting points:

| Preset | Character |
| --- | --- |
| Classic | Balanced and natural |
| Soft | Calm and subtle |
| Energetic | Fast and expressive |
| Deep | Large, slow movement |
| Minimal | Small and restrained |
| Pulse | Rhythmic and soft |
| Custom | Full manual control |

### Motion

When **Custom** is selected, you can control:

- Bar Count
- Amplitude
- Frequency
- Wave Shape
- Speed
- Direction
- Phase Offset

### Styling

You can customize:

- Solid or Gradient color mode
- Bar color
- Gradient start/end colors
- Background color
- Wave width
- Bar spacing
- Corner radius
- Edge fading

### Interaction

Enable **Interactive** to increase the wave amplitude on hover. The **Hover Intensity** control determines how strong the response feels.

## Performance

The component is intentionally built without a large animation dependency. Animation frames update the rendered bars directly through refs, avoiding React state updates on every frame. The animation also pauses when the component is outside the viewport and does not run in Framer's static renderer.

## Accessibility

The component is decorative by default. If an **ARIA Label** is provided, the component exposes an accessible image role and label. Leave the field empty when the wave is purely decorative.

## File

- `AnimatedWave.tsx` — Framer Code Component source

## Support

Need help, found a bug, or want to suggest an improvement?

**Email:** karimsaif010@gmail.com

You can also use the Framer Marketplace page for the latest version and component information:

**https://www.framer.com/community/marketplace/components/animated-wave-footer/**

## Author

**Karim Saif** — Senior Product Designer & Framer Creator

Made with 💛 by Karim Saif

## License

This repository contains the source for the Animated Wave Footer Background Framer component. Check the repository terms before redistributing or republishing the component.
