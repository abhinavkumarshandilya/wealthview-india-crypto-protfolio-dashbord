// src/ai/flows/portfolio-insight-summarizer.ts
'use server';

/**
 * @fileOverview Generates AI-enhanced summaries and commentary on portfolio insights.
 *
 * - portfolioInsightSummarizer - A function that generates AI summaries for portfolio insights.
 * - PortfolioInsightSummarizerInput - The input type for the portfolioInsightSummarizer function.
 * - PortfolioInsightSummarizerOutput - The return type for the portfolioInsightSummarizer function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PortfolioInsightSummarizerInputSchema = z.object({
  insight: z.string().describe('The portfolio insight to summarize.'),
  context: z.string().optional().describe('Additional context for the insight, such as economic or sector data.'),
});
export type PortfolioInsightSummarizerInput = z.infer<typeof PortfolioInsightSummarizerInputSchema>;

const PortfolioInsightSummarizerOutputSchema = z.object({
  summary: z.string().describe('A summary of the portfolio insight with added commentary.'),
});
export type PortfolioInsightSummarizerOutput = z.infer<typeof PortfolioInsightSummarizerOutputSchema>;

export async function portfolioInsightSummarizer(input: PortfolioInsightSummarizerInput): Promise<PortfolioInsightSummarizerOutput> {
  return portfolioInsightSummarizerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'portfolioInsightSummarizerPrompt',
  input: {schema: PortfolioInsightSummarizerInputSchema},
  output: {schema: PortfolioInsightSummarizerOutputSchema},
  prompt: `You are a financial analyst providing commentary on portfolio insights.

  Insight: {{{insight}}}

  {% if context %}Context: {{{context}}}{% endif %}

  Provide a summary of the insight, incorporating the context where relevant. The summary should be no more than three sentences.
  `,
});

const portfolioInsightSummarizerFlow = ai.defineFlow(
  {
    name: 'portfolioInsightSummarizerFlow',
    inputSchema: PortfolioInsightSummarizerInputSchema,
    outputSchema: PortfolioInsightSummarizerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
