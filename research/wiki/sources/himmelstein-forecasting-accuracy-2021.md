# Forecasting forecaster accuracy

Status: KEEP for the Hybrid Forecasting Competition samples and the aggregation tables this file prints. CONTESTED on Table 8’s question count. Not the 28 April 2017 averaging sentence. Not Atanasov and others, *Management Science* 63, no. 3: 691–706. Not a test of the four primer techniques.

Tier: peer-reviewed results section, opened at the publisher PDF. Mark Himmelstein, Pavel Atanasov, and David V. Budescu, *Judgment and Decision Making* 16, no. 2 (March 2021): 323–362. DOI 10.1017/S1930297500008597. Cambridge PDF: https://www.cambridge.org/core/services/aop-cambridge-core/content/view/914F973B8C6A9CDCD3F1EA7CF17048D2/S1930297500008597a.pdf/div-class-title-forecasting-forecaster-accuracy-contributions-of-past-performance-and-individual-differences-div.pdf. Opened 16 December 2026.

`raw/` does not hold this file. The gap is flagged. This is not DOI 10.1287/mnsc.2015.2374. On 16 December 2026 OpenAlex returned `oa_status` closed and `any_repository_has_fulltext` false for that DOI. Unpaywall returned `is_oa` false. Semantic Scholar’s open-access field was CLOSED. No full text of Atanasov, Rescober, Stone, Swift, Servan-Schreiber, Tetlock, Ungar, and Mellers was opened. Journal page 358 of this file cites that article and was not that article.

## Locator

Journal page 324, the IARPA contract and the wisdom-of-crowds sentence. Journal pages 330–331, the Season 1 sample and the 188 questions. Journal page 333, equation (3), Brier scores from 0 to 2. Journal page 337, Table 2. Journal page 338, the individual-difference test. Journal page 341, the R² at 80 questions. Journal pages 343–345, the out-of-sample aggregation, Table 6, and Table 7. Journal pages 346–348, the Season 2 sample and the half split. Journal page 348, Table 8. Journal pages 352–353, the Season 2 aggregation, Table 12, and Table 13.

## What the file says

The support line on journal page 324 names the Office of the Director of National Intelligence and IARPA, via 2017-17071900005. The same page says the wisdom-of-crowds principle predicts that crowdsourced aggregations will substantially outperform individual forecasters, including highly trained experts. The citations are Budescu and Chen (2014), Davis-Stober and others (2014), and Surowiecki (2005). That sentence is the principle. It is not a result of the two seasons below.

The data are the Synergistic Anticipation of Geopolitical Events group in IARPA’s Hybrid Forecasting Competition, not the 2011–2015 Aggregative Contingent Estimation tournament. Season 1 assigned 1,939 volunteers. Of those, 559 forecast. The core sample is the 326 who made at least five forecasts: mean age 43.67 (SD 14.12), 15.0 percent women. They forecast 188 questions from March through November 2018. Mean duration 67.97 days (SD 49.41). The questions were 88 binary, 15 unordered multinomial, and 85 ordinal. Those three counts add to 188.

Equation (3) on journal page 333 sets the Brier score from 0 to 2. Table 6’s mean daily Brier scores are on that scale. The note says higher Brier scores are worse and higher normalized accuracy is better.

Table 2, N = 326, splits Season 1 into the first 94 questions to resolve and the remaining 94. The same-measure cells across those halves print .36, .40, and .36. Figure 3, same n, prints correlations .834, .782, and .880.

The individual-difference model on the core sample beat a time-only model, χ²(7) = 35.11, p < .001, R² = .14. Table 4 gives education a dominance weight of .063, 44.3 percent of that R². Political-knowledge overconfidence in the core sample had mean 0.02 (SD 0.09): 133 well calibrated, 127 overconfident, and 66 underconfident. Those three counts add to 326.

With the first 80 resolved questions in hand, and only forecasters who had forecast in the first slice (n = 216), the model R² values for the remaining questions were .57 for the item-response estimate, .41 for the hierarchical estimate, and .34 for the simple estimate.

The aggregation used the first 60 questions to calibrate, the next 64 to train, and the last 64 to test, n = 202. Those three blocks add to 188. Table 6’s mean daily Brier scores on the test questions are 0.271 unweighted, 0.251, 0.240, and 0.238 without individual differences, and 0.239, 0.242, 0.242, and 0.236 with them. The 0.236 is the item-response weight plus individual differences. Its normalized accuracy is 0.568, against 0.450 unweighted. The hierarchical ANOVA is F(7, 48169) = 260.13, p < .001. Table 7’s Cohen’s d against the unweighted row runs from 0.09 to 0.16. The item-response weight over individual differences alone is d = 0.02.

Season 2 recruited 547 forecasters on Amazon Mechanical Turk: 229 women (42 percent), mean age 36.68 (SD 10.88). They forecast 398 questions from April through November 2019. Mean duration 87.07 days (SD 55.85). With performance on 200 questions, R² on the later questions was .53, .48, and .41 for the same three estimates, n = 409. The test aggregation used 391 forecasters and the last 98 questions. Table 12’s unweighted mean daily Brier score is 0.339. The item-response row without individual differences is 0.324. The three with-individual-difference rows that include an accuracy estimate are each 0.325. The ANOVA is F(7, 78567) = 122.46, p < .001. Journal page 352 says none of the differences among models that included an ability estimate were significant.

The file does not name Analysis of Competing Hypotheses, the key assumptions check, devil’s advocacy, or red team analysis. It does not print the 28 April 2017 sentence.

## Claims

- KEEP. Season 1 core sample: 326 of 559 active forecasters, from 1,939 assigned, on 188 questions from March through November 2018. Locator: journal pages 330–331.
- KEEP. Equation (3) sets the Brier score from 0 to 2. Table 6’s lowest mean daily Brier score is 0.236, against 0.271 unweighted, on 64 test questions and 202 forecasters. Locator: journal pages 333 and 345.
- KEEP. That contrast is F(7, 48169) = 260.13, p < .001, and the item-response gain over individual differences alone is d = 0.02. Locator: journal pages 343–346.
- KEEP. Season 2: 547 Mechanical Turk forecasters, 398 questions, April through November 2019. Table 12’s unweighted mean daily Brier score is 0.339 against 0.324 for the item-response weight, n = 391 and 98 questions. Locator: journal pages 346 and 353.
- KEEP. The support line names IARPA contract 2017-17071900005. Locator: journal page 324.
- CONTESTED. Table 8’s caption says two sets of 94 Season 2 questions. Section 3.2 says the split is the first 199 questions to resolve, and the season has 398 questions. Locator: journal pages 348 and 346.
- DROP. Reading Table 6 or Table 12 as an average of historically accurate forecasters against individual forecasters. Both tables compare weighted aggregates with an unweighted aggregate.
- DROP. Reading journal page 324’s “substantially outperform individual forecasters” as this file’s result. The sentence states the wisdom-of-crowds principle and cites three other works.
- DROP. Reading that sentence’s “substantially” and “highly trained experts” as the wording of [[davis-stober-crowd-wise-2014]]. The opened Collective Intelligence file does not print those words.
- DROP. Reading this file as the 28 April 2017 IARPA sentence, as DOI 10.1287/mnsc.2015.2374, or as a test of the four primer techniques. The seasons are 2018 and 2019. The 2017 article is a citation on journal page 358.

## Countercheck

The strongest new pair is 0.236 against 0.271. The note on Table 6 says the first number is a mean daily Brier score, and equation (3) runs that score from 0 to 2. The unweighted row is still a crowd aggregate. The ANOVA’s 48,169 degrees of freedom are not 202 forecasters and are not 64 questions. Table 7’s d = 0.02 is the paper’s own comparison of the best weight with individual differences alone, and the prose says the practical difference is much smaller than the gain over the unweighted row. Season 2 does not repeat the 0.236. Its ability-estimate rows sit between 0.323 and 0.325, against 0.339 unweighted, and those ability rows do not differ. The 28 April 2017 sentence remains a different claim.
