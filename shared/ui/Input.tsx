"use client";
import React, { useState } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  type?: string;
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: number | string;
}

const Input: React.FC<InputProps> = ({
  label,
  type = "text",
  min = 0,
  max = 100,
  step = 1,
  defaultValue = 0,
  ...props
}) => {
  const [innerValue, setInnerValue] = useState(defaultValue);

  // обычный текст/число
  if (type === "text" || type === "number") {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm text-gray-300 uppercase tracking-wide">
            {label}
          </label>
        )}
        <input
          type={type}
          className="w-full bg-white rounded-lg border px-3 py-2"
          {...props}
        />
      </div>
    );
  }

  // наш range-number
  if (type === "range-number") {
    const labelText =
      label ??
      (props.name === 'initial'
        ? 'Initial amount'
        : props.name === 'months'
        ? 'Investment term (months)'
        : props.name === 'monthly'
        ? 'Monthly contribution'
        : undefined);
    const isControlled = props.value !== undefined;
    const currentValue = isControlled ? Number(props.value) : Number(innerValue);
    const progress =
      ((currentValue - Number(min)) / (Number(max) - Number(min))) * 100;

    return (
      <div className="w-full">
        {labelText && (
          <label className="block mb-2 text-sm text-gray-300 uppercase tracking-wide">
            {labelText}
          </label>
        )}
        <div className="bg-gray-100 rounded-2xl px-4 py-4 relative">
          <div className="text-[18px] font-regular text-gray-800">{currentValue}</div>
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={currentValue}
            onChange={(e) => {
              if (!isControlled) setInnerValue(Number(e.target.value));
              props.onChange?.(e);
            }}
            className="range w-[95%] bg-green-100 absolute bottom-[8px]"
            style={
              {
                "--progress": `${progress}%`,
              } as React.CSSProperties
            }
          />
          <style jsx>{`
            .range {
              -webkit-appearance: none;
              appearance: none;
              width: 94%;
              height: 4px;
              border-radius: 4px;
              background: linear-gradient(
                to right,
                
                #16a34a var(--progress),
                #B5E4CE var(--progress),
                #B5E4CE 100%
              );
              cursor: pointer;
              outline: none;
            }
            .range::-webkit-slider-thumb {
              -webkit-appearance: none;
              appearance: none;
              width: 8px;
              height: 8px;  
              border-radius: 50%;
              background: #16a34a;

              
              cursor: pointer;
            }
            .range::-moz-range-thumb {
              width: 8px;
              height: 8px;
              border-radius: 50%;
              background: #16a34a;
              cursor: pointer;
            }
          `}</style>
        </div>
      </div>
    );
  }

  return null;
};

export default Input;
