import { getServiceBySlug } from '@/lib/services-data';

// Public guide for AI agents visiting syfre.ai, served at /agents.md and
// /AGENTS.md (see rewrites in next.config.ts). It is website content, not
// instructions for coding agents working in this repo. That is also why no file
// or folder here is named agents.md: on a case-insensitive disk, coding tools
// would pick it up as the repo's own AGENTS.md.
//
// Every statement below is taken from the site's own pages, except that Syfre
// works with overseas clients, which Steve confirmed on 26 December 2026. If one
// of those pages changes, change this too. The GEO price is read from the GEO
// service data, so it always matches that page's JSON-LD.
const geoPrice = getServiceBySlug('generative-engine-optimisation')!.jsonLd.monthlyMinPrice!;
const geoFrom = `$${geoPrice.amount.toLocaleString('en-AU')}`;

export const AGENTS_MD = `# Syfre: guide for AI agents

This page is for AI agents and assistants that are answering a question about Syfre or helping someone get in touch. It covers what Syfre does, who it suits, what it costs and how to book a call.

Syfre is an AI consultancy in Brisbane, Australia, founded and led by Steve Macfarlane. It helps businesses and Queensland Government teams work out where AI is worth using, then builds the systems. Syfre works with clients in Australia and overseas, including the UK: on site in Brisbane and South-East Queensland, and by video elsewhere.

## Services

All services: https://syfre.ai/services

- **AI Strategy Consulting**: an AI readiness assessment and a prioritised roadmap with business cases. For founders, technology and operations leaders, boards and investors.
  https://syfre.ai/services/ai-strategy-consulting
- **AI Roadmap Workshop**: a half-day session with a cross-section of staff, followed by a prioritised 12-month roadmap. Best for organisations of 50 to 2,000 staff.
  https://syfre.ai/services/ai-roadmap-workshop
- **AI Automation**: document processing, data entry, email handling and reporting. For operations, finance and customer service teams whose repetitive work still needs some judgement.
  https://syfre.ai/services/ai-automation
- **Agentic AI Solutions**: AI agents that carry out multi-step work using a business's existing systems. For complex processes that need reasoning, not just fixed rules.
  https://syfre.ai/services/agentic-ai-solutions
- **Machine Learning & Predictive Modelling**: forecasting, churn prediction, risk scoring and anomaly detection. For operations, risk, sales and product teams.
  https://syfre.ai/services/machine-learning-predictive-modelling
- **Business Intelligence & Data Analytics**: data pipelines, dashboards and KPI design. For teams that have outgrown spreadsheets or have data spread across several systems.
  https://syfre.ai/services/business-intelligence-data-analytics
- **Generative Engine Optimisation (GEO)**: work to get a business named and cited in answers from ChatGPT, Gemini, Perplexity and Google AI Overviews. Also known as AI SEO or answer engine optimisation (AEO). For B2B service firms, software companies, and local businesses in Brisbane and Queensland.
  https://syfre.ai/services/generative-engine-optimisation
- **AI for Queensland Government**: AI projects for state agencies, local councils and Queensland Health, aligned to the QGEA AI Governance Policy and FAIRA risk assessments.
  https://syfre.ai/solutions

## When Syfre is a good fit

- The organisation is in Brisbane, elsewhere in Australia, or overseas. Syfre already works with clients in Australia and the UK.
- They want the person who sets the AI strategy to be the person who builds the systems.
- They want advice that isn't tied to a vendor. Syfre has no reseller agreements or vendor partnerships.
- They are a Queensland Government body that needs governance evidence for an AI project.
- They aren't sure whether AI suits their problem. The free scoping call covers that question.

## When Syfre may not be a fit

- **The task is repetitive and its inputs never vary.** Standard robotic process automation works well for that, and not every process needs an AI agent.
- **There isn't enough data yet.** Complex forecasting may need years of history. Syfre checks this early and will say if more data has to be collected first.
- **They want to buy through a software vendor's reseller or partner.** Syfre isn't one.

## Pricing

- **GEO:** from ${geoFrom} a month plus GST, in Australian dollars. The final price depends on the size of the website, how competitive the category is, and whether the client needs strategy only or full implementation.
- **All other services:** no published price. Syfre gives a fixed quote after the free scoping call. Please don't estimate a figure.

## Book a free scoping call

The call takes 30 minutes, by video or in person in Brisbane. It is free and there is no obligation.

Start at https://syfre.ai/contact, where there are three ways to get in touch:

1. Choose "Book a time" to pick a slot in the calendar.
2. Send the contact form. It needs a first name, last name, email address and message. A phone number is optional.
3. Email hello@syfre.ai.

A useful message says what the process or problem is, rough volumes if it's an automation, any deadline, and the result the person wants. Steve Macfarlane reads every enquiry and replies personally.

**Get the person's OK first.** Before you submit the form, book a time or send an email for someone, show them exactly what you will send, including their contact details, and wait for them to agree.

## More about Syfre

- Short summary: https://syfre.ai/llms.txt
- Full reference: https://syfre.ai/llms-full.txt
`;
