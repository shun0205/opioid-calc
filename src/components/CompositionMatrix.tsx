import { MatrixData } from '@/lib/calculator';
import { Card, CardContent } from './ui/card';

interface Props {
    matrix: MatrixData;
    targetDrugId: string;
    totalVolume: number;
}

export function CompositionMatrix({ matrix, targetDrugId, totalVolume }: Props) {
    const isHydromorphone02 = targetDrugId === 'HYDROMORPHONE_02';
    const isHydromorphone10 = targetDrugId === 'HYDROMORPHONE_10';
    const isFentanyl = targetDrugId === 'FENTANYL';

    const getCellColor = (percent: number) => {
        if (percent < 80) return 'bg-blue-50 text-blue-900 border-blue-200';
        if (percent > 120) return 'bg-red-50 text-red-900 border-red-200';
        if (percent >= 90 && percent <= 110) return 'bg-green-100 text-green-900 border-green-300 font-bold'; // closest match
        return 'bg-green-50 text-green-800 border-green-200'; // okay match
    };

    return (
        <Card className="mb-3 overflow-hidden border-primary border-2">
            <CardContent className="p-0">
                <div className="bg-primary text-primary-foreground px-4 py-2 text-sm font-bold flex justify-between">
                    <span>シリンジ組成設計 (総量{totalVolume}mL)</span>
                    <span>縦: 流量 / 横: 薬剤量</span>
                </div>

                <div className="p-2 overflow-x-auto">
                    <table className="w-full text-center border-collapse">
                        <thead>
                            <tr>
                                <th className="p-2 text-xs text-muted-foreground w-1/5 border-b border-r bg-gray-50 sticky left-0 z-10 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                                    流量 \ 薬剤
                                </th>
                                {matrix.drugVolumes.map(vol => (
                                    <th key={vol} className="p-2 border-b text-sm font-bold bg-gray-50">
                                        <div className="flex flex-col">
                                            <span>{vol.toFixed(1)}mL</span>
                                            <span className="text-[10px] text-gray-500 font-normal mt-0.5">生食{(totalVolume - vol).toFixed(1)}mL</span>
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {matrix.flowRates.map(flowRate => (
                                <tr key={flowRate}>
                                    <td className="p-2 border-r border-b text-sm font-bold bg-gray-50 whitespace-nowrap sticky left-0 z-10 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                                        {flowRate.toFixed(2)}
                                        <span className="text-[10px] text-gray-500 font-normal ml-1 space-y-1 block leading-tight">mL/hr</span>
                                    </td>
                                    {matrix.drugVolumes.map(vol => {
                                        const cell = matrix.cells[`${vol}-${flowRate}`];
                                        if (!cell) return <td key={vol} className="border-b"></td>;

                                        return (
                                            <td key={vol} className={`p-1 border-b`}>
                                                <div className={`rounded-md border p-1 h-full flex flex-col justify-center items-center ${getCellColor(cell.percentOfTarget)}`}>
                                                    <span className="text-sm">
                                                        {cell.dailyDoseMg.toFixed(2)}
                                                        <span className="text-[10px] ml-0.5">{isFentanyl ? 'mcg' : 'mg'}</span>
                                                    </span>
                                                    <span className="text-[10px] opacity-80 mt-0.5">{cell.percentOfTarget.toFixed(0)}%</span>
                                                </div>
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="px-4 pb-4 pt-2">
                    {/* Legend */}
                    <div className="flex gap-2 text-[10px] justify-end mb-3 font-medium">
                        <div className="flex items-center"><span className="w-3 h-3 bg-blue-50 border border-blue-200 rounded-full mr-1"></span> &lt;80% (減量)</div>
                        <div className="flex items-center"><span className="w-3 h-3 bg-green-100 border border-green-300 rounded-full mr-1"></span> ～100% (等価)</div>
                        <div className="flex items-center"><span className="w-3 h-3 bg-red-50 border border-red-200 rounded-full mr-1"></span> &gt;120% (増量)</div>
                    </div>

                    {isHydromorphone02 && (
                        <p className="text-xs text-blue-600 font-bold flex items-center gap-1 border border-blue-200 bg-blue-50 p-2 rounded-md">
                            <span className="inline-block w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
                            【0.2%】青色シールの薬剤を使用してください
                        </p>
                    )}
                    {isHydromorphone10 && (
                        <p className="text-xs text-red-600 font-bold flex items-center gap-1 border border-red-200 bg-red-50 p-2 rounded-md">
                            <span className="inline-block w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
                            【1% (高濃度)】赤色シールの薬剤を使用。取り違え注意！
                        </p>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
