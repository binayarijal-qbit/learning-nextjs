
// Cache for 1 hour
export async function getCoffees() {
    const res = await fetch('https://api.sampleapis.com/coffee/hot', {
        next: { revalidate: 3600 } // Cache for 1 hour
    });

    if (!res.ok) {
        throw new Error('Failed to fetch coffees');
    }

    return res.json();
}

// Cache indefinitely (until build or manual revalidation)
export async function getStaticCoffees() {
    const res = await fetch('https://api.sampleapis.com/coffee/hot', {
        cache: 'force-cache'
    });
    return res.json();
}

export async function getLiveCoffees() {
    const res = await fetch('https://api.sampleapis.com/coffee/hot', {
        cache: 'no-store'
    });
    return res.json();
}

// Fetch single coffee by ID
export async function getCoffeeById(id) {
    const res = await fetch(`https://api.sampleapis.com/coffee/hot/${id}`, {
        next: { revalidate: 3600 }
    });

    if (!res.ok) {
        throw new Error(`Failed to fetch coffee with id: ${id}`);
    }

    return res.json();
}

