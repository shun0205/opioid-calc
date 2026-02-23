import { AlertTriangle } from 'lucide-react';

export function Disclaimer() {
    return (
        <div className="bg-yellow-50 border-t border-b border-yellow-200 p-4 my-6">
            <div className="max-w-md mx-auto flex items-start text-xs text-yellow-800">
                <AlertTriangle className="w-4 h-4 mr-2 flex-shrink-0 mt-0.5 text-yellow-600" />
                <p>
                    <strong>免責事項:</strong> 計算結果はあくまで目安（等価換算）です。
                    患者状態や不完全交差耐性を考慮し、<span className="text-red-600 font-bold">適宜減量</span>（例: 20-30%減）を検討してください。
                    また、必ず複数人で計算・組成の確認を行ってください。
                </p>
            </div>
        </div>
    );
}
