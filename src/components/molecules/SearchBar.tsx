import { useState, useCallback } from 'react';
import { Search, X } from 'lucide-react';

// ============================================
// SEARCH BAR
// CONCEPT: Debouncing — We don't want to fire an API call on every
// keystroke. Debouncing waits until the user STOPS typing for 300ms
// before triggering the search. This reduces API calls dramatically.
// ============================================

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder = 'Search by driver name or alert ID...' }: SearchBarProps) {
  const [localValue, setLocalValue] = useState(value);
  const timeoutRef = useState<ReturnType<typeof setTimeout> | null>(null);

  // Debounced change handler
  const handleChange = useCallback(
    (newValue: string) => {
      setLocalValue(newValue);

      // Clear previous timeout
      if (timeoutRef[0]) clearTimeout(timeoutRef[0]);

      // Set new timeout — fires onChange after 300ms of no typing
      timeoutRef[0] = setTimeout(() => {
        onChange(newValue);
      }, 300);
    },
    [onChange, timeoutRef]
  );

  const handleClear = () => {
    setLocalValue('');
    onChange('');
  };

  return (
    <div className="relative">
      <Search
        className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
        aria-hidden="true"
      />
      <input
        type="text"
        value={localValue}
        onChange={(e) => handleChange(e.target.value)}
        placeholder={placeholder}
        className="
          w-full pl-10 pr-10 py-2.5 rounded-lg border border-gray-300
          text-sm text-gray-900 placeholder-gray-400
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
          transition-all duration-200
        "
        aria-label="Search alerts"
      />
      {localValue && (
        <button
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          aria-label="Clear search"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}