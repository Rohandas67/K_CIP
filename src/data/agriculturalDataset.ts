import { AgriculturalSurveyRecord } from '../types';

export const SAMPLE_AGRICULTURAL_SURVEY: AgriculturalSurveyRecord[] = [
  {
    recordId: 'REC-001',
    farmerId: 'AGRI-2026-001',
    surveyDate: '2026-02-10',
    stateDistrict: 'Punjab, Ludhiana',
    landHoldingAcres: 4.5,
    cropName: 'Wheat (PBW 550)',
    cropCategory: 'Foodgrains / Cereals',
    irrigationType: 'Tube-well',
    yieldQuintalsPerAcre: 21.4,
    fertilizerExpenditureInr: 6200,
    hasError: false,
    errorType: 'None',
    errorDescription: 'Valid record passing all MoSPI agricultural survey scrutiny rules.'
  },
  {
    recordId: 'REC-002',
    farmerId: 'AGRI-2026-002',
    surveyDate: '12/02/2026', // Inconsistent date format
    stateDistrict: 'Haryana, Karnal',
    landHoldingAcres: 8.0,
    cropName: 'Basmati Paddy (Pusa 1121)',
    cropCategory: 'Foodgrains / Cereals',
    irrigationType: 'Canal',
    yieldQuintalsPerAcre: 18.2,
    fertilizerExpenditureInr: 8400,
    hasError: true,
    errorType: 'Inconsistent Date',
    errorDescription: 'Date formatted as DD/MM/YYYY instead of standard ISO-8601 (YYYY-MM-DD).'
  },
  {
    recordId: 'REC-003',
    farmerId: 'AGRI-2026-002', // Duplicate record with conflicting yield!
    surveyDate: '2026-02-12',
    stateDistrict: 'Haryana, Karnal',
    landHoldingAcres: 8.0,
    cropName: 'Basmati Paddy (Pusa 1121)',
    cropCategory: 'Foodgrains / Cereals',
    irrigationType: 'Canal',
    yieldQuintalsPerAcre: 34.8, // Conflicting yield declaration for same farmer!
    fertilizerExpenditureInr: 8400,
    hasError: true,
    errorType: 'Duplicate Records',
    errorDescription: 'Duplicate Farmer ID AGRI-2026-002 with conflicting crop yield (18.2 vs 34.8 quintals/acre).'
  },
  {
    recordId: 'REC-004',
    farmerId: 'AGRI-2026-003',
    surveyDate: '2026-02-14',
    stateDistrict: 'Uttar Pradesh, Varanasi',
    landHoldingAcres: 2.2,
    cropName: 'Mustard (Varuna)',
    cropCategory: 'Oilseeds',
    irrigationType: 'PUMP_OLD', // Invalid category value!
    yieldQuintalsPerAcre: 6.8,
    fertilizerExpenditureInr: 3100,
    hasError: true,
    errorType: 'Invalid Category',
    errorDescription: 'Irrigation type "PUMP_OLD" is an invalid code. Permissible: Canal, Tube-well, Drip/Sprinkler, Rainfed.'
  },
  {
    recordId: 'REC-005',
    farmerId: 'AGRI-2026-004',
    surveyDate: '2026-02-15',
    stateDistrict: 'Madhya Pradesh, Ujjain',
    landHoldingAcres: '', // Missing value!
    cropName: 'Soybean (JS 335)',
    cropCategory: 'Oilseeds',
    irrigationType: '', // Missing value!
    yieldQuintalsPerAcre: 8.5,
    fertilizerExpenditureInr: 4200,
    hasError: true,
    errorType: 'Missing Values',
    errorDescription: 'Missing mandatory fields: Land Holding Size and Irrigation Source Type.'
  },
  {
    recordId: 'REC-006',
    farmerId: 'AGRI-2026-005',
    surveyDate: '2026-02-16',
    stateDistrict: 'Maharashtra, Nashik',
    landHoldingAcres: 3.5,
    cropName: 'Wheat (Sharbati)',
    cropCategory: 'Plantation Crops', // Incorrect classification!
    irrigationType: 'Drip/Sprinkler',
    yieldQuintalsPerAcre: 16.0,
    fertilizerExpenditureInr: 5400,
    hasError: true,
    errorType: 'Incorrect Classification',
    errorDescription: 'Wheat misclassified under "Plantation Crops". Correct statutory classification: Foodgrains / Cereals.'
  },
  {
    recordId: 'REC-007',
    farmerId: 'AGRI-2026-006',
    surveyDate: '2026-02-17',
    stateDistrict: 'Bihar, Muzaffarpur',
    landHoldingAcres: 1.8,
    cropName: 'Maize (HQPM 1)',
    cropCategory: 'Foodgrains / Cereals',
    irrigationType: 'Tube-well',
    yieldQuintalsPerAcre: 980.0, // Impossible numeric value! (physically impossible yield)
    fertilizerExpenditureInr: 3800,
    hasError: true,
    errorType: 'Impossible Numeric',
    errorDescription: 'Maize yield recorded as 980.0 quintals/acre (physically impossible; likely typo for 9.8 or 98 quintals total).'
  },
  {
    recordId: 'REC-008',
    farmerId: 'AGRI-2026-007',
    surveyDate: '2026-02-18',
    stateDistrict: 'Andhra Pradesh, Guntur',
    landHoldingAcres: 5.0,
    cropName: 'Cotton (Bt Cotton)',
    cropCategory: 'Commercial Crops',
    irrigationType: 'Canal',
    yieldQuintalsPerAcre: 11.2,
    fertilizerExpenditureInr: -4500, // Impossible numeric value! (negative expenditure)
    hasError: true,
    errorType: 'Impossible Numeric',
    errorDescription: 'Fertilizer expenditure recorded as -₹4,500 (negative input cost violates non-negative economic domain rule).'
  },
  {
    recordId: 'REC-009',
    farmerId: 'AGRI-2026-008',
    surveyDate: '2027-11-30', // Inconsistent date (future date!)
    stateDistrict: 'Rajasthan, Kota',
    landHoldingAcres: 6.2,
    cropName: 'Coriander (Kumbhraj)',
    cropCategory: 'Spices',
    irrigationType: 'Canal',
    yieldQuintalsPerAcre: 7.4,
    fertilizerExpenditureInr: 4900,
    hasError: true,
    errorType: 'Inconsistent Date',
    errorDescription: 'Future survey date (2027-11-30) recorded during 2026 field round.'
  },
  {
    recordId: 'REC-010',
    farmerId: 'AGRI-2026-009',
    surveyDate: '2026-02-20',
    stateDistrict: 'Gujarat, Anand',
    landHoldingAcres: 3.0,
    cropName: 'Paddy (Gurjari)',
    cropCategory: 'Foodgrains / Cereals',
    irrigationType: 'Tube-well',
    yieldQuintalsPerAcre: 19.5,
    fertilizerExpenditureInr: 5100,
    hasError: false,
    errorType: 'None',
    errorDescription: 'Valid record passing all MoSPI agricultural survey scrutiny rules.'
  }
];

export const DATA_QUALITY_TASK_DESCRIPTION = `You are a Junior Statistical Officer (JSO) assigned to scrutinize schedule data for the Agricultural Survey & NSS 77th Round Land & Livestock Holdings. 

The primary enumerator has submitted a sample batch of 10 farmer survey records from field tablets. Preliminary data validation indicates multiple systemic data quality defects that violate MoSPI scrutiny manual guidelines.

Your Assignment:
1. Inspect the dataset records and detect data quality anomalies.
2. Select and classify each detected issue (Missing values, Duplicate records, Invalid category values, Incorrect classifications, Inconsistent date formats, Impossible numeric values).
3. Explain why each problem matters and its statistical impact on district/national estimates.
4. Suggest concrete corrective actions according to official MoSPI scrutiny procedures (e.g., SCR-1 field query, supervisory callback, bounded imputation).
5. Formulate a comprehensive cleaned-data strategy and explicit validation rules to prevent recurrence.
6. Review the cleaned dataset or upload/generate a corrected version.`;

export const PRESET_OFFICER_PRACTICAL_SUBMISSION = {
  detectedIssueIds: [
    'Missing Values',
    'Duplicate Records',
    'Invalid Category',
    'Incorrect Classification',
    'Inconsistent Date',
    'Impossible Numeric'
  ],
  explanations: `AGRICULTURAL SURVEY DATA QUALITY SCRUTINY & AUDIT REPORT
Cadre: Subordinate Statistical Service (MoSPI)
Survey Module: Agricultural Census & NSS 77th Round Microdata Scrutiny

1. IMPACT ANALYSIS OF DETECTED DEFECTS:
- Missing Values (Farmer AGRI-2026-004):
  Missing landholding size and irrigation status prevents computing holding stratum multipliers and yield per hectare, distorting weighted aggregation across marginal/small farmer classes.
- Duplicate Records with Conflicting Yields (Farmer AGRI-2026-002):
  Record REC-002 (18.2 q/acre) and REC-003 (34.8 q/acre) represent the same farmer and land area. Including both introduces double-counting in acreage and skews district average productivity by +12%.
- Invalid Category Values (Farmer AGRI-2026-003):
  Irrigation code "PUMP_OLD" causes pipeline parse exceptions in automated SAS/R processing scripts, forcing manual record exclusion and artificial non-response attrition.
- Incorrect Classification (Farmer AGRI-2026-005):
  Classifying Wheat under "Plantation Crops" corrupts the National Accounts GVA crop sub-sector compilation (Agriculture vs Plantation Horticulture).
- Inconsistent & Future Dates (Farmers AGRI-2026-002 and AGRI-2026-008):
  Dates entered as "12/02/2026" and future date "2027-11-30" corrupt quarterly reference period stratification and temporal indexing.
- Impossible Numeric Values (Farmers AGRI-2026-006 and AGRI-2026-007):
  Maize yield of 980.0 q/acre is biologically impossible (standard range 8-35 q/acre). Fertilizer expenditure of -₹4,500 violates non-negative economic domain constraints and biases input cost indices downwards.`,

  suggestedCorrections: `OFFICIAL CORRECTIVE MEASURES (MoSPI PROTOCOL):
1. Duplicate Resolution: Issue query SCR-1 to Field Supervisor to cross-examine enumerator tally sheet for AGRI-2026-002; retain verified primary entry and expunge spurious duplicate.
2. Missing Value Imputation: For AGRI-2026-004, conduct supervisory telephone callback to obtain exact landholding size; if untraceable, impute using tehsil cluster median of marginal farmers.
3. Category Normalization: Map "PUMP_OLD" to authorized code "Tube-well (Diesel/Electric)" after verifying borehole depth in schedule remarks.
4. Reclassification: Reclassify Wheat into "Foodgrains / Cereals (Rabi)" in accordance with standard NIC / MoSPI crop nomenclature.
5. Date Normalization: Convert all dates to standard ISO-8601 (YYYY-MM-DD); rectify future date 2027-11-30 to actual interview date 2026-02-19 based on CAPI GPS audit log.
6. Outlier & Negative Value Rectification: Contact enumerator regarding 980.0 q/acre yield; correct data-entry decimal shift to 9.8 q/acre. Replace negative fertilizer expense with positive field voucher amount ₹4,500 after verifying receipt slip.`,

  validationStrategy: `AUTOMATED VALIDATION RULES & CLEANED DATA PIPELINE:
1. Range & Domain Constraints:
   - Crop Yield: ASSERT 0.5 <= yield_quintals_per_acre <= 50.0 FOR ALL rabi/kharif crops. Flag values > 45 as extreme outliers requiring supervisory sign-off.
   - Fertilizer Cost: ASSERT fertilizer_expenditure >= 0. No negative financial entries permitted.
2. Uniqueness & Primary Key Rule:
   - UNIQUE CONSTRAINT on (farmer_id, season_year, plot_survey_number). Automated reject on duplicate entry.
3. Category Enumeration Check:
   - irrigation_type IN ('Canal', 'Tube-well', 'Drip/Sprinkler', 'Rainfed'). Reject unauthorized free-text codes.
4. Temporal Reference Bounds:
   - ASSERT survey_date BETWEEN '2026-01-01' AND TODAY(). Rejects future survey timestamps.
   - Mandatory ISO-8601 string parse regex: ^\\d{4}-\\d{2}-\\d{2}$
5. Completeness Threshold:
   - Mandatory non-null assertion on (farmer_id, land_holding_acres, crop_category, irrigation_type, yield_quintals_per_acre). Reject batch if completeness < 98%.`
};
