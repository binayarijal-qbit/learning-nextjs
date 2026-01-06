'use client';

import { useState } from 'react';
import CoffeeCard from './CoffeeCard';

export default function CoffeeGrid({ coffees }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIngredient, setSelectedIngredient] = useState('all');

  // Safety check: ensure coffees is an array
  if (!coffees || !Array.isArray(coffees)) {
    return <div className="error">No coffee data available</div>;
  }

  // Get all unique ingredients using flatMap
  // flatMap explanation:
  // 1. map() would give us: [['ingredient1', 'ingredient2'], ['ingredient3'], ...]
  // 2. flatMap() gives us: ['ingredient1', 'ingredient2', 'ingredient3', ...]
  // It "flattens" the nested arrays into a single array
  const allIngredients = [...new Set(
    coffees.flatMap(coffee => coffee.ingredients || [])
  )];

  // Filter coffees based on search and ingredient
  const filteredCoffees = coffees.filter(coffee => {
    const matchesSearch = coffee.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coffee.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesIngredient = selectedIngredient === 'all' ||
      coffee.ingredients?.includes(selectedIngredient);

    return matchesSearch && matchesIngredient;
  });

  return (
    <div>
      {/* Interactive filters - only work in Client Components */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search coffee..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <select
          value={selectedIngredient}
          onChange={(e) => setSelectedIngredient(e.target.value)}
          className="filter-select"
        >
          <option value="all">All Ingredients</option>
          {allIngredients.map(ingredient => (
            <option key={ingredient} value={ingredient}>
              {ingredient}
            </option>
          ))}
        </select>
      </div>

      <p className="results-count">
        Showing {filteredCoffees.length} of {coffees.length} coffees
      </p>

      {/* Grid of coffee cards */}
      <div className="coffee-grid">
        {filteredCoffees.map(coffee => (
          <CoffeeCard key={coffee.id} coffee={coffee} />
        ))}
      </div>

      {filteredCoffees.length === 0 && (
        <p className="no-results">No coffees found. Try a different search!</p>
      )}
    </div>
  );
}