# Coherence of probability judgments from uncertain evidence: Does ACH help?

Status: KEEP for what this experiment prints. CONTESTED with [[wilcox-mandel-ach-review]], Table 3, on whether the study reports a mean-absolute-error result, and inside this paper on the F3 probability. Not a forecast-accuracy test. Not one of the nine Devil’s Advocacy studies in [[coulthart-dissertation-2015]], section 5.2.5. Not a test of Key Assumptions Check, Devil’s Advocacy, or Red Team Analysis.

Tier: peer-reviewed article. Christopher W. Karvetski, KaDSci LLC, and David R. Mandel, Defence Research and Development Canada. *Judgment and Decision Making*, Vol. 15, No. 6, November 2020, pp. 939–958. DOI https://doi.org/10.1017/S1930297500008159. Opened 25 November 2026 from the Cambridge University Press PDF, https://www.cambridge.org/core/services/aop-cambridge-core/content/view/9ED40E4658EE77914D2C7A265154B59A/S1930297500008159a.pdf/div-class-title-coherence-of-probability-judgments-from-uncertain-evidence-does-ach-help-div.pdf. Printed page numbers below are the journal page numbers.

`raw/` does not hold this file. The gap is flagged.

The funding note names Canadian Safety and Security Program projects CSSP-2016-TI-2224 and CSSP-2018-TI-2394. The paper says a transcript, the data, and the R code are at https://osf.io/prvkm/. That OSF deposit was not opened.

On 25 November 2026 OpenAlex still marked these closed, and none was opened: Schweiger, Sandberg, and Ragan, DOI 10.2307/255859; Schwenk, *Decision Sciences*, October 1984, DOI 10.1111/j.1540-5915.1984.tb01235.x; Schwenk, *Strategic Management Journal* 10 (1989): 303–306, DOI 10.1002/smj.4250100309; Murrell, Stewart, and Engel (1993), DOI 10.1177/002194369303000402.

## Locator

Abstract, printed page 939. The sentence that accuracy was not scored, printed page 941. Participants, printed page 942. Table 2, printed page 947. Table 5, printed page 951. Choice consistency, printed page 951. Tables 7 and 8, printed page 952. Tables 9 and 10, printed page 953. The consistency regression, printed page 954.

## What the paper prints

Printed page 942: 227 participants from Qualtrics Panels. Each was at least 18, fluent in English, a Canadian citizen, and held a bachelor’s degree or higher. Mean age 40.7 years (SD = 11.9). 26.4 percent were male. The paper does not call them intelligence analysts, and it does not print how many were assigned to each arm. The task was six graffiti cases. Each case asked for the probability that the suspect was a gang member and the probability that the suspect was a street artist, then a binary classification. The ACH arm used a matrix modeled on the PARC tool. The control arm was not told to use a structured technique. Printed page 941 says the design gave up a direct accuracy score. Coherence is the outcome.

Table 5, printed page 951, prints the mean probability equivalents, with 95 percent intervals: highly likely .77 [.75, .79], likely .68 [.65, .70], A1 .83 [.81, .86], C3 .59 [.57, .62], F3 .44 [.41, .47]. Equation (2), printed page 947, writes the F3 term as approximately 0.5. The Table 5 interval does not include 0.5. The rank order of the five means matches the inequality in that equation.

Printed page 951: consistency between the probability judgment and the binary choice did not differ by method, t(218) = 1.14, p = .25, d = 0.15, and Fisher’s exact test p = .79. The match rate across participants was .74 [.70, .77]. The degrees of freedom are 218, not 225, so that test is not the full sample of 227. The paper does not say who was left out.

Table 7, printed page 952: reliability, scored as mean absolute deviation across isomorphic cases. The method row is F = 3.86, p = .05. The prose on the same page says the effect approached significance at p = .051. ACH MAD = .22 [.19, .24]. Control MAD = .18 [.16, .20]. Cohen’s d = 0.20. Unreliability was higher in the ACH arm. Total evidential support was not significant (F = 0.42, p = .66).

Table 8: bias from complementarity. The intercept is F = 65.97, p < .001, which the prose reads as subadditivity in all cases. Method was not significant (F = 1.52, p = .22). The interaction was F = 1.99, p = .10. Collapsed across method, the means are .13 [.10, .17] for the low-support pairs, .18 [.14, .22] for the medium pairs, and .21 [.18, .25] for the high pairs. Medium versus high is p = .06. The correlation of that bias with total evidential support is r(225) = .29.

Table 9, printed page 953: agreement with the participant’s own Bayesian posterior on which hypothesis was more likely, φ = .65 [.62, .67], t = 0.46, p = .65, d = 0.06. Mean absolute deviation from those posteriors, raw elicited probabilities, .31 [.30, .32], t = 1.01, p = .31, d = 0.13. The same deviation after normalizing the elicited probabilities, .33 [.31, .34], t = 0.86, p = .39, d = 0.11. None of the three method tests is significant. Conservatism, collapsed across method: the Bayesian probabilities sat farther from .50 (MAD = .33 [.31, .35]) than the normalized elicited probabilities (MAD = .13 [.11, .14]), t(226) = 23.20, p < .001, d = 1.54. That test is not an ACH-versus-control result.

Printed page 954, ACH arm only: a linear mixed regression of the differential consistency score on scaled probability equivalents. Intercept B = 0.233, SE = 0.074, Wald = 9.92, p = .002. Slope B = 0.502, SE = 0.082, Wald = 37.48, p < .001. R² = .055. The paper says evidence tied to a non-diagnostic rating had a positive mean impact, about 32 percent of the impact of a perfectly diagnostic rating. A second coding that gave consistent ratings positive scores instead of zero still had a positive intercept, B = 0.522, SE = 0.152, Wald = 11.34, p = .001, slope B = 1.20, SE = 0.165, Wald = 52.89, p < .001, R² = 0.072, which the paper calls about 30 percent.

Table 2, printed page 947, is the scoring grid. A high-reliability, high-relevance item scored very inconsistent is −4. Consistent and very-consistent cells are 0 in every row. The caption calls the last column “very inconsistent (CC).” The method text and Figure 3 use CC for very consistent, with a score of 0. The caption’s label is not the column the table uses.

## The review’s cell

[[wilcox-mandel-ach-review]], Table 3, study key, names this paper as study 5. The accurate-probabilities row, mean absolute error, places study 5 in the non-difference column with studies 2 and 4. The same manuscript’s Table 2 summary of study 5 does not mention mean absolute error. It says ACH participants were marginally less reliable, that the arms did not differ on coherence, consistency, or conservatism, and that the ACH arm showed pseudo-diagnosticity. Those three sentences match this paper. The mean-absolute-error cell does not. Printed page 941 says the experiment did not score accuracy.

## Countercheck

The strongest ACH-versus-control contrast is reliability: MAD .22 against .18, d = 0.20. Table 7 prints p = .05 and the prose prints p = .051. The paper prints no arm sizes, and the choice test’s degrees of freedom are 218. The conservatism gap, d = 1.54, is not a method effect. Equation (2) writes the F3 equivalent as about 0.5. Table 5’s interval is [.41, .47]. The review’s mean-absolute-error mark for study 5 is not a result this paper prints.

## Claims

- KEEP. Two hundred twenty-seven Canadian participants, mean age 40.7 (SD = 11.9), 26.4 percent male, judged six cases. The paper does not print the arm sizes and does not call the sample analysts. Locator: printed page 942.
- KEEP. The paper says it did not score correspondence, which it calls accuracy. Locator: printed page 941.
- KEEP. Judgment-choice match did not differ by method, t(218) = 1.14, p = .25, d = 0.15. The overall match rate was .74 [.70, .77]. Locator: printed page 951.
- KEEP. Reliability mean absolute deviation was .22 [.19, .24] in the ACH arm and .18 [.16, .20] in the control, d = 0.20. Table 7 prints p = .05 for method. The prose prints p = .051. Locator: Table 7 and the paragraph under it, printed page 952.
- KEEP. Complementarity bias did not differ by method (F = 1.52, p = .22). The intercept is subadditivity (F = 65.97, p < .001). Low, medium, and high support means are .13, .18, and .21. r(225) = .29. Locator: Table 8 and the following paragraph, printed page 952.
- KEEP. Agreement with the participant-specific Bayesian ranking did not differ by method, φ = .65, t = 0.46, p = .65. The two mean-absolute-deviation tests are t = 1.01, p = .31, and t = 0.86, p = .39. Locator: Table 9, printed page 953.
- KEEP. In the ACH arm, non-diagnostic evidence still moved the consistency score. Intercept B = 0.233, p = .002. The paper calls that impact about 32 percent of a perfectly diagnostic rating. Locator: printed page 954.
- CONTESTED. Equation (2), printed page 947, writes the F3 equivalent as approximately 0.5. Table 5 prints .44 [.41, .47].
- CONTESTED with [[wilcox-mandel-ach-review]]. Table 3 places study 5 in the non-difference cell for accurate probabilities, mean absolute error. This paper says it did not score accuracy. The review’s own Table 2 summary of study 5 does not mention that error.
- DROP. Reading these tests as a forecast score, as a CIA course result, or as one of the nine studies in section 5.2.5. The participants are a Qualtrics panel. The product is a probability and a classification on six hypothetical cases. The October 1984 prediction article, Schweiger, Sandberg, and Ragan (1986), the 1989 note, and Murrell, Stewart, and Engel (1993) stayed closed on 25 November 2026.
