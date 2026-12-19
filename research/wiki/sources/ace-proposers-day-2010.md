# Aggregative Contingent Estimation, Proposers’ Day Brief

Status: KEEP for the targets and design sentences on the opened slides. The year-end percentages are planning targets. Slide 2 says a BAA supersedes this briefing. The BAA was not opened. Not a measured accuracy result. Not the 28 April 2017 sentence that averaging the most historically accurate forecasters beat individuals. The briefing does not name Analysis of Competing Hypotheses, Key Assumptions Check, Devil’s Advocacy, or Red Team Analysis.

Tier: official IARPA briefing. Jason Matheny, IARPA / Office of Incisive Analysis. Title slide: Aggregative Contingent Estimation (ACE), 19 May 2010. Opened 5 December 2026 from https://www.iarpa.gov/images/PropsersDayPDFs/ACE/ACE_Proposers_Day_Brief.pdf. Twenty-nine slides. Locators are the printed slide numbers.

`raw/` does not hold this file. The gap is flagged.

On 5 December 2026 Unpaywall returned `is_oa: false` and a null best open location for DOI 10.1287/mnsc.2015.2374. OpenAlex returned `oa_status: closed`. Semantic Scholar’s open-access PDF field was CLOSED. A direct request for the INFORMS PDF was Access Denied. The Internet Archive CDX index has no status-200 capture of `pubsonline.informs.org/doi/pdf/10.1287/mnsc.2015.2374`. A 22 September 2019 capture of SSRN abstract 2660628 links `Delivery.cfm/SSRN_ID2667333_code1480817.pdf`. The only CDX hit for that PDF URL is 6 December 2022, status 200, length 7801, mimetype `text/html`, not a PDF. No full text of Atanasov, Rescober, Stone, Swift, Servan-Schreiber, Tetlock, Ungar, and Mellers, *Management Science* 63 (2017): 691–706, was opened. Abstract pages were not used as that article.

## Locator

Slide 1, title and date. Slide 2, disclaimer. Slide 4, schedule. Slide 5, goal. Slides 6 and 7, background. Slide 8, current research. Slide 9, program structure. Slide 12, aggregation methods. Slide 17, out of scope. Slide 19, metrics. Slide 20, the five-year table. Slide 22, communication targets.

## What the briefing says

Slide 1 names Jason Matheny, IARPA / Office of Incisive Analysis, and dates the briefing 19 May 2010. Slide 2 says the presentation is provided solely for information and planning purposes, that the Proposers’ Day Conference does not constitute a formal solicitation, that nothing said there changes the requirements set forth in a BAA, and that “BAA supersedes anything presented or said at the Proposers’ Day by IARPA.” Slide 4 says full proposals will be due ~45 days after the BAA is published. Slide 28 names `dni-iarpa-baa-10-05@ugov.gov` and FedBizOpps. That BAA PDF was not opened. The program page already records the solicitation line IARPA-BAA-10-05 on [[iarpa-ace]].

Slide 5 states the goal: develop and test tools to provide accurate, timely, and continuous probabilistic forecasts and early warning of global events, by aggregating the judgments of many widely-dispersed analysts. The technical challenges are elicitation, aggregation using data about the users and their judgments, and communication.

Slide 6 says the intelligence community is often asked for forecasts of global events (“estimates”) and consequences of possible actions (“contingent estimates”). Slide 7 says IC forecasts are typically qualitative, that most forecasts depend on human judgments, typically by individual analysts or small groups, and that disagreement among analysts is generally not quantified.

Slide 8 says individuals and small groups are consistently less accurate than methods that mathematically aggregate many independent forecasts. It says unweighted opinion pools and conventional prediction markets have proven difficult to beat, according to the published literature, but that in some cases accuracy has been increased by weighting judgments on cognitive style, past performance, peer-prediction, or risk aversion. It cites no study and prints no rate. It also says no study has optimized aggregation by exploiting large sets of detailed data about the forecasters and their judgments, and that there has been virtually no evaluation of methods for conditional forecasts.

Slide 9 is five periods of one year each. Base: develop elicitation, aggregation, and communication methods, identify correlates of forecasting accuracy, and build tools v1. Option 1: open-source testing begins on unconditional forecasts. Option 2: conditional forecasts begin. Option 4: test on IC systems and problems.

Slide 12 says the aggregation methods should generate forecasts that are substantially more accurate than both the unweighted opinion pool and conventional prediction market forecasts, and that they should continuously improve accuracy over time. Slide 17 says IARPA is not interested in approaches that rely on monetary incentives, encourage strategic misreporting, or require more than two minutes of time per elicitation per user.

Slide 19 names the metrics: mean quadratic score (MQS) against observed discrete events, and mean square percentage error (MSPE) against observed continuous events. Performance is assessed at 12, 24, 36, and 48 months. The milestone is the percent difference over an unweighted linear opinion pool (ULinOP).

Slide 20 prints that difference as 20%, 35%, 50%, 65%, and 65+% for years 1 through 5. Years 1 through 4 list the study population as “Recruited by performer.” Year 5 lists “IC analysts.” Forecasting problems: year 1, open source, chosen by the performer; year 2, open source, unconditional, chosen by IARPA; year 3, open source, unconditional and conditional, chosen by IARPA; years 4 and 5, open source and classified, unconditional and conditional, chosen by IARPA. Metrics across all five years are MQS and MSPE.

Slide 22, “Percentage of users who correctly,” prints 85, 95, and 95 for interpreting probabilities in years 1, 2, and 3; the same 85, 95, and 95 for ordering events by likelihood; and 80, 90, and 90 for segmentation and cluster analysis. The cells do not print a percent sign. The row heading says percentage.

## Claims

- KEEP. On 19 May 2010 the briefing set year-end targets of 20%, 35%, 50%, 65%, and 65+% over an unweighted linear opinion pool, scored by MQS and MSPE. Locator: slides 19 and 20.
- KEEP. Slide 8 says weighting on past performance has increased accuracy in some cases, according to the published literature, and it prints no study and no rate. Locator: slide 8.
- KEEP. Approaches that rely on monetary incentives are out of scope, and elicitation is not to take more than two minutes per user. Locator: slide 17.
- KEEP. The briefing does not name the four techniques in the brief. Locator: the opened slides.
- DROP. Reading 65% as an achieved ACE result, or as the 28 April 2017 finding that averaging the most historically accurate forecasters beat individuals. Slide 2 says the BAA supersedes the briefing, and the BAA was not opened. Slide 20 is a target table. It does not report a result. The 2017 sentence stays on [[iarpa-ace]].

## Countercheck

The strongest new figure is the year-4 target of 65% over a ULinOP. Slide 2, on the same file, says the briefing is for planning and that a BAA supersedes it. The opened tournament papers score Brier scores. They do not print a 65% difference over an unweighted linear opinion pool. Slide 8’s past-performance sentence is the design premise, and it is not a result.
