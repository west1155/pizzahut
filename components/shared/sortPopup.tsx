'use client';

import React from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useClickAway } from 'react-use';
import { SortArrowIcon } from './icons';

const sortOptions = [
    { name: 'price (high to low)', value: 'price_desc' },
    { name: 'price (low to high)', value: 'price_asc' },
];

export const SortPopup: React.FC = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [open, setOpen] = React.useState(false);
    const ref = React.useRef(null);

    useClickAway(ref, () => setOpen(false));

    const activeValue = searchParams.get('sortBy') || 'price_desc';
    const activeLabel = sortOptions.find(opt => opt.value === activeValue)?.name ?? sortOptions[0].name;

    const onOptionClick = (value: string) => {
        const query = new URLSearchParams(searchParams.toString());
        query.set('sortBy', value);
        router.push(`?${query.toString()}`, { scroll: false });
        setOpen(false);
    };

    return (
        <div className="sort" ref={ref}>
            <div className="sort__label">
                <SortArrowIcon open={open} />
                <b>Sort by:</b>
                <span onClick={() => setOpen(!open)}>{activeLabel}</span>
            </div>
            {open && (
                <div className="sort__popup">
                    <ul>
                        {sortOptions.map((opt) => (
                            <li
                                key={opt.value}
                                onClick={() => onOptionClick(opt.value)}
                                className={activeValue === opt.value ? 'active' : ''}>
                                {opt.name}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
