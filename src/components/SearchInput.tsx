"use client";

import { useState, useEffect, useCallback } from "react";
import { Search } from "lucide-react";

interface SearchInputProps {
  onSearch: (term: string) => void;
  debounceDelay?: number;
}

export default function SearchInput({
  onSearch,
  debounceDelay = 500,
}: SearchInputProps) {
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // debounce value
  const debouncedSearch = useCallback(
    (value: string) => {
      const handler = setTimeout(() => {
        onSearch(value);
        setIsTyping(false);
      }, debounceDelay);

      return () => {
        clearTimeout(handler);
      };
    },
    [onSearch, debounceDelay]
  );

  useEffect(() => {
    if (inputValue.trim() !== "") {
      setIsTyping(true);
    }
    return debouncedSearch(inputValue);
  }, [inputValue, debouncedSearch]);

  return (
    <div className="relative max-w-md">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Search products by name, category, or description..."
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-900"
        />
        {isTyping && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
          </div>
        )}
      </div>
      <p className="text-sm text-gray-500 mt-2">
        Search automatically starts when you stop typing
      </p>
    </div>
  );
}
