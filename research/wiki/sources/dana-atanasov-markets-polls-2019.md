# Are markets more accurate than polls? The surprising informational value of “just asking”

Status: KEEP for the Year 3 market comparison and the stepwise Brier scores. CONTESTED inside the article on the 12 percent sentence, the degrees of freedom, the Wald statistics against the printed standard errors, and the table note’s “frequency weights.” Not a test of Analysis of Competing Hypotheses, Key Assumptions Check, Devil’s Advocacy, or Red Team Analysis. Not the 28 April 2017 sentence that averaging the most historically accurate forecasters beat individuals.

Tier: peer-reviewed article. Jason Dana, Pavel Atanasov, Philip Tetlock, and Barbara Mellers. *Judgment and Decision Making* 14, no. 2 (March 2019): 135–147. Opened 1 December 2026 from the journal PDF https://jbaron.org/journal/18/18919/jdm18919.pdf. The HTML at the same path was opened the same day. The corrigendum, dated 20 April 2019, is https://jbaron.org/journal/18/18919/Corrigendum.html. Journal pages are the locators below. The authors license the article under Creative Commons Attribution 3.0.

`raw/` does not hold this file. The gap is flagged.

The contributor note on journal page 135 names Jason Dana at Yale University and the other three authors in the Department of Psychology at the University of Pennsylvania. The same page says B. Mellers, J. Dana, P. Atanasov, and P. Tetlock developed the study concept, and that J. Dana and P. Atanasov developed the tests and performed the analyses. Funding is IARPA contract D11PC20061 through the Department of Interior National Business Center. The page says the views are the authors’ and should not be read as official policies of IARPA, the Department of the Interior, or the U.S. government.

OpenAlex, checked the same day, still marked DOI 10.1287/mnsc.2015.2374 and DOI 10.1016/j.ijforecast.2013.09.009 closed. Semantic Scholar marked the Management Science DOI closed. No full text of either article was opened. This paper’s reference list is not a substitute for those articles.

## Locator

Funding, affiliations, and the license, journal page 135. The ACE assignment and the aggregation rules, journal pages 136–138. Table 1 and the order checks, journal page 138. The stepwise means, the paired tests, and footnotes 1 and 2, journal page 139. Tables 2 and 3, journal pages 140–141. The activity shares and Table 4, journal pages 141 and 143. The discussion’s forecast count, journal page 142. The corrigendum, 20 April 2019.

## What the article reports

Five hundred thirty-five volunteers in the third year of the ACE tournament were randomly assigned to a prediction market. The page calls the sponsor the Intelligence Advanced Research Project Activity. Before an order could be confirmed, the participant reported a probability from 0 to 100. The file contains 113 binary questions. Questions stayed open for an average of 102 days. The data include 46,168 market orders and self-reported beliefs. The analysis focuses on the 37,000 orders that were matched into trades. Participants were U.S. citizens, mostly male (80 percent), average age 43, and 70 percent had postgraduate training. A participant who traded and reported beliefs on at least 25 events received a $250 Amazon gift card. Payment was for participation, not for performance in the market.

The aggregate uses the algorithm in Atanasov et al. (2017), with parameters fit on other forecasters in a prior year. Only the 20 percent most recent self-reports were kept. Past accuracy supplied weights from .1 to 1, and those weights were raised to an exponent of 4. The aggregate was then extremized with Baron et al.’s formula at a = 2. The reference for that formula is the opened article [[baron-aggregated-forecasts-2014]]. This paper sets a = 2 from prior-year data. It does not say that the 2014 article’s fitted constants were 2.

Brier scores in this article run from 0 to 2. The worked example is (.7 − 1)² + (.3 − 0)² = 0.18 when a 70 percent forecast is right, and 0.98 when it is wrong. A 50 percent forecast scores 0.5. These are not the 0-to-1 scores in [[mellers-forecasting-tournament-2014]], [[mellers-drivers-accuracy-2015]], or [[satopaa-probability-aggregation-2014]].

The unweighted mean of the self-reports scored .283. Prices, the last trade at midnight Pacific time, scored 0.227. Keeping the 20 percent most recent reports scored 0.249. Adding prior-accuracy weights scored 0.217. Extremizing scored 0.210. The prose says that full aggregate was a 12 percent reduction over prices, and it was not significant: paired t(112) = 1.44, p = .15, d = .14. The practical equivalents are 66.3 percent for prices and 67.6 percent for the full aggregate. The simple mean of the full aggregate and the prices also scored 0.210, paired t(112) = 2.92, p = 0.004, d = .27, and it was better on 85 percent of the 113 questions. Footnote 1 says the two 0.210 scores are similar and that the hybrid test has smaller standard errors. Footnote 2 says both the full aggregate and the hybrid beat prices on mean absolute error, t > 4.00, p < .001. The footnote does not print the absolute errors.

Order prices and stated beliefs correlated r = 0.66. Sixteen percent of orders had a negative implied profit margin: 13 percent of new positions and 28 percent of reversals. Among forecasters with at least 25 events, belief accuracy and earnings correlated r = 0.55. Aggregated beliefs and prices correlated r = .95.

Table 2, a GEE of the daily Brier gap on 11,251 observations and 113 questions: intercept −0.042 (0.019), Wald 4.73, p = 0.030; bid-ask spread 0.197 (0.009), Wald 5.03, p = .025; months to resolution 0.014 (0.003), Wald 16.04, p < .001. Positive coefficients mean prices did worse than the aggregated beliefs.

Table 3 splits the question’s life in half. First half, Brier scores: prices 0.271, beliefs 0.232, hybrid 0.240. Calibration 0.021, 0.014, and 0.008. Discrimination 0.249, 0.283, and 0.268. Second half: prices 0.185, beliefs 0.191, hybrid 0.181. Calibration 0.019, 0.031, and 0.014. Discrimination 0.334, 0.341, and 0.333.

Of the 535 forecasters who placed at least one order, the top 10 accounted for about 33 percent of orders and the top 50 for 60 percent. By share volume the shares are 44 percent and 70 percent. Table 4’s median hybrid scores, ten iterations, are 0.210, 0.214, 0.219, 0.223, and 0.227 as belief availability falls from 100 percent of dates to none. Beliefs on only the first 30 days scored 0.218. The random-50-percent simulation scored 0.219. The discussion says the comparison used approximately 37,000 forecasts from 535 participants on 113 events.

The article does not name Analysis of Competing Hypotheses, Key Assumptions Check, Devil’s Advocacy, or Red Team Analysis. It cites dialectical bootstrapping as a resemblance of the hybrid, not as the primer’s devil’s advocacy. It does not report a mean Brier score for individual forecasters, and it does not average only the most accurate forecasters and set that average against individuals. The past-accuracy step is a weight from .1 to 1 inside an aggregate, compared with market prices.

The reference list prints Atanasov et al. (2017) as “Distilling the wisdom of crowds with prediction markets and prediction polls?” *Management Science* 63, 691–706, and it does not list Samuel A. Swift. That article was not opened. The same list prints Satopää et al. (2014), *International Journal of Forecasting* 30, 344–356. That article was not opened either. It prints Mellers et al. (2014) at *Psychological Science* 25(5), 1106–1115. The deposit opened as [[mellers-forecasting-tournament-2014]] does not print those issue pages.

## Countercheck

The strongest accuracy claim is the hybrid, 0.210 against prices at 0.227, paired t(112) = 2.92, p = 0.004, better on 85 percent of 113 questions. The full belief aggregate has the same printed mean and is not significant, p = .15. Table 3’s second half reverses the belief comparison: prices 0.185, beliefs 0.191. The 12 percent sentence does not match (0.227 − 0.210) / 0.227, which is 0.075. It does match (0.283 − 0.249) / 0.283, which is 0.120, the recency cut against the unweighted mean. The result is a comparison with market prices on a 0-to-2 scale. It is not the 28 April 2017 sentence on [[iarpa-ace]].

The corrigendum says the original Figure 2 plotted both answer options and was symmetric around 0.50. The corrected figure uses only the first option, and most points lie above the diagonal, which the corrigendum reads as higher prices than the aggregated beliefs. The opened PDF’s caption still points to that corrigendum.

## Claims

- KEEP. The opened file is *Judgment and Decision Making* 14, no. 2 (March 2019): 135–147, licensed CC BY 3.0. Funding is IARPA contract D11PC20061. Locator: journal page 135.
- KEEP. Five hundred thirty-five third-year ACE volunteers were randomly assigned to the market. The questions are 113 binary items, open an average of 102 days. The file has 46,168 orders, and the matched subset is 37,000. Locator: journal page 137.
- KEEP. The printed demographics are U.S. citizens, 80 percent male, average age 43, and 70 percent with postgraduate training. The participation payment is a $250 gift card for at least 25 events, not a payment for accuracy. Locator: journal page 137.
- KEEP. The aggregation keeps the 20 percent most recent reports, weights past accuracy from .1 to 1 at an exponent of 4, and extremizes at a = 2. Locator: journal pages 137–138.
- KEEP. The stepwise means are .283, 0.249, 0.217, and 0.210, against prices at 0.227. The full aggregate’s test is paired t(112) = 1.44, p = .15, d = .14. The printed equivalents are 66.3 percent and 67.6 percent. Locator: journal pages 138–139.
- KEEP. The hybrid also scores 0.210, paired t(112) = 2.92, p = 0.004, d = .27, and it is better on 85 percent of the 113 questions. Footnote 2’s mean-absolute-error tests are t > 4.00, p < .001. Locator: journal page 139.
- KEEP. Order prices and beliefs correlate r = 0.66. Negative implied margins are 16 percent of orders, 13 percent of new positions, and 28 percent of reversals. Accuracy and earnings correlate r = 0.55. Beliefs and prices correlate r = .95. Locator: journal pages 138–139.
- KEEP. Table 3’s first-half Brier scores are 0.271, 0.232, and 0.240. The second-half scores are 0.185, 0.191, and 0.181. Locator: Table 3, journal page 141.
- KEEP. The top 10 of 535 forecasters placed about 33 percent of orders and 44 percent of share volume. The top 50 placed 60 percent and 70 percent. Locator: journal page 141.
- KEEP. Table 4’s median hybrid scores are 0.210, 0.214, 0.219, 0.223, and 0.227. The first-30-days score is 0.218, against 0.219 for the random 50 percent simulation. Locator: Table 4, journal page 143.
- KEEP. The corrigendum of 20 April 2019 says the original Figure 2 was symmetric around 0.50 because it plotted both options, and that the corrected figure uses the first option, with most points above the diagonal. Locator: the corrigendum.
- CONTESTED inside the article. The prose says the full aggregate cut the price score by 12 percent. (0.227 − 0.210) / 0.227 = 0.075. (0.283 − 0.249) / 0.283 = 0.120. Locator: journal pages 138–139.
- CONTESTED inside the article. Table 1 prints t(113) = 1.44 and t(113) = 2.92. The prose prints t(112) for both tests. Locator: journal pages 138–139.
- CONTESTED inside the article. Table 2’s bid-ask row prints 0.197 (0.009) and Wald 5.03. The ratio 0.197 / 0.009 is 21.9. The months row prints 0.014 (0.003) and Wald 16.04. The ratio 0.014 / 0.003, squared, is about 21.8. The intercept’s −0.042 / 0.019, squared, is about 4.89, against Wald 4.73. Locator: Table 2, journal page 140.
- CONTESTED inside the article. Section 2.4’s second feature is past-accuracy weights. Table 1’s note says frequency weights and a discounted function over time. Figure 1’s caption adds update frequency to the weights. The results paragraph does not print an update-frequency step. Locator: journal pages 137–139.
- DROP. Reading the 0.210 or the 0.227 as a 0-to-1 Brier score of the kind in the earlier tournament articles. The worked example on journal page 138 is the two-class score, and a 50 percent forecast scores 0.5.
- DROP. Reading this article as the 28 April 2017 claim that averaging the most historically accurate forecasters outperforms individuals. The kept contrast is an aggregate against market prices. [[iarpa-ace]] still carries the 2017 sentence.
- DROP. Reading the article as a test of the four techniques named in the brief. It does not name them.
- DROP. Treating the reference-list title and author list as the text of the Management Science article. That article stayed closed on 1 December 2026.
