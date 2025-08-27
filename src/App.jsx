import * as React from 'react'
import {useEffect, useState} from 'react'
import MetallicPaint, {
  parseLogoImage
} from "./blocks/Animations/MetallicPaint/MetallicPaint.jsx";
import logo from "./assets/ufomore.svg";

const Component = () => {
  const [imageData, setImageData] = useState(null);

  const [params, setParams] = useState({
    edge: 0,
    patternBlur: 0.005,
    patternScale: 2,
    refraction: 0.015,
    speed: 0.3,
    liquid: 0.07,
  });

  useEffect(() => {
    async function loadDefaultImage() {
      try {
        const response = await fetch(logo);
        const blob = await response.blob();
        const file = new File([blob], "default.png", {type: blob.type});

        const parsedData = await parseLogoImage(file);
        setImageData(parsedData?.imageData ?? null);
      } catch (err) {
        console.error("Error loading default image:", err);
      }
    }

    loadDefaultImage();
  }, []);

  const handleChange = (key, value) => {
    setParams(prev => ({...prev, [key]: value}));
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-slate-900 to-slate-800 text-white p-6">
      {/* Блок с MetallicPaint */}
      <div className="w-[400px] h-[400px] rounded-2xl overflow-hidden shadow-xl mb-8 bg-black flex items-center justify-center">
        <MetallicPaint
          imageData={imageData}
          params={params}
        />
      </div>

      {/* Панель управления */}
      <div className="w-full max-w-xl bg-slate-900/70 rounded-2xl shadow-lg p-6 backdrop-blur">
        <h2 className="text-lg font-semibold mb-4">Настройки эффекта</h2>
        <div className="grid gap-5">
          {[
            {key: "edge", min: 0, max: 1, step: 0.1, format: v => v.toFixed(1)},
            {
              key: "patternBlur",
              min: 0,
              max: 0.1,
              step: 0.001,
              format: v => v.toFixed(3)
            },
            {
              key: "patternScale",
              min: 1,
              max: 5,
              step: 0.1,
              format: v => v.toFixed(1)
            },
            {
              key: "refraction",
              min: 0,
              max: 0.1,
              step: 0.01,
              format: v => v.toFixed(3)
            },
            {
              key: "speed",
              min: 0,
              max: 1,
              step: 0.01,
              format: v => v.toFixed(2)
            },
            {
              key: "liquid",
              min: 0,
              max: 1,
              step: 0.01,
              format: v => v.toFixed(2)
            },
          ].map(({key, min, max, step, format}) => (
            <div key={key}>
              <label className="flex justify-between items-center mb-1 text-sm font-medium">
                <span>{key}</span>
                <span className="text-slate-300">{format(params[key])}</span>
              </label>
              <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={params[key]}
                onChange={(e) => handleChange(key, parseFloat(e.target.value))}
                className="w-full accent-indigo-500 cursor-pointer
                           h-2 rounded-lg appearance-none
                           bg-slate-700
                           [&::-webkit-slider-thumb]:appearance-none
                           [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4
                           [&::-webkit-slider-thumb]:rounded-full
                           [&::-webkit-slider-thumb]:bg-indigo-500
                           [&::-webkit-slider-thumb]:cursor-pointer
                           [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:w-4
                           [&::-moz-range-thumb]:rounded-full
                           [&::-moz-range-thumb]:bg-indigo-500
                           [&::-moz-range-thumb]:cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Component;
