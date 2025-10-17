# 🌈 Weather Experience

A stunning, production-ready weather dashboard built with Next.js 15, TypeScript, Tailwind CSS, Chart.js, and Framer Motion. Features real-time weather data from Open-Meteo API with beautiful animations and interactive visualizations.

## ✨ Features

### Core Features
- 🌍 **Smart Search** - Autocomplete with country flags, favorites, and recent history
- 📍 **GPS Location** - Automatic detection of your current location
- 🎲 **Random City** - Discover weather in random cities worldwide
- 🎨 **Dynamic Themes** - Background changes based on weather conditions
- 📊 **Interactive Charts** - Temperature, precipitation, wind, and humidity visualizations
- 📅 **7-Day Forecast** - Beautiful forecast cards with "Best Day" algorithm
- 👔 **Outfit Recommender** - Smart clothing suggestions based on weather
- ⏰ **Time Machine** - View historical weather comparisons
- 🌡️ **Multi-Unit Support** - Toggle between Celsius, Fahrenheit, and Kelvin
- ⚡ **Real-time Data** - Powered by Open-Meteo API (no API key required!)

### Visual Effects
- 🎬 **Cinematic Weather Backgrounds** - Realistic animated backgrounds with 2000+ particles
  - Canvas-based particle system (60fps performance)
  - Seasonal color palettes (spring, summer, autumn, winter)
  - Dynamic sun/moon with atmospheric glow
  - Multi-layer clouds with parallax depth
  - Lightning with screen flash effects
  - Heat shimmer, frost particles, fog layers
- 🌧️ **Enhanced Particles** - Rain, snow, lightning with parallax depth layers
- 🍂 **Seasonal Effects** - Cherry blossoms, autumn leaves, butterflies
- 🌙 **Night Sky** - Twinkling stars, aurora borealis for cold regions
- ❄️ **Weather Details** - Icicles, fog effects, frosted edges
- 🎄 **Holiday Themes** - Auto-detects and displays holiday decorations
- 🌈 **Rainbow Mode** - Easter egg activated by Konami Code

### Interactive Elements
- 🔊 **Sound Effects** - Optional UI sounds (click, success, whoosh)
- 🎯 **Animated Counter** - Smooth temperature transitions
- 🕐 **Ticking Clock** - Real-time clock with timezone support
- 🎬 **Smooth Animations** - Framer Motion powered transitions
- 🖱️ **Mouse Interaction** - Particles respond to cursor movement

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
\`\`\`bash
git clone https://github.com/yourusername/weather-experience.git
cd weather-experience
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### 🎬 Interactive Demo

Test all weather conditions, seasons, and visual effects:

```bash
npm run dev
```

Navigate to [http://localhost:3000/demo](http://localhost:3000/demo)

The demo includes:
- All 23 Open Meteo weather codes
- Season toggle (spring, summer, autumn, winter)
- Day/Night switching
- Temperature slider (-30°C to 50°C)
- Quick preset scenarios
- Live preview of cinematic backgrounds

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (React 18)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Charts**: Chart.js + react-chartjs-2
- **Icons**: Lucide React
- **API**: Open-Meteo (free, no key required)

## 📦 Project Structure

\`\`\`
weather-experience/
├── app/
│   ├── globals.css          # Global styles & theme variables
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Main application page
├── components/
│   ├── SearchBar.tsx         # Smart search with autocomplete
│   ├── WeatherHero.tsx       # Current weather display
│   ├── ForecastGallery.tsx   # 7-day forecast cards
│   ├── WeatherCharts.tsx     # Chart.js visualizations
│   ├── OutfitRecommender.tsx # Clothing suggestions
│   └── WeatherParticles.tsx  # Animated weather effects
├── types/
│   └── weather.ts            # TypeScript interfaces
├── utils/
│   ├── api.ts                # API functions
│   ├── weatherCodes.ts       # WMO weather code mappings
│   └── units.ts              # Unit conversion utilities
└── public/
    └── ...                   # Static assets
\`\`\`

## 🎯 Key Features Explained

### Smart Search
- Autocomplete with population data
- Save favorites and recent searches (localStorage)
- GPS location detection
- Coordinates display

### Best Day Algorithm
The forecast gallery highlights the "best" day based on:
- Temperature comfort (optimal: 18-24°C)
- Precipitation probability
- Weather conditions
- UV index
- Wind speed
- Sunshine duration

### Dynamic Backgrounds
Automatically changes based on:
- Weather condition (clear, cloudy, rainy, snowy, storm)
- Time of day (day/night)

### Interactive Charts
1. **Temperature Line Chart** - 24-hour temperature and feels-like
2. **Precipitation Bar Chart** - Rain/snow amounts with probability
3. **Wind Radar Chart** - Wind speed by direction (8 compass points)
4. **Humidity Gauge** - Average humidity doughnut chart

## 🌐 API Information

This app uses the free [Open-Meteo API](https://open-meteo.com/):
- ✅ No API key required
- ✅ No rate limits for reasonable use
- ✅ Worldwide coverage
- ✅ 7-16 day forecasts
- ✅ Hourly data
- ✅ Historical data

## 🎨 Customization

### Adding Custom Themes
Edit `app/globals.css` to add new weather-based themes:

\`\`\`css
:root {
  --custom-gradient: linear-gradient(135deg, #color1 0%, #color2 100%);
  --custom-primary: #color;
}
\`\`\`

### Modifying Outfit Recommendations
Edit `components/OutfitRecommender.tsx` to customize temperature ranges and suggestions.

### Changing Chart Colors
Update Chart.js colors in `components/WeatherCharts.tsx`.

## 📱 Responsive Design

Fully responsive design that works on:
- 📱 Mobile phones
- 📱 Tablets
- 💻 Desktops
- 🖥️ Large displays

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms

Build the production version:
\`\`\`bash
npm run build
npm start
\`\`\`

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🙏 Credits

- Weather data: [Open-Meteo API](https://open-meteo.com/)
- Icons: [Lucide React](https://lucide.dev/)
- Charts: [Chart.js](https://www.chartjs.org/)
- Animations: [Framer Motion](https://www.framer.com/motion/)

## 🐛 Known Issues

None at this time! Report issues on GitHub.

## 🔮 Future Enhancements

- [ ] Weather alerts/warnings
- [ ] Air quality index
- [ ] Moon phase calendar
- [ ] Weather maps
- [ ] Push notifications
- [ ] PWA support
- [ ] Dark/light mode toggle
- [ ] Multiple location tracking

## 💬 Support

For support, open an issue on GitHub or contact the maintainers.

---

Built with ❤️ using Next.js, TypeScript, and Open-Meteo API
