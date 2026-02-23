import { DRUG_MASTER, COMPOSITION_RULES } from './constants';

export interface CompositionProposal {
    drugVolumeMl: number;
    salineVolumeMl: number;
    flowRateMlHr: number;
    dailyDoseMg: number;
    percentOfTarget: number;
}

export interface MatrixCell {
    flowRateMlHr: number;
    drugVolumeMl: number;
    dailyDoseMg: number;
    percentOfTarget: number;
}

export interface MatrixData {
    drugVolumes: number[];
    flowRates: number[];
    cells: Record<string, MatrixCell>;
}

export function calculateOme(drugId: string, dailyDose: number): number {
    const drug = DRUG_MASTER[drugId];
    if (!drug) return 0;
    return dailyDose * drug.ome_multiplier;
}

export function calculateEquivalentDose(ome: number, targetDrugId: string): number {
    const targetDrug = DRUG_MASTER[targetDrugId];
    if (!targetDrug) return 0;
    return ome / targetDrug.ome_multiplier;
}

export function calculateInjectionTdd(drugId: string, drugMl: number, salineMl: number, flowRateMlHr: number): number {
    const drug = DRUG_MASTER[drugId];
    if (!drug || drug.category !== 'INJECTION') return 0;

    const totalVolume = drugMl + salineMl;
    if (totalVolume <= 0) return 0;

    const conc = drug.conc_mcg_ml ?? drug.conc_mg_ml ?? 1;
    const totalDrugInSyringe = drugMl * conc;

    const syringeConc = totalDrugInSyringe / totalVolume;
    return syringeConc * flowRateMlHr * 24;
}

export function generateMatrix(
    targetDrugId: string,
    targetDailyDose: number,
    flowMode: 'SC' | 'IV' = 'SC',
    totalVolume: number = 10
): MatrixData | null {
    const drug = DRUG_MASTER[targetDrugId];
    if (!drug || drug.category !== 'INJECTION' || targetDailyDose <= 0) return null;

    const conc = drug.conc_mcg_ml ?? drug.conc_mg_ml ?? 1;
    const minStep = drug.min_step_ml ?? 1;

    let flowRates: number[] = [];
    let targetFlowCenter: number;

    if (flowMode === 'SC') {
        // 0.05 to 0.30, steps of 0.05 -> 6 rows
        for (let i = 1; i <= 6; i++) {
            flowRates.push(Number((i * 0.05).toFixed(2)));
        }
        targetFlowCenter = 0.15; // sweet spot for SC
    } else {
        // 0.2 to 2.0, steps of 0.1 -> 19 rows
        for (let i = 2; i <= 20; i++) {
            flowRates.push(Number((i * 0.1).toFixed(1)));
        }
        targetFlowCenter = 0.5; // sweet spot for larger flows
    }

    // targetDailyDose = (drugMl * conc / totalVolume) * targetFlowCenter * 24
    const idealDrugMlRaw = (targetDailyDose * totalVolume) / (targetFlowCenter * conc * 24);

    // Nearest multiple of minStep
    let idealDrugMl = Math.max(minStep, Math.round(idealDrugMlRaw / minStep) * minStep);
    if (idealDrugMl > totalVolume) idealDrugMl = Math.floor(totalVolume / minStep) * minStep;

    // We want to generate e.g. 10 columns around the ideal to encourage horizontal scrolling
    let baseDrugVolumes: number[] = [];
    const stepsBelow = 4;

    let startVol = idealDrugMl - (stepsBelow * minStep);
    if (startVol < minStep) {
        startVol = minStep;
    }

    for (let currentVol = startVol; currentVol <= totalVolume && baseDrugVolumes.length < 10; currentVol += minStep) {
        baseDrugVolumes.push(currentVol);
    }

    const cells: Record<string, MatrixCell> = {};

    for (const drugMl of baseDrugVolumes) {
        for (const flowRate of flowRates) {
            const dose = (drugMl * conc / totalVolume) * flowRate * 24;
            const percent = (dose / targetDailyDose) * 100;

            cells[`${drugMl}-${flowRate}`] = {
                flowRateMlHr: flowRate,
                drugVolumeMl: drugMl,
                dailyDoseMg: Number(dose.toFixed(2)),
                percentOfTarget: Number(percent.toFixed(1))
            };
        }
    }

    return {
        drugVolumes: baseDrugVolumes,
        flowRates,
        cells
    };
}

export function generateProposals(
    targetDrugId: string,
    targetDailyDose: number
): CompositionProposal[] {
    return [];
}
