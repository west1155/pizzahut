'use client';

import React from 'react';
import { Filters } from '../filters';
import { Settings2, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useClickAway } from 'react-use';

interface Props {
    className?: string;
}

export const PizzaOptionsModal: React.FC<Props> = ({ className }) => {
    const [open, setOpen] = React.useState(false);
    const ref = React.useRef(null);

    useClickAway(ref, () => {
        setOpen(false);
    });

    return (
        <div className={cn('relative', className)} ref={ref}>
            <button
                className={cn(
                    "flex items-center gap-2 whitespace-nowrap font-bold rounded-[30px] px-[30px] py-[13px] transition-colors",
                    open ? "bg-[#282828] text-white" : "bg-[#f9f9f9] hover:bg-[#f4f4f4]"
                )}
                onClick={() => setOpen(!open)}
            >
                <Settings2 size={16} />
                Filters
            </button>

            <div className={cn(
                "absolute top-10 left-0 z-50 w-[350px] bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 transition-all duration-300 origin-top-left",
                open ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible pointer-events-none"
            )}>
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
                    <span className="font-bold text-lg">Filters</span>
                    <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                        <X size={20} />
                    </button>
                </div>

                <div className="max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
                    <Filters className="pt-0" />
                </div>
            </div>
        </div>
    );
};
