import { getCoffeeById, getCoffees } from '@/lib/api';
import BackButton from '@/components/BackButton';
import { notFound } from 'next/navigation';

// Generate static params for all coffee IDs
export async function generateStaticParams() {
    const coffees = await getCoffees();
    return coffees.map(coffee => ({
        id: coffee.id.toString(),
    }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }) {
    const resolvedParams = await params;  // Unwrap the Promise first
    const coffee = await getCoffeeById(resolvedParams.id);

    return {
        title: `${coffee.title} - Coffee Shop`,
        
    };
}

export default async function CoffeeDetailPage({ params }) {
    // Server-side fetch with the specific ID
    let coffee
    try {
        const resolvedParams = await params;  // Unwrap the Promise first
        coffee = await getCoffeeById(resolvedParams.id);
    } catch (error) {
        notFound(); // Show 404 page
    }

    if (!coffee.ingredients) {
        return <div>Coffee not found</div>;
    }

    return (
        <div className="container">
            <BackButton />

            <div className="coffee-detail">
                <div className="detail-image">
                    <img src={coffee.image} alt={coffee.title} />
                </div>

                <div className="detail-content">
                    <h1>{coffee.title}</h1>
                    <p className="description">{coffee.description}</p>

                    <div className="ingredients-section">
                        <h2>Ingredients</h2>
                        <ul className="ingredients-list">
                            <li> <span className="checkmark">✓</span>
                                {coffee.ingredients}
                            </li>
                        </ul>
                    </div>

                    <div className="coffee-meta">
                        <p><strong>Coffee ID:</strong> #{coffee.id}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}