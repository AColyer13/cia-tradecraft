# Identifying Expertise to Extract the Wisdom of Crowds

Status: KEEP for the sample and the 39 percent sentence this file prints. Not the February 2015 *Management Science* article. Not the 28 April 2017 sentence that averaging the most historically accurate forecasters beat individuals. Not a test of Analysis of Competing Hypotheses, Key Assumptions Check, Devil’s Advocacy, or Red Team Analysis.

Tier: conference paper. David V. Budescu, Fordham University. Eva Chen, University of Pennsylvania. Headed Collective Intelligence 2014. The file prints no DOI and no journal pages.

Opened 13 December 2026 from the 3 March 2019 Wayback capture of http://pdfs.semanticscholar.org/b308/58d29fa8c633611a22f2f22f84ca4c08c8df.pdf. The capture is https://web.archive.org/web/20190303092522id_/http://pdfs.semanticscholar.org/b308/58d29fa8c633611a22f2f22f84ca4c08c8df.pdf. The PDF is 3 pages, 160,850 bytes. The metadata title is “Microsoft Word - Active Papers\Paper 78.docx,” created 10 June 2014. Page numbers below are the PDF pages.

`raw/` does not hold this file. The gap is flagged.

This is not DOI 10.1287/mnsc.2014.1909. On 13 December 2026 Unpaywall returned `is_oa` false and `oa_status` closed for that DOI, and Semantic Scholar returned `isOpenAccess` false and open-access status CLOSED. No full text of *Management Science* 61, no. 2 (February 2015): 267–280 was opened. DOI 10.1287/mnsc.2015.2374, Atanasov and others, stayed closed on the same check: Unpaywall `is_oa` false, Semantic Scholar CLOSED, and no PDF location. No full text of that article was opened either.

## Locator

Page 1, the byline and the contribution formula. Page 2, the Forecasting ACE sample, the 420-judge cut, and Table 1. Page 3, the 90 new events and the discussion.

## What the file says

The contribution of judge *j* on item *i* at time *t* is the group’s merit score minus the score of the same group with that judge removed. Averaged across the items that judge answered, a positive value means the group did better with the judge in it. The next forecast uses only judges whose contribution is positive. Their weights are those contributions rescaled to sum to 1. A judge at or below zero gets weight 0. The paper says that, at any given time, only about half of the judges are used, and that the people in that half can change. That sentence is the method. It is not a count of this sample.

The data are from http://forecastingace.com, which the paper says was launched in July 2010. Judges volunteer and may forecast any subset of the events. The domains listed are business, economy, entertainment, health, law, military, policy, politics, science and technology, social events, and sports. The analysis is limited to binary events. The paper says 15 to 20 events are posted, on average, at various times every month, with timelines from 3 days to 6 months.

From the launch through January 2012, 1,233 judges forecast 104 events. They answered a mean of 10.4 events, with a standard deviation of 12.64. The scored subset is the judges who answered 10 or more events, *n* = 420. Those 420 answered a mean of 23 events. No standard deviation is printed for that 23. Education in that subset runs from high school, 4 percent, to a Ph.D., 10 percent, and 64 percent have at least a bachelor’s degree.

Table 1 compares the contribution-weighted model with five other aggregates: an equal-weight mean of all 1,233 judges, an equal-weight mean of the 420, an equal-weight mean of the positive contributors among those 420, a model weighted by past performance for the 420, and that same past-performance model restricted to a share of positive contributors like the contribution-weighted model. The table spells “performance” as “performace” in the past-performance row. The prose says the contribution-weighted model outperformed all of them, especially the two past-performance models. No score, no Brier pair, and no p-value are printed for the 104 events.

The predictive test adds 90 events posted from January 2012 through April 2012. Weights start from the 104 events and are recomputed after each new event resolves, for the next event. The paper says the dynamic model showed an overall improvement of 39 percent over its competitors. It does not say which competitor, and it does not print the two scores that 39 percent would connect.

The discussion says the gain comes mainly from deciding who is excluded, not from the unequal weights. It says a separate application to the Survey of Professional Forecasters found a penalty for differential weighting once the smallest subset of positive contributors was identified, and that a simple unweighted mean of that subset was the most accurate. No count, no error, and no percent are printed for that survey.

The file does not name Good Judgment. It does not name Analysis of Competing Hypotheses, the key assumptions check, devil’s advocacy, or red team analysis. It does not print a comparison of an average with an individual forecaster. It does not print the 28 April 2017 sentence.

## Claims

- KEEP. The contribution of a judge is the group’s merit score minus the score of the group with that judge removed. The next forecast averages only the judges with a positive contribution, with those contributions rescaled to sum to 1. Locator: pages 1–2. The “about half” sentence is this rule. It is not a printed count of the 420.
- KEEP. http://forecastingace.com was launched in July 2010. The paper says 15 to 20 events are posted, on average, every month, with timelines from 3 days to 6 months. From the launch through January 2012, 1,233 judges forecast 104 binary events, a mean of 10.4 events, standard deviation 12.64. Locator: page 2.
- KEEP. The scored subset answered 10 or more events: 420 judges, a mean of 23 events. In that subset, 4 percent stopped at high school, 10 percent held a Ph.D., and 64 percent held at least a bachelor’s degree. Locator: page 2.
- KEEP. On 90 events posted from January 2012 through April 2012, with weights recomputed after each resolution, the contribution-weighted model improved 39 percent over its competitors. Locator: page 3. Table 1’s competitors are other aggregates. The file prints no Brier pair and no p-value for that 39 percent.
- KEEP. The discussion assigns most of the gain to identifying whom to exclude. It says the Survey of Professional Forecasters application penalized differential weighting once that subset was chosen, and that the unweighted mean of the subset was then the most accurate. Locator: page 3. No figure is printed for that survey.
- DROP. Reading 39 percent as a win over individual forecasters. Table 1’s rows are an equal-weight mean of 1,233, an equal-weight mean of 420, an equal-weight mean of the positive contributors, and two past-performance weights. The sentence says “over its competitors.”
- DROP. Reading 39 percent as a Brier score, or as a comparison that can be recomputed from this file. No pair of scores is printed.
- DROP. Reading “about half” as 210 of the 420. The sentence states the rule. It does not count this sample.
- DROP. Reading this file as *Management Science* 61, no. 2 (2015): 267–280, or as the 28 April 2017 sentence on [[iarpa-ace]]. The journal PDF was not opened. This file names forecastingace.com. It does not name Good Judgment, and it does not set an average against individual forecasters. Adding the 104 events to the 90 events gives 194. The file does not print that sum.

## Countercheck

The strongest number in the file is the 39 percent. It is the only accuracy figure, and it has no denominator in the text. Table 1 names five competitor aggregates and prints no column of scores, so the 39 percent cannot be checked against a baseline inside the file. The baseline is not an individual forecaster. The method’s “about half” is not a measured share of the 420. The 104-event comparison is described only as “outperformed,” with no rate. The Survey of Professional Forecasters sentence is a second application with no number at all. None of those sentences is the 28 April 2017 claim that averaging the most historically accurate forecasters beat individuals.
