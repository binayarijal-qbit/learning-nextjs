'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CoffeeCard({ coffee }) {
    const [isHovered, setIsHovered] = useState(false);
    const router = useRouter();

    // Handle click to navigate to detail page
    const handleClick = () => {
        router.push(`/coffee/${coffee.id}`);
    };

    return (
        <div
            className="coffee-card"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={handleClick}
            style={{ cursor: 'pointer' }}
        >
            <div className="card-image-wrapper">
                <img
                    src={coffee.image}
                    alt={coffee.title}
                    className={isHovered ? 'zoomed' : ''}
                />
            </div>

            <div className="card-content">
                <h3>{coffee.title}</h3>
                <p className="description">
                    {coffee.description.length > 100
                        ? `${coffee.description.substring(0, 100)}...`
                        : coffee.description}
                </p>

                {/* <div className="ingredients-preview">
                    <strong>Ingredients:</strong>
                    {coffee.ingredients?.length > 0 &&
                        <div className="ingredient-tags">
                            {coffee.ingredients.map((ingredient, idx) => (
                                <span key={idx} className="tag">{ingredient}</span>
                            ))}
                            {coffee.ingredients.length > 3 && (
                                <span className="tag">+{coffee.ingredients.length - 3} more</span>
                            )}
                        </div>
                    }
                </div> */}

                <button
                    className="view-details-btn"
                    onClick={(e) => {
                        e.stopPropagation(); // Prevent card click
                        handleClick();
                    }}
                >
                    View Details →
                </button>
            </div>
        </div>
    );
}