# Two Reasons to Make Aggregated Probability Forecasts More Extreme

Status: KEEP for the Year 1 transformation table this article prints. CONTESTED with [[mellers-forecasting-tournament-2014]] on the Year 1 headcount, the number of questions, and how long questions stayed open. Not a test of Analysis of Competing Hypotheses, Key Assumptions Check, Devil’s Advocacy, or Red Team Analysis. Not the 28 April 2017 sentence that averaging the most historically accurate forecasters beat individuals.

Tier: peer-reviewed article. Jonathan Baron, Barbara A. Mellers, Philip E. Tetlock, Eric Stone, and Lyle H. Ungar. *Decision Analysis* 11, no. 2 (June 2014): 133–145. DOI 10.1287/deca.2014.0293. Opened 29 November 2026 from the Wharton faculty posting of the INFORMS typeset, https://faculty.wharton.upenn.edu/wp-content/uploads/2015/07/2015---two-reasons-to-make-aggregated-probability-forecasts_1.pdf. The file’s download line is 25 June 2015. Unpaywall marked the DOI closed the same day. Journal pages are the locators below.

`raw/` does not hold this file. The gap is flagged. [[mellers-forecasting-tournament-2014]], printed page 8, cites “Baron, Ungar, Stone, Mellers, & Tetlock, in press.” Printed page 9 cites “Baron et al., 2014,” and the reference list gives the in-press entry in that author order. The opened typeset’s author order is Baron, Mellers, Tetlock, Stone, and Ungar. This paper’s reference list cites that tournament article as *Psychological Science*, forthcoming.

The other two aggregation papers named on that printed page were still closed on 29 November 2026. Satopää, Baron, Foster, Mellers, Tetlock, and Ungar, *International Journal of Forecasting* 30 (2014): 344–356, DOI 10.1016/j.ijforecast.2013.09.009, stayed closed on Unpaywall again on 30 November 2026. Satopää, Jensen, Mellers, Tetlock, and Ungar, *The Annals of Applied Statistics* 8, no. 2 (June 2014): 1256–1280, was opened that day as [[satopaa-probability-aggregation-2014]]. Its Table 4 is a different aggregator and a different question count.

## Locator

Abstract, page 133. Section 6, “A Demonstration from Data,” pages 139–140. Table 1, page 140. The noise reading, page 141. Discussion, page 141. Contributor notes, pages 144–145.

## What the article reports

The abstract says a weighted average of many people’s probabilities fits the world better if the aggregate is pushed toward 0 or 1. It names two reasons. Random error compresses the mean toward 0.5. That compression, it says, does not hit the median, or arguably the mean of the log odds. The second reason hits the mean, the median, and the mean of the log odds: each forecaster allows for information he or she does not have.

Section 6 uses the first year of the study [[mellers-forecasting-tournament-2014]] reports. It says more than 2,000 people were recruited. It then says 1,973 forecasters responded to 102 questions, 87 questions were resolved, the mean number of questions attempted was 47, and the mean number of days a question was available was 56. Footnote 4 says one question was omitted as a near miss, leaving 86. The worked example is whether Silvio Berlusconi would leave office before 1 January 2012. All forecasters received some instruction in calibration. Some received more. Footnote 5 says the results are incomplete, the study was in its third year when the paper was written, and the demonstration is illustrative.

The fitted transformation is the constant *a* that minimized the mean Brier score on the 80 questions with two options. Footnote 7 says one further question was omitted because it seemed misleading and the mean probability was on the wrong side of 0.5. Expertise is a five-point self-rating on each of those 80 questions. The paper says average Brier scores were better when those ratings were used as weights, and that the lowest levels of expertise got no weight. It prints no Brier score for that weighted run. The table uses a median split on each question instead. Footnote 6 says missing days were filled with a decay of 0.6: each passing day multiplied a forecast’s weight by 0.6, and a new forecast set the earlier weights to 0.

Table 1, two options only. Lower Brier scores are better. The error in parentheses is the standard deviation from leaving out one of the 86 questions at a time.

| Expertise | Method | *a* (error) | Brier, optimized | Brier, *a* = 1 |
| --- | --- | --- | --- | --- |
| High | Mean | 2.43 (0.05) | 0.148 | 0.187 |
| High | Median | 1.78 (0.03) | 0.160 | 0.176 |
| Low | Mean | 3.08 (0.09) | 0.139 | 0.196 |
| Low | Median | 2.34 (0.06) | 0.153 | 0.184 |

Page 141 reads the same constants off the figure: median transformations 1.78 for experts and 2.34 for nonexperts; mean transformations 3.08 for nonexperts and 2.43 for experts. It says the inferred noise is 2.98 for nonexperts and 2.47 for experts. The sentence places the 3.08 and 2.43 lines “as shown in Figure 2.” Figure 3’s note says those horizontal lines are the optimal transforms for the expert and nonexpert means. Figure 2 is the simulation, and its note says the median constants match zero noise.

The discussion says one transformation constant per condition is unlikely to be optimal, and that expertise was not broken down as far as it could be. It points to the logit transformation in Satopää et al. 2014. That paper was not opened.

The contributor note calls Jonathan Baron a professor of psychology at the University of Pennsylvania, with a B.A. from Harvard in 1966 and a Ph.D. from the University of Michigan in 1970. It calls Barbara A. Mellers the Heyman University Professor at the University of Pennsylvania.

## Countercheck

The strongest accuracy claim is that pushing the aggregate away from 0.5 lowered the Brier score. Table 1 says that in every row. The high-expertise mean moves from 0.187 to 0.148. The low-expertise mean moves from 0.196 to 0.139. The smallest optimized score in the table is that low-expertise mean, 0.139, not the high-expertise mean, 0.148. The prose says self-ratings helped when used as weights. It does not say the high-expertise half beat the low-expertise half once both aggregates were transformed.

The note under Table 1 estimates error by leaving out one of 86 questions. The sentence that introduces the scores says the constant was fit across the 80 two-option questions, and footnote 7 omits one more. The paper does not say those are the same set.

Footnote 5 says the demonstration is incomplete and illustrative. It is not the algorithm that won the tournament, and it is not a comparison of historically accurate forecasters with individuals. The 0.6 factor is a decay on a forecaster’s own earlier days, not a weight for past accuracy.

## Claims

- KEEP. In the Year 1 demonstration, 1,973 forecasters responded to 102 questions, 87 were resolved, the mean number attempted was 47, and the mean availability was 56 days. One near miss was dropped, leaving 86. Locator: pages 139–140 and footnote 4.
- KEEP. Table 1’s optimized Brier scores are 0.148, 0.160, 0.139, and 0.153, against 0.187, 0.176, 0.196, and 0.184 with no transformation. The constants *a* are 2.43, 1.78, 3.08, and 2.34. Locator: Table 1, page 140.
- KEEP. Page 141 puts the inferred noise at 2.98 for nonexperts and 2.47 for experts. Locator: page 141.
- KEEP. Self-reported expertise is a five-point rating, and the table’s split is a median split on each question. The paper says using the ratings as weights improved average Brier scores and gives the lowest levels no weight. It prints no score for that weighted comparison. Locator: page 140.
- CONTESTED with [[mellers-forecasting-tournament-2014]]. This paper’s Year 1 line is 1,973 forecasters, 87 resolved questions, and a mean of 56 days. The tournament article’s Year 1 line is 2,246 participants at the start, 1,593 survey respondents, 85 questions in the Brier scores, a mean of 48 questions attempted, and a mean of 102 days open. This paper cites that article as the detailed account. Both sets stay. Locator: pages 139–140 here; printed pages 3–4 of the tournament article.
- CONTESTED inside the article. Page 141 says the mean transformations 3.08 and 2.43 are shown in Figure 2. Figure 3’s note assigns those horizontal lines to the expert and nonexpert means. The numbers match Table 1. Locator: pages 140–141.
- DROP. Reading Table 1 as the 28 April 2017 claim that averaging the most historically accurate forecasters outperforms individuals. The weights named here are a self-rating and a 0.6 daily decay. [[iarpa-ace]] still carries the 2017 sentence. This table does not.
- DROP. Reading the paper as a test of the four techniques named in the brief. It does not name them.
