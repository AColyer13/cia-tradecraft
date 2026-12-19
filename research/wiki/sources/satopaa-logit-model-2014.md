# Combining Multiple Probability Predictions Using a Simple Logit Model

Status: KEEP for the Brier scores and the sample this chapter prints. CONTESTED inside the chapter on whether the maximum-likelihood fit has the lowest logarithmic score. Not the 28 April 2017 sentence that averaging the most historically accurate forecasters beat individuals. Not a test of the four primer techniques. The journal typeset was not opened.

Tier: chapter 2 of a doctoral dissertation. Ville A. Satopää, *Partial Information Framework: Basic Theory and Applications*, University of Pennsylvania, 2016. The title page dates the degree to 2016. The PDF metadata date the file to 20 April 2016. The chapter footnote says it is joint work with Jonathan Baron, Dean P. Foster, Barbara A. Mellers, Philip E. Tetlock, and Lyle H. Ungar. The dissertation bibliography cites the same title as *International Journal of Forecasting* 30, no. 2 (2014): 344–356. That journal typeset was not opened. On 7 December 2026 OpenAlex returned `oa_status` closed and `any_repository_has_fulltext` false for DOI 10.1016/j.ijforecast.2013.09.009. Locators below are the dissertation’s printed page numbers.

Opened 7 December 2026 from https://repository.upenn.edu/server/api/core/bitstreams/3b96cab9-93a7-43d2-81c6-0657aa442df7/content. The repository record is https://repository.upenn.edu/entities/publication/73b065a2-0ce4-41ba-b7b8-d088b877673e/full.

`raw/` does not hold this file. The gap is flagged. This is not DOI 10.1287/mnsc.2015.2374. OpenAlex returned the same closed status for that DOI the same day. No full text of Atanasov and others was opened.

## Locator

Abstract and the sample sentence, printed page 10. The real-data description, printed page 13. The equal-weight limit, printed page 16. The first-three-days sample, the $150, and the day counts, printed page 27. The replacement of 0 and 1, printed page 28. The training-error figure and the value of *a* near 2, printed page 31. Table 2.1, printed page 32. The group confidence interval, printed page 33. The mean absolute difference of 0.175, printed page 34. The funding note, printed page 36.

## What the chapter says

The abstract says the aggregator was tested on a dataset in which over 1,300 experts tried to predict 69 geopolitical events, and that it was superior to several widely used aggregation algorithms. Printed page 13 repeats the headcount and the 69 problems and says the forecasters ranged from graduate students to forecasting and political science faculty and practitioners. It points to an appendix for the problems and to Ungar et al. (2012) for collection. [[ungar-good-judgment-2012]] is that report. It says more than 2,000 forecasters and that no financial reward was given.

Printed page 16 limits the chapter to an equally weighted aggregator. It cites Graefe et al. (2014a), Armstrong (2001), and Clemen (1989) for equal weights unless there is strong evidence for unequal weights. Those three were not opened. The chapter does not weight forecasters by past accuracy.

Printed page 27 says forecasters received $150 for meeting minimum participation requirements, regardless of accuracy, and that a leaderboard showed Brier scores for the top 20. Each of the 69 events had two outcomes. Active days ranged from 2 to 173, with a mean of 54.7. The analysis uses the first three days of each problem, and only the most recent forecast if an expert forecast more than once in that window. The 69 pools then run from 86 to 647 forecasters, with a mean of 235.1. [[satopaa-probability-aggregation-2014]], which is chapter 3 of this same dissertation, prints 166 events and a mean of 106.3 days. Those are a different cut. Both stay.

Printed page 28 says each of the 69 pools contained both a zero and a one, which leaves the geometric mean of the odds undefined. Zeros and ones were replaced with 0.01 and 0.99. The last three days were not tabled. The prose says the average Brier scores were very close to zero and that the median was already close to the truth.

Figure 2.4, discussed on printed page 31, is training error. The prose says the maximum-likelihood version of the geometric-mean aggregator had the lowest Brier score across the forecaster counts on that figure, and that most of the improvement occurred before roughly 50 forecasters per problem. The figure’s points have no numeric labels in the text. The same page says the optimal level of *a* is around 2.0, which the chapter reads as group underconfidence.

Table 2.1, printed page 32, is repeated subsampling, 1,000 times. The mean, median, and equally weighted logarithmic opinion pool do not use training data. Their scores are from the *K* = 30 split. Brier scores, with standard deviations in parentheses:

- Mean 0.150 (0.032). Bias correction leaves 0.150 (0.032).
- Median 0.140 (0.038), and 0.139 (0.038) after the bootstrap correction.
- Logarithmic opinion pool 0.132 (0.039), and 0.131 (0.039) after that correction.

For the one-parameter aggregators the columns are Brier, then logarithmic score, and within each the order is the Brier-score fit and then the maximum-likelihood fit.

At *K* = 30, test size 39: the beta-transformed linear pool is 0.126 (0.027) and 0.125 (0.026); the arithmetic-mean odds aggregator is 0.127 (0.027) and 0.125 (0.026); the geometric-mean aggregator is 0.124 (0.028) and 0.122 (0.026). Logarithmic scores for that geometric-mean row are 0.401 (0.134) and 0.394 (0.127).

At *K* = 60, test size 9: the beta pool is 0.122 (0.061) and 0.121 (0.064); the arithmetic-mean odds aggregator is 0.122 (0.061) and 0.121 (0.065); the geometric-mean aggregator is 0.119 (0.060) and 0.118 (0.064). Logarithmic scores for that last row are 0.376 (0.165) and 0.377 (0.188).

The logarithmic score is the printed loss, minus the average of *Z* log *p̂* and (1 − *Z*) log(1 − *p̂*). Lower is better. The prose on the same page says the maximum-likelihood geometric-mean aggregator achieves the lowest Brier and logarithmic scores by a noticeable margin. In the *K* = 60 logarithmic column, 0.376 is lower than 0.377. Those two cells stay. CONTESTED.

Printed page 33 says a strictly decreasing trend in *a* across the five expertise levels was not statistically significant. The 99 percent interval for *a* when expertise is ignored is [1.161, 3.921]. It does not include 1. The chapter reads that as group underconfidence. Figure 2.6’s point estimates are not printed as numbers. Printed page 14 says the highest self-reported expertise group was overconfident. That sentence and the non-significant trend stay. The figure was not given numeric labels in the text.

Printed page 34 says the mean absolute difference between the maximum-likelihood geometric-mean aggregate and the arithmetic mean, across the 69 problems, was 0.175. Printed page 36 names IARPA contract D11PC20061, the same number as [[satopaa-probability-aggregation-2014]] and [[tetlock-forecasting-tournaments-2014]].

The chapter does not name Analysis of Competing Hypotheses, the key assumptions check, devil’s advocacy, or red team analysis. It does not print 35 percent. [[tetlock-forecasting-tournaments-2014]], journal page 291, assigns a 35 percent extremizing boost to a citation bundle that includes this article. The chapter does not print that percentage. It does not print a comparison of an average of historically accurate forecasters with individual forecasters. The kept scores compare aggregators with aggregators.

## Claims

- KEEP. Over 1,300 forecasters and 69 binary geopolitical events. The scored window is the first three days. Pools run from 86 to 647 forecasters, mean 235.1. Active days run from 2 to 173, mean 54.7. Locator: printed pages 10, 13, and 27.
- KEEP. Participation pay is $150, independent of accuracy. The leaderboard shows the top 20. Locator: printed page 27. [[ungar-good-judgment-2012]] says no financial reward was given. Both sentences stay.
- KEEP. Table 2.1’s *K* = 30 Brier scores: mean 0.150 (0.032), median 0.140 (0.038), logarithmic opinion pool 0.132 (0.039), and the geometric-mean aggregator 0.124 (0.028) under the Brier fit and 0.122 (0.026) under maximum likelihood. At *K* = 60 that aggregator is 0.119 (0.060) and 0.118 (0.064). Locator: printed page 32. No p-value is printed.
- KEEP. The group interval for *a* is [1.161, 3.921] and does not include 1. The optimal *a* on the training figure is around 2.0. The mean absolute gap versus the arithmetic mean is 0.175. Locator: printed pages 31, 33, and 34.
- KEEP. The chapter uses equal weights. Every pool’s zeros and ones were replaced with 0.01 and 0.99. Funding is contract D11PC20061. Locator: printed pages 16, 28, and 36.
- CONTESTED inside the chapter. Printed page 32 says the maximum-likelihood geometric-mean aggregator has the lowest logarithmic score. Table 2.1’s *K* = 60 logarithmic cells are 0.376 for the Brier-score fit and 0.377 for maximum likelihood. The printed loss is lower at 0.376.
- DROP. Reading Table 2.1 as the 28 April 2017 claim that averaging the most historically accurate forecasters beat individuals. The rows are aggregators. The weight on each forecaster is equal. [[iarpa-ace]] still carries the 2017 sentence. DOI 10.1287/mnsc.2015.2374 stayed closed.
- DROP. Reading 0.122, 0.118, or the gap from 0.150 as the 35 percent extremizing boost on journal page 291 of [[tetlock-forecasting-tournaments-2014]]. This chapter does not print 35 percent. The journal pages 344–356 were not opened, so the drop is about this chapter, not about an unseen journal line.
- DROP. Reading the chapter as a test of the four techniques in the March 2009 primer. It does not name them.
- DROP. Reading 69 events, mean 54.7 days, or “over 1,300” as the sample in [[satopaa-probability-aggregation-2014]]. That file prints 166 events, mean 106.3 days, and 2,365 forecasters. Chapter 3 of this dissertation is that paper. The two cuts stay separate.

## Countercheck

The strongest accuracy figure is the *K* = 30 maximum-likelihood Brier score, 0.122 (0.026), against the arithmetic mean, 0.150 (0.032). The chapter prints no test of that gap. The reported standard deviations overlap. The mean’s score and the tuned score at *K* = 60 do not share a test set: *K* = 30 holds out 39 problems, and *K* = 60 holds out 9. The fair pair on one split is 0.122 against 0.150, not 0.118 against 0.150.

The geometric-mean row exists only after every pool’s zeros and ones were moved to 0.01 and 0.99. The window is the first three days. The last three days were not given a table. The comparison is one aggregate against another. It is not an average of forecasters selected for past accuracy, and it is not a score for an individual forecaster. (0.150 − 0.122) / 0.150 = 0.187. That ratio is this cycle’s arithmetic. The chapter does not print it, and it is not 35 percent.
