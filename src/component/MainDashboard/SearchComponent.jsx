import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, Loader2 } from 'lucide-react';
import { useDebounce } from '../../hooks/useDebounce';

const SearchComponent = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  const searchRef = useRef(null);
  const inputRef = useRef(null);

  const debouncedQuery = useDebounce(query, 350);

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  // Save recent searches to localStorage
  const saveRecentSearch = (searchTerm) => {
    const updated = [searchTerm, ...recentSearches.filter(s => s !== searchTerm)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
  };

  // Search API call
  useEffect(() => {
    const searchProducts = async () => {
      if (!debouncedQuery.trim()) {
        setResults([]);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      try {
        const response = await fetch(`http://localhost:5001/api/products/search?query=${encodeURIComponent(debouncedQuery.trim())}`);
        const data = await response.json();

        if (data.success) {
          setResults(data.results);
        } else {
          setResults([]);
        }
      } catch (error) {
        console.error('Search error:', error);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    };

    searchProducts();
  }, [debouncedQuery]);

  // Handle input change
  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    setSelectedIndex(-1);
    setShowDropdown(true);
  };

  // Handle search submission
  const handleSearch = (searchTerm = query) => {
    if (searchTerm.trim()) {
      saveRecentSearch(searchTerm.trim());
      navigate(`/products?search=${encodeURIComponent(searchTerm.trim())}`);
      setShowDropdown(false);
      setQuery('');
    }
  };

  // Handle key navigation
  const handleKeyDown = (e) => {
    if (!showDropdown) return;

    const totalItems = results.length + (recentSearches.length > 0 ? recentSearches.length + 1 : 0);

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % totalItems);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev <= 0 ? totalItems - 1 : prev - 1);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0) {
          if (selectedIndex < results.length) {
            // Product result
            const product = results[selectedIndex];
            navigate(`/product/${product.slug}`);
            setShowDropdown(false);
            setQuery('');
          } else {
            // Recent search
            const recentIndex = selectedIndex - results.length - (recentSearches.length > 0 ? 1 : 0);
            if (recentIndex >= 0 && recentIndex < recentSearches.length) {
              handleSearch(recentSearches[recentIndex]);
            }
          }
        } else {
          handleSearch();
        }
        break;
      case 'Escape':
        setShowDropdown(false);
        setSelectedIndex(-1);
        inputRef.current?.blur();
        break;
    }
  };

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowDropdown(false);
        setSelectedIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Clear recent searches
  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem('recentSearches');
  };

  // Remove single recent search
  const removeRecentSearch = (searchTerm) => {
    const updated = recentSearches.filter(s => s !== searchTerm);
    setRecentSearches(updated);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
  };

  const getItemIndex = (type, index) => {
    if (type === 'product') return index;
    if (type === 'recent') return results.length + (recentSearches.length > 0 ? 1 : 0) + index;
    return -1;
  };

  return (
    <div ref={searchRef} className="relative flex-1 max-w-2xl mx-8">
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          placeholder="I'm searching for..."
          value={query}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setShowDropdown(true)}
          className="w-full text-lg px-4 py-3 pl-12 pr-12 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
        />
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />

        {query && (
          <button
            onClick={() => {
              setQuery('');
              setResults([]);
              setShowDropdown(false);
              inputRef.current?.focus();
            }}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {isLoading && (
          <div className="absolute right-12 top-1/2 transform -translate-y-1/2">
            <Loader2 className="w-5 h-5 text-gray-400 animate-spin" />
          </div>
        )}
      </div>

      {/* Dropdown */}
      {showDropdown && (query || recentSearches.length > 0) && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
          {/* Search Results */}
          {query && (
            <>
              {isLoading ? (
                <div className="p-4 text-center text-gray-500">
                  <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2" />
                  Searching...
                </div>
              ) : results.length > 0 ? (
                <div className="py-2">
                  {results.map((product, index) => (
                    <div
                      key={product._id}
                      onClick={() => {
                        navigate(`/product/${product.slug}`);
                        setShowDropdown(false);
                        setQuery('');
                      }}
                      className={`flex items-center px-4 py-3 hover:bg-gray-50 cursor-pointer ${
                        selectedIndex === getItemIndex('product', index) ? 'bg-red-50' : ''
                      }`}
                    >
                      <img
                        src={product.image || '/placeholder-product.png'}
                        alt={product.name}
                        className="w-12 h-12 object-cover rounded-md mr-3"
                        onError={(e) => {
                          e.target.src = '/placeholder-product.png';
                        }}
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900 line-clamp-2">
                          {product.name}
                        </p>
                        <p className="text-sm text-gray-600">₹{product.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : query && !isLoading ? (
                <div className="p-4 text-center text-gray-500">
                  No product found
                </div>
              ) : null}
            </>
          )}

          {/* Recent Searches */}
          {!query && recentSearches.length > 0 && (
            <div className="border-t border-gray-100">
              <div className="flex items-center justify-between px-4 py-2 bg-gray-50">
                <span className="text-sm font-medium text-gray-700">Recent Searches</span>
                <button
                  onClick={clearRecentSearches}
                  className="text-xs text-red-600 hover:text-red-700"
                >
                  Clear all
                </button>
              </div>
              {recentSearches.map((search, index) => (
                <div
                  key={search}
                  className={`flex items-center justify-between px-4 py-3 hover:bg-gray-50 cursor-pointer ${
                    selectedIndex === getItemIndex('recent', index) ? 'bg-red-50' : ''
                  }`}
                  onClick={() => handleSearch(search)}
                >
                  <div className="flex items-center">
                    <Search className="w-4 h-4 text-gray-400 mr-3" />
                    <span className="text-sm text-gray-700">{search}</span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeRecentSearch(search);
                    }}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchComponent;
