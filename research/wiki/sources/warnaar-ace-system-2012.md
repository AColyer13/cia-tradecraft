# The Aggregative Contingent Estimation System: Selecting, Rewarding, and Training Experts in a Wisdom of Crowds Approach to Forecasting

Status: KEEP for what this report prints. The “about 20%” sentence is a comparison with an unweighted average. It is not the 28 April 2017 Good Judgment sentence, and it is not the 19 May 2010 year-1 target.

Tier: AAAI spring-symposium technical report. Dirk B. Warnaar and others. AAAI Technical Report SS-12-06, *Wisdom of the Crowd: Papers from the AAAI 2012 Spring Symposium*. Printed pages 75–76. Copyright 2012, Association for the Advancement of Artificial Intelligence. Opened 5 December 2026 from https://cdn.aaai.org/ocs/4290/4290-19551-1-PB.pdf. The PDF metadata titles the same paper and dates creation to 15 February 2012.

`raw/` does not hold this file. The gap is flagged. This is not [[ungar-good-judgment-2012]]. That report is FS-12-06, printed pages 37–42. This one is SS-12-06. It is not DOI 10.1287/mnsc.2015.2374. OpenAlex still marked that DOI closed on 5 December 2026, with no repository full text.

## Locator

Abstract and the project description, printed page 75. “Forecaster Rewards” and the start of “Forecaster Training,” printed page 75. The rest of the training section, “Expert Selection,” “Aggregation Models,” “Summary,” the contract acknowledgment, and the references, printed page 76.

## What the report says

The abstract says the Aggregative Contingent Estimation System, at http://www.forecastingace.com, is designed to elicit and aggregate forecasts from large, diverse groups. The next paragraph says the project is funded by IARPA and is a collaboration between seven universities and Applied Research Associates. The examples are the outcome of presidential elections in Taiwan and a possible downgrade of Greek sovereign debt. The stated goal is new methods for collecting and combining forecasts from many widely dispersed individuals in order to increase the predictive accuracy of the aggregate. Volunteers from the general public give the forecasts on the web. The case study covers rewards, training, and selecting experts, meaning estimating expertise in order to weight forecasts. It also says the statistical aggregation models are consistently beating the baseline, which the same sentence calls the unweighted average forecasts.

The byline names Applied Research Associates, the University of Missouri, the University of California–Irvine, the University of Maryland, Wake Forest University, Fordham University, the University of Michigan, Global Cognition, and Ohio State University. That is seven universities. Global Cognition is also on the byline. The “seven universities” sentence does not name it. Eric R. Stone is listed at Wake Forest University. The closed *Management Science* article’s byline places an Eric Stone at Pluralsight. This report is not that article.

Forecaster rewards, printed page 75: feedback and a performance-based points system. After a forecast, the contributor sees the crowd’s beliefs. Resolved problems get a summary of the outcome, the trends, and the crowd’s beliefs. Influence on group accuracy is the Brier score recomputed with that contributor’s forecasts held out. Those influence scores are ranked on leaderboards that reset at the start of each month. Contributors can form groups. The report says it is experimenting with structured communication. It prints no result for that experiment.

Forecaster training, printed pages 75–76: a “Forecasting Ace University” series, with material on high-stakes forecasting, a lecture on calibration, a FAQ on scoring rules, and a tutorial on score computation. Automated training based on resolved problems is described as planned, not as done. The citation is Lichtenstein and Fischhoff, *Organizational Behavior and Human Performance* 26 (1980): 149–171. That article was not opened. Feedback on others’ forecasts, trends, and accuracy is called a second form of training.

Expert selection, printed page 76: an expert, for this study, is “someone whose judgments are exceptionally accurate.” Three strategies are named. Past performance would weight a current forecast by a contributor’s average Brier score on previous problems. The report says this fails when the current problem is substantively different, and it fails for new contributors. Profile data come from a registration survey: places lived, places traveled, forecasting experience, and self-rated expertise, plus time on each problem and visits to the site. The report says contributors are often poor judges of their own expertise, so self-report measures are not always useful. Latent expertise is a parameter inside an aggregation model, estimated from the forecasts without knowing the outcome. The citations are Lee, Steyvers, de Young, and Miller, in press in *Topics in Cognitive Science*, and Merkle and Steyvers, *Lecture Notes in Computer Science* 6589 (2011): 236–243. Neither was opened. No separate accuracy figure is printed for any one of the three strategies.

Aggregation models, printed page 76: more than 100 unique models, using expertise, the time of each forecast, and performance on resolved problems. “The best models are currently beating unweighted average forecasts by about 20%.” The same paragraph says it has been most useful to calibrate contributor forecasts, weight forecasts by recency, and use data from resolved forecasting problems. No sample size, no question count, no Brier score, no p-value, and no date window are printed.

The summary says the methods significantly improve forecasting accuracy, and that the project uses a volunteer workforce with no monetary rewards. The acknowledgment names IARPA contract D11PC20059, through the Department of the Interior National Business Center. The views are the authors’, not an official IARPA or U.S. Government endorsement.

The report does not name Analysis of Competing Hypotheses, the key assumptions check, devil’s advocacy, or red team analysis. It does not name the Good Judgment Project.

## Claims

- KEEP. ACES is an IARPA project under contract D11PC20059, and the report defines an expert as someone whose judgments are exceptionally accurate. Locator: printed pages 75 and 76.
- KEEP. The best models were, in the report’s words, beating unweighted average forecasts by about 20 percent, using calibration, recency weights, and data from resolved problems, among more than 100 models. Locator: “Aggregation Models,” printed page 76.
- KEEP. Contributors were volunteers, leaderboards reset monthly, and influence was a hold-out Brier score. The report says there were no monetary rewards. Locator: printed pages 75 and 76.
- DROP. Reading “about 20%” as the 28 April 2017 sentence that averaging the most historically accurate forecasters beat individual forecasters. The baseline here is the unweighted average. The 2017 item is about Good Judgment data. This report does not mention that comparison.
- DROP. Reading “about 20%” as the year-1 target on [[ace-proposers-day-2010]], slide 20, having been met. That target is 20% over an unweighted linear opinion pool. This report does not say it is that target, and it prints no quadratic score.
- DROP. Reading the past-performance paragraph as a scored test. It describes a method and two ways it fails. It prints no percentage of its own.

## Countercheck

The strongest new sentence is “about 20%.” It sits in one paragraph on printed page 76. That paragraph names no number of forecasters, no number of questions, no pair of Brier scores, and no test. “About” and “currently” are the report’s words. The thing being beaten is the unweighted average, which is already an aggregate. The three expertise strategies above that paragraph are not given their own percentages, so the 20 percent cannot be assigned to past-performance weighting alone. [[iarpa-ace]] still carries the 28 April 2017 sentence about Good Judgment. [[ace-proposers-day-2010]] still carries a separate 20% figure, and slide 2 of that briefing says the BAA supersedes it. IARPA-BAA-10-05 was not opened. DOI 10.1287/mnsc.2015.2374 was still closed.
