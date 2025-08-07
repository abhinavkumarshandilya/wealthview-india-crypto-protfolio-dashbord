"use server";

import { portfolioInsightSummarizer } from "@/ai/flows/portfolio-insight-summarizer";
import { type PortfolioSummary } from "./lib/types";

export async function getInsightSummary(summary: PortfolioSummary) {
  try {
    const insight = `The portfolio's top performer is ${summary.topPerformer.name} with a ${summary.topPerformer.gainPercent.toFixed(2)}% gain, while the worst performer is ${summary.worstPerformer.name} with a ${summary.worstPerformer.gainPercent.toFixed(2)}% gain/loss. The overall portfolio has a total gain of ${summary.totalGainLossPercent.toFixed(2)}%.`;

    const result = await portfolioInsightSummarizer({ insight });
    return result.summary;
  } catch (error) {
    console.error("AI summary failed:", error);
    return "Could not generate AI summary at this time.";
  }
}
