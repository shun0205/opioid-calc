'use client';

import * as React from 'react';
import { DRUG_MASTER } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { AlertCircle } from 'lucide-react';

interface DrugSelectorProps {
    value: string;
    onChange: (id: string) => void;
    filterCategory?: 'INJECTION' | 'ORAL' | 'TRANSDERMAL'; // if undefined, how should we handle 'not injection'? Let's add a new prop
    isOralRoute?: boolean; // explicit flag
    label: string;
}

export function DrugSelector({ value, onChange, filterCategory, isOralRoute, label }: DrugSelectorProps) {
    const options = Object.values(DRUG_MASTER).filter(
        (drug) => {
            // If specific filter
            if (filterCategory) return drug.category === filterCategory;
            // If we flagged it's oral route, exclude INJECTION
            if (isOralRoute !== undefined) {
                if (isOralRoute) return drug.category !== 'INJECTION';
                return drug.category === 'INJECTION';
            }
            return true;
        }
    );

    // Fallback to ensuring the selected value exists in options when options change?
    // Let the parent manage state resets when toggles happen.

    const isHydromorphone02 = value === 'HYDROMORPHONE_02';
    const isHydromorphone10 = value === 'HYDROMORPHONE_10';
    const isFentanyl = value === 'FENTANYL';

    return (
        <div className="flex flex-col space-y-2">
            <label className="text-sm font-medium text-gray-700">{label}</label>
            <div className="relative">
                <select
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className={cn(
                        "flex h-[44px] w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-base md:text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 appearance-none",
                        isHydromorphone02 && "border-blue-500 bg-blue-50 ring-blue-500 text-blue-900",
                        isHydromorphone10 && "border-red-500 bg-red-50 ring-red-500 text-red-900 font-bold",
                    )}
                >
                    <option value="" disabled>薬剤を選択してください</option>
                    {options.map((drug) => (
                        <option key={drug.id} value={drug.id}>
                            {drug.name}
                        </option>
                    ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                    <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </div>
            </div>

            {isHydromorphone02 && (
                <div className="flex items-center text-sm text-blue-700 mt-1 min-h-[44px]">
                    <AlertCircle className="w-5 h-5 mr-1" />
                    低濃度 (0.2%) です。投与量に注意してください。
                </div>
            )}
            {isHydromorphone10 && (
                <div className="flex items-center text-sm text-red-600 font-bold mt-1 min-h-[44px]">
                    <AlertCircle className="w-5 h-5 mr-1" />
                    高濃度 (1%) です！インシデントに警戒してください。
                </div>
            )}
            {isFentanyl && (
                <div className="flex items-center text-sm text-orange-600 font-bold mt-1 min-h-[44px]">
                    <AlertCircle className="w-5 h-5 mr-1" />
                    単位は「mcg」・「mg」に注意してください。(注:100mcg=0.1mg)
                </div>
            )}
        </div>
    );
}
