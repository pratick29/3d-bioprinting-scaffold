# 3D Bioprinting Scaffold

An interactive React + Vite frontend for exploring 3D bioprinting, biomimetic scaffold design, and tissue engineering workflows. The project combines research-style content with browser-based 3D visualization demos and a simple scaffold-oriented G-code generator.

## Highlights

- Responsive single-page interface with animated sections
- 3D bioprinting simulation powered by Plotly
- Biomimetic scaffold generator with vascular network visualization
- Demo G-code generator for printable scaffold paths
- Research, materials, FAQ, team, and contact sections
- Tailwind CSS styling with Framer Motion transitions

## Project Structure

The app is composed of reusable sections in `src/components/`:

- `Navbar`, `Hero`, `About`, `Technology`
- `BioprintingAnimation`, `BiomimeticScaffold`, `GCodeGenerator`
- `Statistics`, `MaterialsLibrary`, `Process`, `Applications`
- `Research`, `Team`, `FAQ`, `Contact`, `Footer`

## Tech Stack

- React 18
- Vite 5
- Tailwind CSS 3
- Framer Motion
- Plotly with `react-plotly.js`

## Getting Started

### Prerequisites

- Node.js 18+ recommended
- npm

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### Build for Production

```bash
npm run build
```

### Preview the Production Build

```bash
npm run preview
```

## Customization

- Update content in `src/components/`
- Adjust shared styling in `src/index.css`
- Edit theme colors in `tailwind.config.js`
- Tune bundling behavior in `vite.config.js`

## Notes

- This is a frontend-only project with no backend or database layer.
- The Plotly-based 3D sections make the bundle fairly large; lazy loading would be a good future improvement.

## License

This project is currently best treated as educational or portfolio work unless you add a specific license.
