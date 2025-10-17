'use client'

import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Line, Bar, Radar, Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  RadialLinearScale,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import { convertTemp, getTempSymbol } from '@/utils/units'
import type { HourlyWeather } from '@/types/weather'
import type { TempUnit } from '@/utils/units'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  RadialLinearScale,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

interface WeatherChartsProps {
  hourly: HourlyWeather
  timezone: string
  unit: TempUnit
}

export default function WeatherCharts({ hourly, timezone, unit }: WeatherChartsProps) {
  // Get next 24 hours
  const next24Hours = useMemo(() => {
    return hourly.time.slice(0, 24).map((time, i) => ({
      time,
      temp: hourly.temperature_2m[i],
      feelsLike: hourly.apparent_temperature[i],
      precip: hourly.precipitation[i],
      precipProb: hourly.precipitation_probability[i],
      rain: hourly.rain[i],
      snow: hourly.snowfall[i],
      humidity: hourly.relative_humidity_2m[i],
      windSpeed: hourly.wind_speed_10m[i],
      windDir: hourly.wind_direction_10m[i],
    }))
  }, [hourly])

  // Temperature Chart Data
  const tempChartData = useMemo(() => ({
    labels: next24Hours.map(h => new Date(h.time).toLocaleTimeString('en-US', { hour: '2-digit', timeZone: timezone })),
    datasets: [{
      label: `Temperature (°${getTempSymbol(unit)})`,
      data: next24Hours.map(h => convertTemp(h.temp, unit)),
      borderColor: 'rgba(255, 206, 86, 1)',
      backgroundColor: 'rgba(255, 206, 86, 0.2)',
      fill: true,
      tension: 0.4,
      pointRadius: 4,
      pointHoverRadius: 8,
      pointBackgroundColor: 'white',
      pointBorderWidth: 2
    }, {
      label: `Feels Like (°${getTempSymbol(unit)})`,
      data: next24Hours.map(h => convertTemp(h.feelsLike, unit)),
      borderColor: 'rgba(54, 162, 235, 1)',
      borderDash: [5, 5],
      fill: false,
      tension: 0.4,
      pointRadius: 3
    }]
  }), [next24Hours, unit, timezone])

  // Precipitation Chart Data
  const precipChartData = useMemo(() => ({
    labels: next24Hours.map(h => new Date(h.time).toLocaleTimeString('en-US', { hour: '2-digit', timeZone: timezone })),
    datasets: [{
      label: 'Probability (%)',
      data: next24Hours.map(h => h.precipProb),
      type: 'line' as const,
      borderColor: 'rgba(255, 206, 86, 1)',
      borderWidth: 3,
      fill: false,
      yAxisID: 'y1'
    }, {
      label: 'Rain (mm)',
      data: next24Hours.map(h => h.rain),
      backgroundColor: 'rgba(54, 162, 235, 0.6)',
      borderColor: 'rgba(54, 162, 235, 1)',
      borderWidth: 2,
      yAxisID: 'y'
    }, {
      label: 'Snow (cm)',
      data: next24Hours.map(h => h.snow),
      backgroundColor: 'rgba(200, 230, 255, 0.6)',
      borderColor: 'rgba(200, 230, 255, 1)',
      borderWidth: 2,
      yAxisID: 'y'
    }]
  }), [next24Hours, timezone])

  // Wind Radar Data (aggregate by direction)
  const windRadarData = useMemo(() => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
    const windByDir = directions.map((_, i) => {
      const angle = i * 45
      const speeds = next24Hours
        .filter(h => Math.abs(h.windDir - angle) < 22.5 || Math.abs(h.windDir - angle - 360) < 22.5)
        .map(h => h.windSpeed)
      return speeds.length > 0 ? speeds.reduce((a, b) => a + b, 0) / speeds.length : 0
    })

    return {
      labels: directions,
      datasets: [{
        label: 'Wind Speed (km/h)',
        data: windByDir,
        backgroundColor: 'rgba(54, 162, 235, 0.2)',
        borderColor: 'rgba(54, 162, 235, 1)',
        pointBackgroundColor: 'rgba(54, 162, 235, 1)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(54, 162, 235, 1)'
      }]
    }
  }, [next24Hours])

  // Humidity Gauge Data
  const avgHumidity = Math.round(next24Hours.reduce((sum, h) => sum + h.humidity, 0) / next24Hours.length)
  const humidityData = {
    labels: ['Humidity', 'Remaining'],
    datasets: [{
      data: [avgHumidity, 100 - avgHumidity],
      backgroundColor: ['rgba(54, 162, 235, 0.8)', 'rgba(255, 255, 255, 0.1)'],
      borderColor: ['rgba(54, 162, 235, 1)', 'rgba(255, 255, 255, 0.2)'],
      borderWidth: 2,
    }]
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: 'white', font: { size: 12 } } },
      tooltip: { backgroundColor: 'rgba(0, 0, 0, 0.8)', titleColor: 'white', bodyColor: 'white' }
    },
    scales: {
      x: { ticks: { color: 'white' }, grid: { color: 'rgba(255, 255, 255, 0.1)' } },
      y: { ticks: { color: 'white' }, grid: { color: 'rgba(255, 255, 255, 0.1)' } }
    }
  }

  const precipOptions = {
    ...chartOptions,
    scales: {
      x: chartOptions.scales.x,
      y: {
        ...chartOptions.scales.y,
        position: 'left' as const,
        title: { display: true, text: 'Precipitation (mm)', color: 'white' }
      },
      y1: {
        type: 'linear' as const,
        position: 'right' as const,
        min: 0,
        max: 100,
        ticks: { color: 'white' },
        grid: { drawOnChartArea: false },
        title: { display: true, text: 'Probability (%)', color: 'white' }
      }
    }
  }

  const radarOptions = {
    ...chartOptions,
    scales: {
      r: {
        beginAtZero: true,
        ticks: { color: 'white', backdropColor: 'transparent' },
        grid: { color: 'rgba(255, 255, 255, 0.2)' },
        pointLabels: { color: 'white', font: { size: 12, weight: 'bold' as const } }
      }
    }
  }

  return (
    <div className="mb-8">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-3xl font-bold text-white text-center mb-6"
      >
        📊 Weather Analytics
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Temperature Chart */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="text-white text-xl font-bold mb-4 flex items-center gap-2">
            🌡️ Temperature Journey
          </h3>
          <div className="h-64">
            <Line data={tempChartData} options={chartOptions} />
          </div>
        </motion.div>

        {/* Precipitation Chart */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="text-white text-xl font-bold mb-4 flex items-center gap-2">
            💧 Precipitation Forecast
          </h3>
          <div className="h-64">
            <Line data={precipChartData} options={precipOptions} />
          </div>
        </motion.div>

        {/* Wind Radar */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="text-white text-xl font-bold mb-4 flex items-center gap-2">
            🌪️ Wind Pattern
          </h3>
          <div className="h-64">
            <Radar data={windRadarData} options={radarOptions} />
          </div>
        </motion.div>

        {/* Humidity Gauge */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-6"
        >
          <h3 className="text-white text-xl font-bold mb-4 flex items-center gap-2">
            💦 Humidity Average
          </h3>
          <div className="h-64 flex items-center justify-center relative">
            <div className="w-48 h-48">
              <Doughnut
                data={humidityData}
                options={{
                  ...chartOptions,
                  cutout: '70%',
                  plugins: { ...chartOptions.plugins, legend: { display: false } }
                }}
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-5xl font-black text-white">{avgHumidity}%</div>
                <div className="text-sm text-white/70">Humidity</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
