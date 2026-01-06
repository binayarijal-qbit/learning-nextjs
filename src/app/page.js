import { getCoffees } from '../lib/api';
import CoffeeGrid from '../components/CoffeeGrid';

export default async function HomePage() {
  // Server-side data fetching - no loading state needed!
  const coffees = await getCoffees();
  
  return (
    <div className="container">
      <section className="hero">
        <h1>Welcome to Our Coffee Shop</h1>
        <p>Discover our selection of {coffees.length} hot coffees</p>
      </section>
      
      {/* Pass data to Client Component for interactivity */}
      <CoffeeGrid coffees={coffees} />
    </div>
  );
}