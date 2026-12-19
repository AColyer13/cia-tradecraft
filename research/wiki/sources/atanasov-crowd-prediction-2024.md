# Crowd Prediction Systems: Markets, Polls, and Elite Forecasters

Status: KEEP for the Season 4 aggregate comparison and the Season 3 market comparison. CONTESTED inside the file on the sub-elite headcounts, the Independent Polls total, the 15 percent sentence, the printed t, and the Season 3 elite headcount. Not a test of Analysis of Competing Hypotheses, Key Assumptions Check, Devil’s Advocacy, or Red Team Analysis. Not the 28 April 2017 sentence that averaging the most historically accurate forecasters beat individuals. Not the 2017 *Management Science* article.

Tier: author preprint of a later peer-reviewed article. Pavel Atanasov, Jens Witkowski, Barbara Mellers, and Philip Tetlock. The opened file’s title page says “Preprint submitted to International Journal of Forecasting April 10, 2024” and “Electronic copy available at: https://ssrn.com/abstract=4691513.” Opened 2 December 2026 from the Wharton faculty posting https://faculty.wharton.upenn.edu/wp-content/uploads/2016/11/Crowd-Prediction-Systems.pdf. The file has 51 pages. Those page numbers are the locators below.

The journal version is *International Journal of Forecasting* 41, no. 2 (April–June 2025): 580–595, DOI 10.1016/j.ijforecast.2023.12.009. OpenAlex marked an accepted-manuscript URL, https://www.sciencedirect.com/science/article/am/pii/S0169207023001413. That URL returned 403 the same day. The journal PDF was not opened. Nothing below is a journal-page citation.

`raw/` does not hold this file. The gap is flagged.

OpenAlex, checked the same day, still marked DOI 10.1287/mnsc.2015.2374 closed. The INFORMS PDF returned 403. The SSRN abstract page returned a challenge. No full text of Atanasov, Rescober, Stone, Swift, Servan-Schreiber, Tetlock, Ungar, and Mellers, *Management Science* 63 (2017): 691–706, was opened. This preprint’s discussion is not a substitute for that article. DOI 10.1016/j.ijforecast.2013.09.009 was not rechecked this cycle.

The corresponding-author line names Pavel Atanasov at Pytho LLC. Witkowski is at the Frankfurt School of Finance & Management. Mellers and Tetlock are at the University of Pennsylvania. The acknowledgement says the work was supported by the Open Philanthropy Foundation and by IARPA contract 140D0419C0049 through the Department of Interior National Business Center. It says the views are the authors’ and should not be read as official policies of IARPA, the Department of the Interior, or the U.S. government.

## Locator

Abstract and the preprint date, page 1. The top-2-percent selection and the claim that published elite results had been individual, pages 7–8. Brier scale, payments, and aggregation, pages 15–18. Tables 1 and 2, page 19. Table 3 and the sub-elite assignment sentence, page 20. Table 4, page 21. Resolved-question counts, page 23. Table 5 and Figure 1, page 25. Table 7, page 26. The 21 percent sentence, the system test, and the 15 percent sentence, page 27. Table 8, page 28. The ULinOP subsample, page 29. Table 9, page 32. The CDA comparison, pages 32–34. Tables 11 and 12, pages 38–39. The non-random elite assignment, page 45. Funding, page 46.

## What the preprint reports

The Good Judgment Project selected the top 2 percent of each condition’s leaderboard at season’s end and called them superforecasters, here “elite forecasters.” Poll ranks used Brier scores. Market ranks used end-of-season earnings. Elite status continued unless the person dropped out or asked to rejoin the sub-elite crowd. The file says earlier published results on these forecasters covered individual performance in team polls. This comparison is of aggregates.

Brier scores in this file run from 0, best, to 2, worst. Ordered scores are used for the main tables. Table 8’s “simple” scores ignore order and are higher. Forecasters needed a bachelor’s degree. The file says they were mostly male (80 percent or more) and that the mean age was 36. A forecaster who made at least 25 forecasts received a $150 gift certificate in Season 1 and a $250 certificate in Seasons 2, 3, and 4. Each returnee in Seasons 2, 3, and 4 received another $100. Payment is described as a participation rule. It is not described as a prize for accuracy.

Seasons 1, 2, 3, and 4 had 85, 114, 147, and 136 resolved questions. The median question lasted 82 days, interquartile range 40 to 153. The 85 and 114 match the scored counts in [[mellers-forecasting-tournament-2014]].

Season 4 is the only season with elite forecasters in both a team poll and an LMSR market. Table 2, all Season 4: Supermarkets n = 122, sub-elite LMSR markets n = 404, Superpolls n = 139, sub-elite team polls n = 430. Superpolls were 10 teams of 12 to 16. Page 20 says the same 404 and 430, markets then polls, and says both sub-elite crowds were more than three times the elite crowds. 404 / 122 = 3.31. 430 / 139 = 3.09. Elite assignment was not random. Of 107 people who were already elite in Season 3, 85 selected Superpolls and 22 selected Supermarkets.

Table 5, aggregate Brier scores on the 136 Season 4 questions. Sub-elite markets 0.215 (SD 0.280), elite markets 0.173 (0.242), a 20 percent elite advantage, Cohen’s d = 0.16. Sub-elite polls 0.203 (0.330), elite polls 0.156 (0.305), a 23 percent elite advantage, d = 0.15. The poll advantage over markets is 6 percent among sub-elite crowds and 10 percent among elite crowds, d = 0.04 and 0.06. (0.215 − 0.173) / 0.215 = 0.195. (0.203 − 0.156) / 0.203 = 0.232.

Table 7’s main-effects model, random intercepts for questions: intercept 0.217 (0.025), elite −0.045 (0.010), polls −0.015 (0.010). The prose prints t = −4.62, p < .001, for the elite term and calls the shift an accuracy improvement of about 0.05 and of 21 percent. 0.045 / 0.217 = 0.207. The system term is t = 1.51, p = .13. The interaction in column B is −0.005 (0.019) and is not marked significant. Footnote 2 says neither the Superpoll mean, 0.156, nor the Superpoll logit, 0.157, beat Supermarkets at α = 0.05.

The unweighted mean of all Superpoll teams scored 0.166. Dropping teams raised that mean to at most 0.176, which the file calls a 6 percent loss. (0.176 − 0.166) / 0.166 = 0.060. The file says every two-team subset, 24 to 28 elite forecasters, still beat the full-sample sub-elite ULinOP, dashed line 0.228, and still beat the full-sample optimized sub-elite poll aggregate. Table 9 extremizes Supermarket prices: 0.173 at a = 1.00, 0.161 at a = 1.32, and 0.158 at the Season 4 hindsight value a = 1.75. The last of those is set beside the Superpoll full-algorithm mean of 0.156.

Table 8’s decomposition, same 136 questions. Calibration, discrimination, uncertainty, and simple Brier score: Superpolls 0.009, 0.44, 0.61, 0.18; sub-elite polls 0.008, 0.37, 0.61, 0.25; Supermarkets 0.021, 0.43, 0.61, 0.20; sub-elite markets 0.011, 0.38, 0.61, 0.24. The file says the accuracy gap is discrimination, not calibration.

Season 3 compared CDA and LMSR markets on 147 resolved questions. Forecasters were randomly assigned, 664 to CDA and 679 to LMSR, and the file says the totals were later brought to 750 per market. LMSR mean Brier score 0.211 (SD 0.280) against CDA 0.245 (0.327), paired t(146) = 2.28, p = 0.024, Cohen’s d = 0.12. (0.245 − 0.211) / 0.245 = 0.139, which the file rounds to 14 percent. Median traders per question were 80 on CDA (mean 87.7) and 74 on LMSR (mean 84.9). Mean orders were 315.3 and 298.8. The Brier gap correlated with the number of CDA traders at r = 0.15, p = .062, and with the mean trader count at r = 0.17, p = .035.

Table 11, sub-elite rank correlations across seasons. Markets and polls: Seasons 2–3, r = 0.25 (n = 237) and r = 0.37 (n = 412), difference p = .101. Seasons 3–4, r = 0.18 (n = 508) and r = 0.44 (n = 244), difference p < .001. Pooled, r = 0.20 (n = 591) and r = 0.38 (n = 549), difference p < .001. Table 12’s header says Season 3 performance among N = 122 elite forecasters. The only marked coefficient is returning Superpoll members, raw Brier score −0.025 (0.008). The intercept for the independent-poll reference is 0.196 (0.006).

The file does not name Analysis of Competing Hypotheses, Key Assumptions Check, Devil’s Advocacy, or Red Team Analysis. It does not report a mean Brier score for individual forecasters set beside an average taken only from the historically accurate ones. Figure 1’s legend title is “Individuals.” Its vertical axis is “Mean Aggregate Brier Score,” and the two series are sub-elite and elite crowds. The discussion says the 2017 article found that team polls beat CDA markets, and it offers the LMSR result as the reason the present system comparison is a tie. That sentence stays a citation. The 2017 article was not opened.

## Countercheck

The strongest accuracy claim is the elite aggregate against the larger sub-elite aggregate: poll means 0.156 against 0.203, and the mixed model b = −0.045, t = −4.62, p < .001, on 136 questions. The contrast is one crowd aggregate against another. It is not an average of the historically accurate forecasters set against individual forecasters, which is the sentence on [[iarpa-ace]]. Elite forecasters were chosen on past performance and then placed in separate conditions. Returning elites were not randomly assigned: 85 of 107 chose Superpolls. The file itself says a 25 percent swing in relative Brier scores would have been needed for Supermarkets to beat Superpolls, and that the self-selection may have favored Superpolls. Two Superpoll teams still beat the sub-elite ULinOP mean of 0.228. That check is still an aggregate of 24 to 28 people against an aggregate of a larger crowd.

## Claims

- KEEP. The opened file is the 10 April 2024 preprint, SSRN abstract 4691513, from the Wharton faculty PDF. Funding is Open Philanthropy and IARPA contract 140D0419C0049. Locator: pages 1 and 46.
- KEEP. Elite status is the top 2 percent of a condition, by Brier score in polls and by earnings in markets. Locator: pages 7–8 and 20.
- KEEP. Brier scores in this file run from 0 to 2. The participation payments are $150 in Season 1 and $250 in Seasons 2, 3, and 4, plus $100 for returnees. The printed demographics are 80 percent or more male and a mean age of 36. Locator: pages 15–18.
- KEEP. Resolved questions number 85, 114, 147, and 136. The median duration is 82 days, interquartile range 40 to 153. Locator: page 23.
- KEEP. Table 2’s Season 4 counts are 122, 404, 139, and 430. Superpolls are 10 teams of 12 to 16. Of 107 already-elite forecasters, 85 chose Superpolls. Locator: Tables 2 and 3, pages 19–20.
- KEEP. Table 5’s means are 0.215 and 0.173 for markets, and 0.203 and 0.156 for polls, with elite advantages of 20 percent and 23 percent. Locator: Table 5, page 25.
- KEEP. The elite coefficient is −0.045 (0.010). The poll coefficient is −0.015 (0.010), t = 1.51, p = .13. The prose calls the elite shift 21 percent. Locator: Table 7, page 26, and page 27.
- KEEP. The all-team Superpoll ULinOP scores 0.166. The worst printed subsample mean is 0.176. The sub-elite ULinOP dashed line is 0.228. Table 9’s extremized Supermarket means are 0.173, 0.161, and 0.158. Locator: pages 29 and 32.
- KEEP. Table 8’s simple Brier scores are 0.18, 0.25, 0.20, and 0.24. Discrimination is 0.44, 0.37, 0.43, and 0.38. Locator: Table 8, page 28.
- KEEP. On 147 Season 3 questions, LMSR scored 0.211 against CDA 0.245, t(146) = 2.28, p = 0.024. The file rounds the gap to 14 percent. Locator: page 32.
- KEEP. Table 11’s pooled rank correlations are 0.20 in markets and 0.38 in polls. Table 12’s returning-Superpoll coefficient is −0.025 (0.008). Locator: Tables 11 and 12, pages 38–39.
- CONTESTED inside the file. Table 4’s column totals are 404 under Team Polls and 430 under LMSR Markets. Table 2 and the page 20 sentence assign 404 to the sub-elite market and 430 to the sub-elite poll. Locator: Tables 2 and 4, pages 19–21.
- CONTESTED inside the file. Table 4’s Independent Polls row prints 0, 28, and a total of 82. The cells add to 28. The column totals and the grand total of 834 add as if that total were 28. Locator: Table 4, page 21.
- CONTESTED inside the file. Page 27 says the elite ULinOP beat the sub-elite full aggregate by 15 percent. The printed elite ULinOP is 0.166 and the printed sub-elite poll full mean is 0.203. (0.203 − 0.166) / 0.203 = 0.182. Locator: pages 25, 27, and 29.
- CONTESTED inside the file. The elite term prints −0.045 (0.010) and t = −4.62. −0.045 / 0.010 = −4.50. Locator: Table 7, page 26, and page 27.
- CONTESTED inside the file. Table 12’s header says N = 122. Page 22 says the Season 3 Superpoll analysis uses n = 126, and the prior-condition counts on that page are 49, 26, 25, 21, and 5, which add to 126. Locator: page 22 and Table 12, page 39.
- DROP. Reading 0.156 or 0.173 as a 0-to-1 Brier score. Page 15 sets the scale from 0 to 2.
- DROP. Reading Figure 1 or Table 5 as the 28 April 2017 claim that an average of the most historically accurate forecasters beat individual forecasters. The kept contrast is an elite crowd’s aggregate against a larger sub-elite crowd’s aggregate. [[iarpa-ace]] still carries the 2017 sentence.
- DROP. Reading the preprint as a test of the four techniques named in the brief. It does not name them.
- DROP. Treating the discussion’s sentence about team polls and CDA markets as the text of the 2017 *Management Science* article. That article stayed closed on 2 December 2026.
- DROP. Reading these page numbers as *International Journal of Forecasting* pages 580–595. The accepted-manuscript URL returned 403 and was not opened.
