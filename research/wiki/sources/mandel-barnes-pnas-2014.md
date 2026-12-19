# Accuracy of forecasts in strategic intelligence

Status: KEEP for what this article says about one Canadian division’s forecasts. Not a test of Analysis of Competing Hypotheses, Key Assumptions Check, Devil’s Advocacy, or Red Team Analysis. The 76 percent figure is outcome variance, not a hit rate. Equation [8] and the sentence that introduces it do not print the same operation. Not [[mandel-barnes-richards-2014]].

`raw/` holds no deposited source. Opened 26 November 2026 as the PMC full text, https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4121776/, DOI 10.1073/pnas.1406138111. The PMC PDF URL returned a file of 1,817 bytes that was not a PDF. Locators below are the article’s sections. The file prints an early date of 14 July 2014 and an issue date of 29 July 2014, volume 111, number 30, pages 10984–10989. Approved 23 June 2014. Received 2 April 2014.

David R. Mandel, Socio-Cognitive Systems Section, Defence Research and Development Canada, and Alan Barnes, formerly of the Intelligence Assessment Secretariat, Privy Council Office. Footnote 2 says Barnes is retired. Karen Richards is thanked in the acknowledgments. She is not an author of this article.

## What the article measures

Materials and Methods. The forecasts come from internal versions of reports by the 15 analysts of the Middle East and Africa Division of the Intelligence Assessment Secretariat, March 2005 to December 2011. Numeric probabilities on unconditional forecasts took the values 0, 1, 2.5, 4, 5, 6, 7.5, 9, or 10 out of 10, and those numbers were not included in finished reports.

From 3,881 judgments, 59.7 percent (2,315) were unconditional forecasts, 15.0 percent were conditional forecasts, and 25.3 percent were explanatory judgments. Of the unconditional forecasts, 83.8 percent (1,943) had numeric probabilities. Two coders, each with a distinct set and a shared set of 50, agreed on 90 percent of that overlap. Unambiguous outcomes were 80.4 percent (1,562/1,943). The primary set then drops 30 forecasts made by teams and 18 cases missing a moderator code. The final set is 1,514 forecasts.

Seven of the 15 analysts were coded senior. Two of those seven became senior during the study and contributed forecasts to both the junior and the senior groupings. The senior code accounts for 1,027 forecasts, which the discussion calls roughly 68 percent, “despite constituting less than half of the analyst sample.”

## Results

Results, Discrimination. With probabilities of 0.5 or below scored as nonoccurrence and probabilities above 0.5 scored as occurrence, “most forecasts (94%) were correctly classified” as true positives or true negatives. Area under the ROC curve, *A*, was 0.940 (SE = 0.007). Senior analysts, *A*₁ = 0.951 (SE = 0.008), exceeded junior analysts, *A*₂ = 0.909 (SE = 0.017), *Z* = 2.24, *P* = 0.025. Easier forecasts, *A*₁ = 0.966 (SE = 0.010), exceeded harder forecasts, *A*₂ = 0.913 (SE = 0.011), *Z* = 3.57, *P* < 0.001. Importance and resolution time frame did not differ (*P* > 0.25).

The mean Brier score is 0.074. Variance index VI = 0.240. Discrimination index DI = 0.182. Equation [3] is mean Brier = VI − DI + CI. With the printed calibration index of 0.016, that sum is 0.074. Normalized discrimination is η² = DI/VI = 0.758. The same paragraph says the forecasts explained 76 percent of outcome variance. The discussion repeats “76% of the variance in geopolitical outcomes.”

Results, Calibration. CI = 0.016. The prose calls calibration-in-the-large “the squared deviation between the mean forecast and the base rate.” Equation [8] prints CI_L as the mean forecast minus the base rate, with no square. The printed value is CI_L = 3.60e−5. Both stay.

Signed calibration of confidence, CCI = −0.076 (*s* = 0.096). The 99 percent interval is −0.082 to −0.070. Underconfidence was greater for harder forecasts (median −0.106) than for easier forecasts (median −0.044), *Z* = −13.39, *P* < 0.001, and greater for more important forecasts (median −0.071) than for less important ones (median −0.044), *Z* = −4.49, *P* < 0.001. Experience and resolution time frame did not differ (*P* > 0.15).

Results, Sensitivity. Coding partial outcomes as 0.25, 0.50, and 0.75 raised the mean Brier score to 0.090. Assigning 0.50 to the non-numeric forecasts raised it to 0.097.

Results, Recalibration. The Karmarkar tuning parameter that minimized CI was *a* = 2.2, and CI fell to 0.0018. The square root of CI, as a percent, moved from 12.7 percent to 4.2 percent, a 66.9 percent decrease. Remapping onto the unit’s own scale points left CI = 0.0021 and a mean absolute deviation of 4.6 percent. The discussion’s 63.8 percent decrease is that remapping, 12.7 percent to 4.6 percent, not the 66.9 percent figure.

The article does not name Key Assumptions Check, Devil’s Advocacy, or Red Team Analysis. It does not assign Analysis of Competing Hypotheses as a treatment. Reference 3 prints Kent’s essay as 1964. That line is this reference list’s date. It is not a line in the essay.

## Claims

- KEEP. The primary set is 1,514 unambiguous numeric forecasts from the Middle East and Africa Division, March 2005 to December 2011. Locator: Materials and Methods.
- KEEP. At a cut of 0.5, 94 percent were true positives or true negatives. *A* = 0.940 (SE = 0.007). Mean Brier score 0.074. CI = 0.016. η² = 0.758, which the same paragraph calls 76 percent of outcome variance. Locator: Results, Discrimination, and Results, Calibration.
- KEEP. Senior discrimination exceeded junior discrimination, *A* 0.951 versus 0.909, *Z* = 2.24, *P* = 0.025. The senior code covers 1,027 forecasts. Locator: Results, Discrimination, and Materials and Methods.
- KEEP. Restoring excluded cases moves the mean Brier score to 0.090 or 0.097. Locator: Results, Sensitivity.
- CONTESTED inside the article. The calibration section says CI_L is a squared deviation. Equation [8] prints an unsquared difference. The value printed beside that equation is 3.60e−5. Locator: Results, Calibration, equation [8].
- DROP. Reading 76 percent as a hit rate. The 76 percent sentence is η² = 0.758. The directional classification rate in this article is 94 percent, and the mean Brier score is 0.074.
- DROP. Reading 1,514, 94 percent, or η² = 0.758 as the figures in [[mandel-barnes-richards-2014]]. That report’s scorable set is 1,422, its Middle East and Africa numeric sample is 1,073, and its conservative percent correct on the combined set is 90.5. Richards is a coauthor there and an assistant here.
- DROP. Reading any of those accuracy figures as an effect of the four techniques named in the brief. This article does not assign them.

## Countercheck

The strongest new sentence is the 94 percent classification. It scores every forecast at or below 0.5 as a prediction of nonoccurrence, including a forecast of exactly 0.5. It is not the Brier score. The primary set already excludes ambiguous outcomes, about 20 percent of the numeric forecasts, and the non-numeric forecasts, about 16 percent of the unconditional set. Putting those cases back raises the mean Brier score from 0.074 to 0.090 and 0.097. The article still calls those recomputed scores very good. It does not print them as 94 percent.

The same 94 percent is not the technical report’s conservative percent correct. [[mandel-barnes-richards-2014]], Table 5, prints 89.0 percent correct for 1,073 Middle East and Africa numeric forecasts. The two texts do not print the same sample. Seven senior analysts are less than half of 15, and the paper’s 1,027 is 68 percent of 1,514 only as a senior-code count. Two of those seven also contributed junior forecasts, so 1,514 minus 1,027 is not a printed junior sample. The article is one Canadian division. It is not a CIA result, and it is not a test of the four techniques.
