export type Route = 'po' | 'iv/sc' | 'td';

export interface DrugInfo {
  id: string;
  name: string;
  category: 'ORAL' | 'INJECTION' | 'TRANSDERMAL';
  route: Route;
  unit: string;
  conc_mg_ml?: number;
  conc_mcg_ml?: number;
  ome_multiplier: number; // Multiplier to get Oral Morphine Equivalent
  min_step_ml?: number; // Minimum increment step for the drug volume (default 1)
}

export const DRUG_MASTER: Record<string, DrugInfo> = {
  // --- INJECTIONS ---
  HYDROMORPHONE_02: {
    id: 'HYDROMORPHONE_02',
    category: 'INJECTION',
    name: 'ヒドロモルフォン 0.2%',
    conc_mg_ml: 2,
    route: 'iv/sc',
    unit: 'mg',
    ome_multiplier: 20 // 1mg SC = 20mg OME
  },
  HYDROMORPHONE_10: {
    id: 'HYDROMORPHONE_10',
    category: 'INJECTION',
    name: 'ヒドロモルフォン 1%',
    conc_mg_ml: 10,
    route: 'iv/sc',
    unit: 'mg',
    ome_multiplier: 20,
    min_step_ml: 2 // 1A = 2mL
  },
  OXYCODONE: {
    id: 'OXYCODONE',
    category: 'INJECTION',
    name: 'オキシコドン注射液',
    conc_mg_ml: 10,
    route: 'iv/sc',
    unit: 'mg',
    ome_multiplier: 2 // 15mg SC = 30mg OME
  },
  FENTANYL: {
    id: 'FENTANYL',
    category: 'INJECTION',
    name: 'フェンタニル注射液',
    conc_mcg_ml: 50, // 0.05 mg/mL
    route: 'iv/sc',
    unit: 'mcg',
    ome_multiplier: 0.1, // 300mcg SC = 30mg OME
    min_step_ml: 5 // 1A = 5mL

  },
  MORPHINE_INJ: {
    id: 'MORPHINE_INJ',
    category: 'INJECTION',
    name: 'モルヒネ注射液',
    conc_mg_ml: 10,
    route: 'iv/sc',
    unit: 'mg',
    ome_multiplier: 3 // 10mg SC = 30mg OME
  },

  // --- ORAL ---
  HYDROMORPHONE_PO: {
    id: 'HYDROMORPHONE_PO',
    category: 'ORAL',
    name: 'ヒドロモルフォン内服',
    route: 'po',
    unit: 'mg',
    ome_multiplier: 5 // 6mg PO = 30mg OME
  },
  OXYCODONE_PO: {
    id: 'OXYCODONE_PO',
    category: 'ORAL',
    name: 'オキシコドン内服',
    route: 'po',
    unit: 'mg',
    ome_multiplier: 1.5 // 20mg PO = 30mg OME
  },
  MORPHINE_PO: {
    id: 'MORPHINE_PO',
    category: 'ORAL',
    name: 'モルヒネ内服',
    route: 'po',
    unit: 'mg',
    ome_multiplier: 1 // 30mg PO = 30mg OME
  },
  CODEINE_PO: {
    id: 'CODEINE_PO',
    category: 'ORAL',
    name: 'コデイン内服',
    route: 'po',
    unit: 'mg',
    ome_multiplier: 0.166 // 180mg PO = 30mg OME
  },
  TRAMADOL_PO: {
    id: 'TRAMADOL_PO',
    category: 'ORAL',
    name: 'トラマドール内服',
    route: 'po',
    unit: 'mg',
    ome_multiplier: 0.2 // 150mg PO = 30mg OME
  },

  // --- TRANSDERMAL ---
  FENTANYL_PATCH: {
    id: 'FENTANYL_PATCH',
    category: 'TRANSDERMAL',
    name: 'フェンタニルテープ',
    route: 'td',
    unit: 'mg/day', // Or sometimes just 'mg' of patch size, but usually quantified by daily dose or mg/hr
    ome_multiplier: 30 // 1mg/day = 30mg OME. 
  }
};

export const COMPOSITION_RULES = {
  TOTAL_VOLUME_ML: 10,
  SALINE_STEP_ML: 1,
  FLOW_RATE_STEP_ML_HR: 0.05,
};
