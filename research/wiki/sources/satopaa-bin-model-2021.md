# Bias, Information, Noise: The BIN Model of Forecasting

Status: KEEP for the tournament description, the six 30-day Brier pairs, and the noise result. CONTESTED inside the article on the “roughly 25 percent” split. Not a test of the four primer techniques. Not the 28 April 2017 sentence that averaging the most historically accurate forecasters beat individuals.

Tier: peer-reviewed article. Ville A. Satopää, Marat Salikhov, Philip E. Tetlock, and Barbara Mellers, *Management Science* 67, no. 12 (December 2021): 7599–7618. DOI 10.1287/mnsc.2020.3882. Received 17 November 2019. Revised 6 July 2020 and 20 September 2020. Accepted 5 October 2020. Published online in Articles in Advance 10 February 2021. Opened 6 December 2026 from the Wharton faculty PDF, https://faculty.wharton.upenn.edu/wp-content/uploads/2022/03/mnsc.2020.3882.pdf. That file is the INFORMS download. The publisher landing page was not used as the text.

`raw/` does not hold this file. The gap is flagged. This is not DOI 10.1287/mnsc.2015.2374. On 6 December 2026 OpenAlex still returned `oa_status` closed and `any_repository_has_fulltext` false for that DOI. No full text of Atanasov, Rescober, Stone, Swift, Servan-Schreiber, Tetlock, Ungar, and Mellers, *Management Science* 63, no. 3 (2017): 691–706, was opened. This article cites that paper. Citing it is not opening it. The supplementary material named in the funding note was not opened. The Harvard Dataverse link in endnote 2 was not re-opened.

## Locator

Abstract and the funding note, journal page 7599. Section 4.1, “Data,” and the three treatment bullets, journal page 7606. Section 4.3 and Tables 1–3, journal pages 7607–7609. Section 4.4, journal pages 7609–7610. Section 4.5 and section 5.1, journal pages 7610–7612. Endnotes 2 and 4, journal page 7617. The acknowledgment, journal page 7614.

## What the article says

The abstract says a four-year series of subjective-probability tournaments sponsored by the U.S. intelligence community found replicable drivers of accuracy, including training in probabilistic reasoning, anti-groupthink teaming, and tracking of talent. The BIN model splits accuracy into bias, partial information, and noise. The abstract says noise reduction plays a consistent role across all three. The funding note names Intelligence Advanced Research Projects Activity grant 140D0419C0049 and the INSEAD-Wharton Alliance. The acknowledgment says the views are the authors’, not those of IARPA or the U.S. Government.

Section 4.1 says the data are the geopolitical forecasting tournament sponsored by IARPA in 2011–2015: hundreds of questions and probabilistic predictions by thousands of Good Judgment Project participants. The example is whether Serbia would be granted European Union candidacy by 31 December 2011. Forecasting began 1 September 2011. The question resolved “no” and was open for four months. A question entered the analysis only if the outcome was binary and the question was open no more than 180 days. Outcomes were rescored so that “yes” means change from the status quo. Forecasts of exactly 0 or 1 were transformed to 0.0001 and 0.9999. The detailed results are predictions made 30 days before resolution. The same analysis was repeated for each of the 60 days before resolution and is summarized, not tabled, in the article. Endnote 2 says the data can be downloaded at https://dataverse.harvard.edu/dataverse/gjp.

The three interventions on journal page 7606:

- Probability training was a tutorial on reference classes, averaging predictions from different sources, and avoiding overconfidence, confirmation bias, and base-rate neglect. The control group had no training.
- Teaming put forecasters in asynchronous teams that could debate one another’s predictions. The control group worked independently.
- Tracking followed performance over time. At the end of each tournament year, the top 2 percent of forecasters were designated “superforecasters” and given an opportunity to work together the next year. The citation is Mellers et al. 2015. The article says these forecasters were not randomly selected. It says there is no control group, and it uses comparison groups such as regular teams with training.

The article says both groups in a comparison forecast the same questions. Question counts differ because some conditions ran in all four years and others in one or two, and not every forecaster answered every question. Forecasters in the treatment and control groups answered between 87 and 191 questions.

A correlation check excluded event pairs with fewer than 50 forecasters and left more than 1,200 pairs per condition. Across conditions the average correlation was 0.12 and the median was 0.13. The interquartile range was [0.0, 0.25]. The article says 97 percent of the correlations were inside the range of its sensitivity analysis.

Table 3, journal page 7609, prints the question counts and the median number of predictions per question:

| Comparison | Questions | Median control | Median treatment |
| --- | --- | --- | --- |
| Individuals, untrained vs. trained | 191 | 75 | 54 |
| Teams, untrained vs. trained | 87 | 68 | 77 |
| Untrained, individuals vs. teams | 87 | 116 | 68 |
| Trained, individuals vs. teams | 191 | 54 | 68 |
| Trained teams vs. supers | 140 | 70 | 52 |
| Untrained individuals vs. supers | 140 | 67 | 52 |

Table 2, same page, prints the actual Brier scores at 30 days:

| Comparison | Control | Treatment |
| --- | --- | --- |
| Individuals, untrained vs. trained | 0.21 | 0.19 |
| Teams, untrained vs. trained | 0.18 | 0.16 |
| Untrained, individuals vs. teams | 0.22 | 0.18 |
| Trained, individuals vs. teams | 0.19 | 0.14 |
| Trained teams vs. supers | 0.14 | 0.08 |
| Untrained individuals vs. supers | 0.19 | 0.08 |

The same table’s “percentage of control group Brier score” row for reduction in noise is 6.2, 10.0, 8.3, 8.1, 16.9, and 23.5 percent, in that column order. The maximum-achievable row is, for noise, 50.3, 49.8, 49.6, 48.7, 55.9, and 54.7 percent; for bias, 33.0, 30.4, 34.5, 31.0, 16.5, and 24.5 percent; for information, 16.0, 19.2, 15.3, 19.6, 26.7, and 20.2 percent.

Table 1, journal page 7608, prints posterior probabilities. Less noise in the treatment group is 1.00 in all six columns. More information is 0.52 for training of individuals and 0.97, 1.00, 1.00, 1.00, and 1.00 in the other five. Less bias is 0.86 and 0.77 for the two training columns, 0.99 and 1.00 for the two teaming columns, and 0.73 and 0.90 for the two tracking columns. Endnote 4 says a printed 0.0 or 1.0 is the proportion of the last 2,000 draws in a posterior sample of 4,000, after a burn-in of 2,000.

Section 4.4 says the base rate of change is Φ(μ*) ≈ Φ(−0.88) = 0.189. The six outcome-mean cells in Table 1 are −0.89, −0.92, −0.94, −0.88, −0.84, and −0.84. The section says every group except the trained and superteam conditions had an upward bias. Super teams were the most informed, least noisy, and least biased. Information in Table 1 runs from 0.21 to 0.60. The two super columns print information 0.60, noise 0.28, and bias −0.09. All treatments reduced noise. All treatments except probability training of individuals increased information. Only teaming reduced bias, with posterior probabilities from 0.99 to 1.00. The same section says eliminating noise would reduce the control group’s Brier score by roughly 50 percent, eliminating bias by roughly 25 percent, and increasing information would deliver the remaining 25 percent.

Section 5.1 says the original rationale for tracking was to assemble the most insightful signal detectors into teams and see whether those elite teams would be more accurate than regular teams. It says the results place qualifications on earlier portrayals of superforecasters: the data suggest they owe their success more to tamping down measurement error than to unusually incisive readings of the news. It also says that 99 percent of the events for which the supers’ average forecast five days before resolution was less than 0.05 did not occur, and that none of the events for which the trained teams’ average probability forecast five days before resolution was less than 0.05 occurred.

Section 5.3 names aggregation, including prediction markets, as a separate line of work and cites Atanasov et al. 2017. It says one ongoing project analyzes forecast aggregators, and that one top-performing aggregator is based on the BIN model. That project was not opened. Superseded later the same day: [[satopaa-crowd-aggregators-2021]] is the 2 November 2021 preprint by the same four authors that applies the BIN model to aggregators. The 2021 article does not name that preprint. The article does not name Analysis of Competing Hypotheses, the key assumptions check, devil’s advocacy, or red team analysis.

## Claims

- KEEP. The Good Judgment Project data in this article are the IARPA geopolitical tournament of 2011–2015. Questions in the analysis were binary and open no more than 180 days. The scored horizon in Tables 1–3 is 30 days before resolution. Locator: section 4.1, journal page 7606, and section 4.3.
- KEEP. At the end of each tournament year the top 2 percent were designated superforecasters and could work together the next year. They were not randomly selected. Locator: section 4.1, journal page 7606.
- KEEP. At 30 days, actual Brier scores were 0.21 against 0.19 for training of individuals (191 questions), 0.18 against 0.16 for training of teams (87), 0.22 against 0.18 for teaming of untrained forecasters (87), 0.19 against 0.14 for teaming of trained forecasters (191), 0.14 against 0.08 for trained teams against supers (140), and 0.19 against 0.08 for untrained individuals against supers (140). The median super group is 52 predictions per question. Locator: Tables 2 and 3, journal page 7609.
- KEEP. The posterior probability of less noise in the treatment group is 1.00 in all six columns. Probability training of individuals did not increase information (0.52). Only the teaming columns put the probability of less bias at 0.99 and 1.00. Locator: Table 1, journal page 7608, and section 4.4.
- KEEP. The work reported here was supported by IARPA grant 140D0419C0049 and the INSEAD-Wharton Alliance. Locator: journal page 7599.
- CONTESTED. Section 4.4 says eliminating noise, bias, and lack of information would cut the control Brier score by roughly 50 percent, roughly 25 percent, and the remaining 25 percent. Table 2’s maximum-achievable cells are about 50 percent for noise, and they are 16.5 to 34.5 percent for bias and 15.3 to 26.7 percent for information. Both the sentence and the table stay.
- DROP. Reading 0.08 against 0.19 as the 28 April 2017 sentence that averaging the most historically accurate forecasters beat individuals. The article was accepted on 5 October 2020. The 0.08 is the super condition’s Brier score, and the superforecasters had been placed in teams. The article points aggregation, including the comparison with prediction markets, to Atanasov et al. 2017 and to an ongoing project. The 2017 article stayed closed. The aggregator preprint was opened later on 6 December 2026 as [[satopaa-crowd-aggregators-2021]]. Its net of about 0.05 is a different comparison. The 2017 sentence stays on [[iarpa-ace]].
- DROP. Reading the article as a test of Analysis of Competing Hypotheses, the key assumptions check, devil’s advocacy, or red team analysis. It does not name them.
- DROP. Reading the printed posterior of 1.00 as a probability that could not be smaller. Endnote 4 says it is the share of 2,000 retained draws.

## Countercheck

The strongest new pair is 0.19 against 0.08, untrained individuals against supers, 140 questions, 30 days out. The article itself says the supers were not randomly selected. The same table’s tracking contrast that holds training and teaming on both sides is trained teams at 0.14 against supers at 0.08. The median treatment size in both tracking columns is 52, which is a count of predictions per question, not a statistical aggregate of the historically best forecasters set against each individual. The six comparisons do not share one question set: training uses 191 questions, teaming uses 87, and tracking uses 140. The value-of-contribution cells are Shapley shares of an expected score. In the last column they add to 0.12, and the actual scores differ by 0.11. That is the table’s actual-versus-contribution gap, not a second Brier result. [[mellers-superforecasters-2015]] scores a different standardized contrast, −0.34 against −0.14 and 0.04. This article does not print those figures. DOI 10.1287/mnsc.2015.2374 stayed closed.
