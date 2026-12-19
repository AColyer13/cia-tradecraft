# Probability aggregation in time-series: Dynamic hierarchical modeling of sparse expert beliefs

Status: KEEP for the sample and the Brier scores this reprint prints. CONTESTED inside the article on whether SACLOG is strictly lowest in every column except Short. CONTESTED with [[mellers-forecasting-tournament-2014]] on the question count and on how long questions stayed open. Not a test of Analysis of Competing Hypotheses, Key Assumptions Check, Devil’s Advocacy, or Red Team Analysis. Not the 28 April 2017 sentence that averaging the most historically accurate forecasters beat individuals.

Tier: peer-reviewed article. Ville A. Satopää, Shane T. Jensen, Barbara A. Mellers, Philip E. Tetlock, and Lyle H. Ungar. *The Annals of Applied Statistics* 8, no. 2 (June 2014): 1256–1280. DOI 10.1214/14-AOAS739. The footnote says received September 2013 and revised March 2014. Opened 30 November 2026 as the arXiv electronic reprint, https://arxiv.org/pdf/1408.0087, abs page https://arxiv.org/abs/1408.0087, version 1, 1 August 2014. The file’s first page prints the journal citation and says the reprint differs from the original in pagination and typographic detail. The reprint’s own page numbers are the locators below. The Project Euclid PDF returned an Incapsula challenge and was not the file read. Unpaywall listed that publisher PDF as open the same day.

`raw/` does not hold this file. The gap is flagged. [[mellers-forecasting-tournament-2014]] left “Satopää et al., in press” unopened. This is that paper. The other Satopää paper named beside it, *International Journal of Forecasting* 30 (2014): 344–356, DOI 10.1016/j.ijforecast.2013.09.009, stayed closed on Unpaywall the same day. This reprint cites that article as Satopää et al. (2014a) and cites [[baron-aggregated-forecasts-2014]] for the claim that a partially informed forecast sits between 0.5 and the most informed forecast.

The work was supported by a research contract to the University of Pennsylvania and the University of California from IARPA via the Department of the Interior National Business Center, contract D11PC20061. The reprint says the views are the authors’ and should not be read as IARPA, DoI/NBC, or U.S. Government policy.

## Locator

Abstract and funding note, reprint page 1. Section 2, reprint pages 3–4. Tables 1 and 2, reprint page 4. Section 6.1, reprint pages 12–13. Table 3, reprint page 11. Table 4 and the cross-validation paragraph, reprint pages 16–17. Section 6.4, reprint pages 19–20. The two example questions’ variance figures, reprint page 21. Disclaimer, reprint pages 22–23.

## What the article reports

Section 2 says forecasters were recruited from professional societies, research centers, alumni associations, science bloggers, and word of mouth (n = 2365). A bachelor’s degree was required. They gave probabilities to the second decimal and rated expertise on a 1-to-5 scale, 1 meaning “Not At All Expert” and 5 meaning “Extremely Expert,” for 166 geopolitical binary events between 29 September 2011 and 8 May 2013. Each question stayed open for a period in which updates were allowed without penalty. Forecasts were scored with the Brier score. Meeting a minimum participation requirement paid $150, and that payment did not depend on accuracy. Leader-boards showed Brier scores for the top 20 experts. The average number of forecasts one expert made in one day was around 0.017. The average group-level response was around 13.5 forecasts per day. Further collection detail is referred to Ungar et al. (2012). That paper was opened the same day as [[ungar-good-judgment-2012]]. It prints more than 2,000 forecasters, an average age of 35, teams of 15–20, and no financial reward. It does not print 2,365, 166 events, or the $150.

Table 1, five-number summaries:

| Statistic | Min. | Q1 | Median | Mean | Q3 | Max. |
| --- | --- | --- | --- | --- | --- | --- |
| Days a question is active | 4 | 35.6 | 72.0 | 106.3 | 145.20 | 418 |
| Experts per question | 212 | 543.2 | 693.5 | 783.7 | 983.2 | 1690 |
| Forecasts by one expert on a question | 1 | 1.0 | 1.0 | 1.8 | 2.0 | 131 |
| Questions an expert entered | 1 | 14.0 | 36.0 | 55.0 | 90.0 | 166 |

Table 2, share of self-reported expertise across the 166 questions: level 1, 25.3 percent; level 2, 30.7; level 3, 33.6; level 4, 8.2; level 5, 2.1.

Probabilities of 0.00 and 1.00 were changed to 0.01 and 0.99. The reprint says the results stay insensitive to the exact censoring if it is done so that those extremes do not dominate the logit. The class labels were balanced by splitting the 166 events into two sets of 83. Those halves contain 8,737 and 8,738 time points.

The out-of-sample test is 10-fold cross-validation. Each fold holds 16 or 17 questions and between 1,760 and 1,764 time points. Aggregation starts at day 2 and continues through the last day, which produces 17,475 Brier scores. A 5-fold check is mentioned and not shown. Short questions are 30 days or fewer (36 questions), medium are 31 to 59 days (32), and long are 60 days or more (98). “Scores by day” averages all 17,475 scores. “Scores by problem” averages inside each question first. The parenthetical figures are what the caption calls standard errors.

Table 4. Lower is better.

| Model | All, by day | Short, by day | Medium, by day | Long, by day | All, by problem | Short, by problem | Medium, by problem | Long, by problem |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SDLM | 0.100 (0.156) | 0.066 (0.116) | 0.098 (0.154) | 0.102 (0.157) | 0.089 (0.116) | 0.064 (0.085) | 0.106 (0.141) | 0.092 (0.117) |
| BSACLOG | 0.097 (0.213) | 0.053 (0.147) | 0.100 (0.215) | 0.098 (0.215) | 0.083 (0.160) | 0.052 (0.103) | 0.110 (0.198) | 0.085 (0.162) |
| SACBRI | 0.096 (0.190) | 0.056 (0.134) | 0.097 (0.190) | 0.098 (0.192) | 0.083 (0.142) | 0.055 (0.096) | 0.106 (0.174) | 0.085 (0.144) |
| SACLOG | 0.096 (0.191) | 0.056 (0.134) | 0.096 (0.189) | 0.098 (0.193) | 0.082 (0.142) | 0.055 (0.096) | 0.105 (0.174) | 0.085 (0.144) |
| EWMBA | 0.104 (0.204) | 0.057 (0.120) | 0.113 (0.205) | 0.105 (0.206) | 0.091 (0.157) | 0.057 (0.095) | 0.121 (0.187) | 0.093 (0.164) |
| EWMLA | 0.102 (0.199) | 0.061 (0.130) | 0.111 (0.214) | 0.103 (0.200) | 0.090 (0.159) | 0.064 (0.109) | 0.120 (0.200) | 0.090 (0.159) |
| EWMA | 0.111 (0.146) | 0.080 (0.101) | 0.116 (0.152) | 0.112 (0.146) | 0.102 (0.108) | 0.080 (0.075) | 0.123 (0.130) | 0.103 (0.110) |

The prose says SACLOG is lowest in every column except Short, where BSACLOG wins. On the synthetic data, Table 3, SACLOG’s quadratic loss on the hidden process is 0.00200, against 0.00226 for SACBRI and 0.00225 for EWMA. Absolute losses are 0.0313, 0.0334, and 0.0339. Bias-vector quadratic losses are 0.077 for SACLOG and 0.147 for SACBRI. EWMA does not estimate that vector.

Section 6.4 says the posterior distributions of the five group-bias terms all fall below the no-bias line at 1.0, so every expertise group is called underconfident. The posterior probability that the most expert group is the least underconfident is approximately 1.0. The posterior probability of a strictly decreasing level of underconfidence is approximately 0.87. Combining the two lowest expertise groups raises that probability to approximately 1.0. The reprint says the exact level moves slightly with the censoring and that the qualitative result does not. It also says a group-level underconfidence finding does not show that individuals are underconfident.

For the two illustrated questions, the estimated disagreement is 2.43 for the European bailout-fund question and 1.77 for the Nikkei question. The estimated volatility is 0.269 and 0.039. The reprint says the bailout fund was ratified before 1 November 2011 and that the Nikkei 225 finished around 8700 on 30 September 2011, against a threshold of 9500.

## Countercheck

The strongest accuracy claim is that the logarithmic Sample-And-Calibrate aggregator beat the other aggregators. Table 4’s by-problem column for all questions does put SACLOG at 0.082, against 0.083 for SACBRI and for BSACLOG and against 0.102 for the exponentially weighted moving average. The prose’s “every column except Short” does not match the ties. By day, SACLOG and SACBRI both print 0.096 overall and both print 0.098 on long questions. By problem, SACLOG, SACBRI, and BSACLOG all print 0.085 on long questions. Short is the exception the prose names: BSACLOG 0.053 by day and 0.052 by problem, against SACLOG’s 0.056 and 0.055. The parenthetical figures are larger than those gaps. The reprint prints no test of one model against another. The 17,475 scores are successive days of the same questions.

The weights in this model are the five self-reported expertise groups. They are not weights for past accuracy. Table 4 compares aggregators with aggregators. It does not print an individual forecaster’s Brier score, so it does not show that an average of historically accurate forecasters beat individuals. EWMA, the aggregator with no expertise bias term, is the worst row in both “All” columns.

## Claims

- KEEP. The sample is 2,365 recruited forecasters and 166 binary geopolitical events dated 29 September 2011 to 8 May 2013. A bachelor’s degree was required. Expertise is a 1-to-5 self-rating. Payment for the minimum was $150 and did not depend on accuracy. Leader-boards listed the top 20. Locator: reprint pages 3–4.
- KEEP. Table 1’s mean days active is 106.3, the median is 72.0, and the maximum is 418. Mean forecasts by one expert on one question is 1.8. Mean questions per expert is 55.0. Locator: Table 1, reprint page 4.
- KEEP. Expertise shares are 25.3, 30.7, 33.6, 8.2, and 2.1 percent. Locator: Table 2, reprint page 4.
- KEEP. The balanced split is 83 events against 83, with 8,737 and 8,738 time points. The cross-validation yields 17,475 Brier scores. Short, medium, and long questions number 36, 32, and 98. Locator: reprint pages 13 and 16–17.
- KEEP. Table 4’s by-problem scores for all questions are 0.089, 0.083, 0.083, 0.082, 0.091, 0.090, and 0.102, in the row order SDLM, BSACLOG, SACBRI, SACLOG, EWMBA, EWMLA, EWMA. By day those seven are 0.100, 0.097, 0.096, 0.096, 0.104, 0.102, and 0.111. Locator: Table 4, reprint page 16.
- KEEP. On the synthetic hidden process, SACLOG’s quadratic loss is 0.00200 against EWMA’s 0.00225. Locator: Table 3, reprint page 11.
- KEEP. All five expertise groups are described as underconfident. The posterior probability that the top expertise group is the least underconfident is approximately 1.0, and the probability of a strictly decreasing pattern is approximately 0.87. Locator: reprint pages 19–20.
- KEEP. Estimated disagreement on the bailout-fund question is 2.43 against 1.77 on the Nikkei question. Estimated volatility is 0.269 against 0.039. The Nikkei finish is given as around 8700. Locator: reprint pages 4 and 21.
- CONTESTED inside the article. The prose says SACLOG is lowest in every column except Short. Table 4 ties SACLOG with SACBRI at 0.096 by day overall and at 0.098 on long questions by day, and it ties SACLOG, SACBRI, and BSACLOG at 0.085 on long questions by problem. Locator: reprint pages 16–17.
- CONTESTED with [[mellers-forecasting-tournament-2014]]. This reprint’s window is 166 events, days active from 4 to 418 with mean 106.3, and leader-boards of the top 20. That article’s window is 199 outcomes, questions open from 2 to 418 days with average 102, and leader boards of the top 10 percent in each condition. Both name contract D11PC20061. The shared maximum is 418. The other figures stay. Locator: reprint pages 3–4 here; printed pages 2–3 of the tournament article.
- DROP. Reading Table 4 as the 28 April 2017 claim that averaging the most historically accurate forecasters outperforms individuals. The groups here are self-ratings. [[iarpa-ace]] still carries the 2017 sentence. This table does not compare an aggregate with individual forecasters.
- DROP. Reading the paper as a test of the four techniques named in the brief. It does not name them.
- DROP. Reading the bold cells as a significance test. No comparison of models is printed, and the parenthetical figures exceed the gaps between the leading rows.
