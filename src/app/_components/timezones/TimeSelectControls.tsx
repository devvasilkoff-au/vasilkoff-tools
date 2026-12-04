// src/app/_components/timezones/TimeSelectControls.tsx
"use client";
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import AsyncSelect from 'react-select/async';
import TimezoneSelect, { type ITimezone } from 'react-timezone-select';
import debounce from 'lodash/debounce.js';
import { myTimezoneOption, timezoneStringToITimezoneOption } from './TimzoneOptions';
import cities from './cities';

interface CityOption {
  label: string;
  value: string | null;
}

interface TimeSelectControlsProps {
  addTimezone: (timezone: ITimezone) => void;
  setSelectedTimezones: React.Dispatch<React.SetStateAction<ITimezone[]>>;
}

// Custom styles for react-select that work with dark mode
const getCustomStyles = (isDark: boolean) => ({
  control: (provided: Record<string, unknown>) => ({
    ...provided,
    backgroundColor: isDark ? '#111826' : '#ffffff',
    borderColor: isDark ? '#243247' : '#e5e7eb',
    color: isDark ? '#E6EDF7' : '#0b0f14',
    '&:hover': {
      borderColor: isDark ? '#B7C1CC' : '#a21c1c',
    },
  }),
  menu: (provided: Record<string, unknown>) => ({
    ...provided,
    backgroundColor: isDark ? '#111826' : '#ffffff',
    borderColor: isDark ? '#243247' : '#e5e7eb',
  }),
  option: (provided: Record<string, unknown>, state: { isSelected: boolean; isFocused: boolean }) => ({
    ...provided,
    backgroundColor: state.isSelected
      ? isDark ? '#162233' : '#f4f4f5'
      : state.isFocused
      ? isDark ? '#162233' : '#f4f4f5'
      : isDark ? '#111826' : '#ffffff',
    color: isDark ? '#E6EDF7' : '#0b0f14',
    '&:hover': {
      backgroundColor: isDark ? '#162233' : '#f4f4f5',
    },
  }),
  singleValue: (provided: Record<string, unknown>) => ({
    ...provided,
    color: isDark ? '#E6EDF7' : '#0b0f14',
  }),
  input: (provided: Record<string, unknown>) => ({
    ...provided,
    color: isDark ? '#E6EDF7' : '#0b0f14',
  }),
  placeholder: (provided: Record<string, unknown>) => ({
    ...provided,
    color: isDark ? '#A9B4C4' : '#4b5563',
  }),
});

export default function TimeSelectControls({
  addTimezone,
  setSelectedTimezones
}: TimeSelectControlsProps) {
  const [selectedTimezone, setSelectedTimezone] = useState<ITimezone>(myTimezoneOption);
  const [selectedCity, setSelectedCity] = useState<CityOption | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Detect dark mode
  useEffect(() => {
    const checkDarkMode = () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      setIsDarkMode(isDark);
    };

    checkDarkMode();

    // Watch for theme changes
    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    return () => observer.disconnect();
  }, []);

  // Memoize custom styles to prevent unnecessary re-renders
  const customStyles = useMemo(() => getCustomStyles(isDarkMode), [isDarkMode]);

  const loadCityOptions = useCallback((inputValue: string, callback: (options: CityOption[]) => void) => {
    let filteredOptions: CityOption[] = [];
    for (let city of cities) {
      if (city.label.toLowerCase().includes(inputValue.toLowerCase())) {
        filteredOptions.push(city);
        if (filteredOptions.length === 20) break;
      }
    }
    callback(filteredOptions);
  }, []);

  const debouncedLoadOptions = useMemo(() => debounce(loadCityOptions, 300), [loadCityOptions]);

  const handleAddCityAsTimezone = () => {
    if (selectedCity && selectedCity.value) {
      const timezoneOption = timezoneStringToITimezoneOption(selectedCity.value, selectedCity.label);
      addTimezone(timezoneOption);
    }
  };

  return (
    <div className="mt-4 md:grid md:grid-cols-2 gap-4 w-full max-w-4xl mx-auto">
      <div>
        Select time zone:<br />
        <TimezoneSelect
          instanceId="timezone-select"
          inputId="timezone-select-input"
          className='text-gray-500'
          value={selectedTimezone}
          onChange={setSelectedTimezone}
          styles={customStyles}
        />
        <button onClick={() => addTimezone(selectedTimezone)} className="btn w-full mt-4">Add Timezone</button>
      </div>

      <div className="my-6 md:my-0">
        <div className="flex items-center gap-4 ">
          <div className='w-fit'>OR</div>
          <div className="w-full ml-1">
            Start typing city name:<br />
            <AsyncSelect
              instanceId="city-select"
              inputId="city-select-input"
              className='text-gray-500'
              loadOptions={debouncedLoadOptions}
              defaultOptions
              onChange={setSelectedCity}
              styles={customStyles}
            />
            <button onClick={handleAddCityAsTimezone} className="btn w-full mt-4">Add City</button>
          </div>
        </div>

      </div>

      <div className="col-span-2">
        <button onClick={() => setSelectedTimezones([])} className="btn w-full mt-4">Clear All</button>
      </div>
    </div>
  );

}
