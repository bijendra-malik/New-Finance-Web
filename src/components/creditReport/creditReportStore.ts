import { CREDIT_BUREAUS, creditBureauById, type CreditBureauId } from "../../constants/creditBureaus";
import { isValidScore } from "../loan-eligibility/creditScoreEvaluation";
import { readStorage, writeStorage } from "../../utils/storage";

export interface CreditReportResult {
  bureauId: CreditBureauId;
  bureauName: string;
  shortName: string;
  price: number;
  priceLabel: string;
  score: number;
  reference: string;
  generatedAt: string;
}

const STORAGE_KEY = "indexia_credit_report_result";

const SAMPLE_SCORES: Record<CreditBureauId, number> = {
  transunion: 782,
  crif: 768,
};

const isValidStoredResult = (value: unknown): value is CreditReportResult => {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<CreditReportResult>;
  return Boolean(
    creditBureauById(candidate.bureauId) &&
    typeof candidate.score === "number" &&
    isValidScore(candidate.score) &&
    typeof candidate.generatedAt === "string" &&
    !Number.isNaN(Date.parse(candidate.generatedAt)),
  );
};

export const readCreditReportResult = (): CreditReportResult | null => {
  const raw = readStorage(STORAGE_KEY);
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isValidStoredResult(parsed)) return null;
    const bureau = creditBureauById(parsed.bureauId);
    if (!bureau) return null;
    return {
      ...parsed,
      bureauName: bureau.name,
      shortName: bureau.shortName,
      price: bureau.price,
      priceLabel: bureau.priceLabel,
    };
  } catch {
    return null;
  }
};

export const saveCreditReportResult = (bureauId: CreditBureauId): CreditReportResult => {
  const bureau = creditBureauById(bureauId) ?? CREDIT_BUREAUS[0];
  const now = new Date();
  const result: CreditReportResult = {
    bureauId: bureau.id,
    bureauName: bureau.name,
    shortName: bureau.shortName,
    price: bureau.price,
    priceLabel: bureau.priceLabel,
    score: SAMPLE_SCORES[bureau.id],
    reference: `${bureau.id === "transunion" ? "TU" : "CRIF"}-SAMPLE-${now.getFullYear()}`,
    generatedAt: now.toISOString(),
  };
  writeStorage(STORAGE_KEY, JSON.stringify(result));
  return result;
};
