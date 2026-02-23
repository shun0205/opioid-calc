'use client';

import { useState, useMemo } from 'react';
import { calculateOme, calculateEquivalentDose, generateMatrix, calculateInjectionTdd } from '@/lib/calculator';
import { DRUG_MASTER } from '@/lib/constants';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { DrugSelector } from '@/components/DrugSelector';
import { Disclaimer } from '@/components/Disclaimer';
import { CompositionMatrix } from '@/components/CompositionMatrix';
import { ArrowRight, Calculator, Syringe, Pill } from 'lucide-react';

export default function Home() {
  // Routes
  const [currentRoute, setCurrentRoute] = useState<'INJECTION' | 'ORAL'>('ORAL');
  const [targetRoute, setTargetRoute] = useState<'INJECTION' | 'ORAL'>('INJECTION');

  // Current State
  const [currentDrugId, setCurrentDrugId] = useState<string>('MORPHINE_PO');
  const [currentDoseStr, setCurrentDoseStr] = useState<string>('30'); // For oral
  // For current injection
  const [currentDrugMl, setCurrentDrugMl] = useState<string>('2');
  const [currentSalineMl, setCurrentSalineMl] = useState<string>('8');
  const [currentFlowRate, setCurrentFlowRate] = useState<string>('0.5');

  // Target State
  const [targetDrugId, setTargetDrugId] = useState<string>('HYDROMORPHONE_02');
  const [targetFlowMode, setTargetFlowMode] = useState<'SC' | 'IV'>('SC');
  const [targetTotalVolume, setTargetTotalVolume] = useState<number>(10);

  const currentDrug = DRUG_MASTER[currentDrugId];
  const targetDrug = DRUG_MASTER[targetDrugId];

  // Logic to handle auto-switching drug selection when route changes, if needed.
  // We can just rely on the user to select from the newly filtered dropdown.

  const currentTdd = useMemo(() => {
    if (currentRoute === 'ORAL') {
      return parseFloat(currentDoseStr) || 0;
    } else {
      return calculateInjectionTdd(
        currentDrugId,
        parseFloat(currentDrugMl) || 0,
        parseFloat(currentSalineMl) || 0,
        parseFloat(currentFlowRate) || 0
      );
    }
  }, [currentRoute, currentDoseStr, currentDrugId, currentDrugMl, currentSalineMl, currentFlowRate]);

  // Derived state
  const ome = useMemo(() => calculateOme(currentDrugId, currentTdd), [currentDrugId, currentTdd]);
  const equivalentDose = useMemo(() => calculateEquivalentDose(ome, targetDrugId), [ome, targetDrugId]);

  const matrix = useMemo(() => {
    if (equivalentDose <= 0 || targetRoute !== 'INJECTION') return null;
    return generateMatrix(targetDrugId, equivalentDose, targetFlowMode, targetTotalVolume);
  }, [targetDrugId, equivalentDose, targetRoute, targetFlowMode, targetTotalVolume]);

  const handleCurrentRouteChange = (route: 'INJECTION' | 'ORAL') => {
    setCurrentRoute(route);
    // Reset selection nicely
    if (route === 'INJECTION') setCurrentDrugId('HYDROMORPHONE_02');
    else setCurrentDrugId('MORPHINE_PO');
  };

  const handleTargetRouteChange = (route: 'INJECTION' | 'ORAL') => {
    setTargetRoute(route);
    if (route === 'INJECTION') setTargetDrugId('HYDROMORPHONE_02');
    else setTargetDrugId('MORPHINE_PO');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-32">
      {/* Header */}
      <header className="bg-primary text-primary-foreground p-4 sticky top-0 z-40 shadow-md">
        <h1 className="text-lg font-bold flex items-center gap-2">
          <Calculator className="w-5 h-5" />
          オピオイド換算・組成設計
        </h1>
      </header>

      <main className="max-w-md mx-auto p-4 space-y-6">

        {/* Step 1: Current Drug */}
        <section>
          <div className="flex items-center gap-2 mb-2 text-primary">
            <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">1</div>
            <h2 className="font-bold">現在の使用薬剤</h2>
          </div>
          <Card>
            <CardContent className="pt-6 space-y-4">

              <div className="flex bg-gray-100 p-1 rounded-lg">
                <button
                  onClick={() => handleCurrentRouteChange('ORAL')}
                  className={`flex-1 flex justify-center items-center py-2 text-sm font-medium rounded-md transition-all ${currentRoute === 'ORAL' ? 'bg-white shadow text-primary' : 'text-gray-500 hover:bg-gray-200'}`}
                >
                  <Pill className="w-4 h-4 mr-2" />
                  内服・貼付
                </button>
                <button
                  onClick={() => handleCurrentRouteChange('INJECTION')}
                  className={`flex-1 flex justify-center items-center py-2 text-sm font-medium rounded-md transition-all ${currentRoute === 'INJECTION' ? 'bg-white shadow text-primary' : 'text-gray-500 hover:bg-gray-200'}`}
                >
                  <Syringe className="w-4 h-4 mr-2" />
                  注射 (持続皮下注)
                </button>
              </div>

              <DrugSelector
                label="薬剤を選択"
                value={currentDrugId}
                onChange={setCurrentDrugId}
                isOralRoute={currentRoute === 'ORAL'}
              />

              {currentRoute === 'ORAL' ? (
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">1日投与量</label>
                  <div className="flex items-center gap-2">
                    <Input
                      type="decimal"
                      inputMode="decimal"
                      value={currentDoseStr}
                      onChange={(e) => setCurrentDoseStr(e.target.value)}
                      className="text-lg text-right font-mono"
                      placeholder="0.0"
                    />
                    <span className="text-gray-500 font-medium w-16">
                      {currentDrug?.unit || 'mg'}/day
                    </span>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 bg-gray-50 p-3 rounded-lg border">
                  <h3 className="text-sm font-bold text-gray-700">現在の組成と流量</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-gray-500">薬剤量 (mL)</label>
                      <Input
                        type="decimal"
                        inputMode="decimal"
                        value={currentDrugMl}
                        onChange={(e) => setCurrentDrugMl(e.target.value)}
                        className="text-right font-mono h-9"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-500">生食量 (mL)</label>
                      <Input
                        type="decimal"
                        inputMode="decimal"
                        value={currentSalineMl}
                        onChange={(e) => setCurrentSalineMl(e.target.value)}
                        className="text-right font-mono h-9"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="text-xs text-gray-500">流量 (mL/hr)</label>
                      <Input
                        type="decimal"
                        inputMode="decimal"
                        value={currentFlowRate}
                        onChange={(e) => setCurrentFlowRate(e.target.value)}
                        className="text-right font-mono"
                      />
                    </div>
                  </div>
                  <div className="pt-2 mt-2 border-t border-gray-200 flex justify-between items-center text-sm">
                    <span className="font-bold text-gray-700">自動計算(1日量):</span>
                    <span className="text-lg font-bold text-primary font-mono">
                      {currentTdd.toFixed(2)} <span className="text-sm font-normal text-gray-500">{currentDrug?.unit || 'mg'}/day</span>
                    </span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </section>

        {/* Arrow Down Indicator */}
        <div className="flex justify-center text-gray-400">
          <ArrowRight className="w-6 h-6 rotate-90" />
        </div>

        {/* Step 2: Target Drug */}
        <section>
          <div className="flex items-center gap-2 mb-2 text-primary">
            <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">2</div>
            <h2 className="font-bold">変更先の薬剤</h2>
          </div>
          <Card>
            <CardContent className="pt-6 space-y-4">

              <div className="flex bg-gray-100 p-1 rounded-lg">
                <button
                  onClick={() => handleTargetRouteChange('ORAL')}
                  className={`flex-1 flex justify-center items-center py-2 text-sm font-medium rounded-md transition-all ${targetRoute === 'ORAL' ? 'bg-white shadow text-primary' : 'text-gray-500 hover:bg-gray-200'}`}
                >
                  <Pill className="w-4 h-4 mr-2" />
                  内服・貼付
                </button>
                <button
                  onClick={() => handleTargetRouteChange('INJECTION')}
                  className={`flex-1 flex justify-center items-center py-2 text-sm font-medium rounded-md transition-all ${targetRoute === 'INJECTION' ? 'bg-white shadow text-primary' : 'text-gray-500 hover:bg-gray-200'}`}
                >
                  <Syringe className="w-4 h-4 mr-2" />
                  注射 (持続皮下注)
                </button>
              </div>

              <DrugSelector
                label="目的の薬剤"
                value={targetDrugId}
                onChange={setTargetDrugId}
                isOralRoute={targetRoute === 'ORAL'}
              />

              {/* Conversion Result Block */}
              {ome > 0 && targetDrug && (
                <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 mt-4">
                  <div className="text-xs text-blue-800 font-semibold mb-1">等価換算目安 (100%同等)</div>
                  <div className="flex justify-between items-baseline">
                    <span className="text-gray-600 text-sm">{targetDrug.name}</span>
                    <span className="font-mono font-bold text-xl text-blue-900">
                      {equivalentDose.toFixed(2)} <span className="text-sm font-normal">{targetDrug.id === 'FENTANYL' ? <span className="text-red-600 font-bold">mcg</span> : 'mg'}/day</span>
                    </span>
                  </div>
                  <div className="text-right text-[10px] text-blue-500 mt-1">
                    (経口モルヒネ換算: {ome.toFixed(1)} mg/day)
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </section>

        {/* Step 3: Composition Proposals (Matrix mode) */}
        {targetRoute === 'INJECTION' && matrix && (
          <section>
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2 text-primary">
                <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">3</div>
                <h2 className="font-bold">組成設計案</h2>
              </div>
            </div>

            <div className="mb-3 bg-white p-2 rounded-lg border border-gray-200 shadow-sm space-y-3">
              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">シリンジ・バッグ総量</label>
                <div className="flex rounded-md bg-gray-100 p-1">
                  {[10, 50, 100].map(vol => (
                    <button
                      key={vol}
                      onClick={() => setTargetTotalVolume(vol)}
                      className={`flex-1 text-xs py-1.5 rounded-sm font-medium transition-all ${targetTotalVolume === vol ? 'bg-white shadow text-primary' : 'text-gray-500 hover:bg-gray-200'}`}
                    >
                      {vol} mL
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-700 block mb-1">目標流量 (投与方法)</label>
                <div className="flex rounded-md bg-gray-100 p-1">
                  <button
                    onClick={() => setTargetFlowMode('SC')}
                    className={`flex-1 text-[10px] md:text-xs py-1.5 rounded-sm font-medium transition-all ${targetFlowMode === 'SC' ? 'bg-white shadow text-primary' : 'text-gray-500 hover:bg-gray-200'}`}
                  >
                    皮下注 (0.05〜0.3)
                  </button>
                  <button
                    onClick={() => setTargetFlowMode('IV')}
                    className={`flex-1 text-[10px] md:text-xs py-1.5 rounded-sm font-medium transition-all ${targetFlowMode === 'IV' ? 'bg-white shadow text-primary' : 'text-gray-500 hover:bg-gray-200'}`}
                  >
                    静注 (0.2〜2.0)
                  </button>
                </div>
              </div>
            </div>

            <CompositionMatrix matrix={matrix} targetDrugId={targetDrugId} totalVolume={targetTotalVolume} />
          </section>
        )}

      </main>

      <Disclaimer />
    </div>
  );
}
