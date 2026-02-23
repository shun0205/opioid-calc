import * as React from 'react';
import { CompositionProposal } from '@/lib/calculator';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

interface Props {
    proposal: CompositionProposal;
    targetDrugId: string;
}

export function CompositionCard({ proposal, targetDrugId }: Props) {
    const isHydromorphone02 = targetDrugId === 'HYDROMORPHONE_02';
    const isHydromorphone10 = targetDrugId === 'HYDROMORPHONE_10';
    const isFentanyl = targetDrugId === 'FENTANYL';

    return (
        <Card className="mb-3 border-l-4 overflow-hidden relative border-l-primary">
            {proposal.percentOfTarget < 90 && (
                <div className="absolute top-0 right-0 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-bl-lg font-bold">
                    減量提案 (-{Math.round(100 - proposal.percentOfTarget)}%)
                </div>
            )}
            {proposal.percentOfTarget >= 90 && proposal.percentOfTarget <= 110 && (
                <div className="absolute top-0 right-0 bg-green-100 text-green-800 text-xs px-2 py-1 rounded-bl-lg font-bold">
                    等価提案 (約{Math.round(proposal.percentOfTarget)}%)
                </div>
            )}
            {proposal.percentOfTarget > 110 && (
                <div className="absolute top-0 right-0 bg-red-100 text-red-800 text-xs px-2 py-1 rounded-bl-lg font-bold">
                    増量注意 (+{Math.round(proposal.percentOfTarget - 100)}%)
                </div>
            )}

            <CardContent className="p-4 pt-6">
                <div className="flex justify-between items-center mb-3">
                    <div className="text-lg font-bold">
                        流量: <span className="text-2xl text-primary">{proposal.flowRateMlHr.toFixed(2)}</span> <span className="text-sm font-normal text-muted-foreground">mL/hr</span>
                    </div>
                    <div className="text-right">
                        <div className="text-sm text-muted-foreground">予定投与量</div>
                        <div className="font-bold">
                            {proposal.dailyDoseMg.toFixed(2)} {isFentanyl ? <span className="text-red-600">mcg</span> : 'mg'}/day
                        </div>
                    </div>
                </div>

                <div className="bg-gray-50 rounded p-3 text-sm flex flex-col gap-1 border">
                    <div className="flex justify-between font-bold text-gray-700 pb-1 border-b border-gray-200">
                        <span>シリンジ組成 (総量10mL)</span>
                    </div>
                    <div className="flex justify-between items-center pt-1">
                        <span className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-blue-500 inline-block"></span>
                            薬剤
                        </span>
                        <span className="font-mono text-base font-bold">
                            {proposal.drugVolumeMl.toFixed(1)} <span className="text-xs font-normal">mL</span>
                        </span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-gray-300 inline-block"></span>
                            生理食塩水
                        </span>
                        <span className="font-mono text-base font-bold text-gray-600">
                            {proposal.salineVolumeMl.toFixed(1)} <span className="text-xs font-normal">mL</span>
                        </span>
                    </div>
                </div>

                {isHydromorphone02 && (
                    <p className="text-xs text-blue-600 mt-2 font-bold flex items-center gap-1">
                        <span className="inline-block w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
                        【0.2%】青色シールの薬剤を使用
                    </p>
                )}
                {isHydromorphone10 && (
                    <p className="text-xs text-red-600 mt-2 font-bold flex items-center gap-1">
                        <span className="inline-block w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
                        【1% (高濃度)】赤色シールの薬剤を使用。取り違え注意！
                    </p>
                )}
            </CardContent>
        </Card>
    );
}
