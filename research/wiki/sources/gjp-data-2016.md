# GJP Data

Status: KEEP for the condition codes and the market notes these two files print. Not an accuracy result. Not the 28 April 2017 sentence that averaging the most historically accurate forecasters beat individuals. The dataset description does not say “millions of forecasts.”

Tier: official data release named by the 28 April 2017 IARPA item. Good Judgment Project, 2016, “GJP Data,” https://doi.org/10.7910/DVN/BPCDH5, Harvard Dataverse, V1. License CC0 1.0. The citation metadata’s description value is “GJP Data.” The dataset contact is Good Judgment Project, gjphelp@goodjudgment.com. The depositor string is “Judgment, Good.” Publication date on the file records opened here is 11 November 2016. Opened 5 December 2026 from the Dataverse API. The dataset has 25 files. The two files read are both named `readme.txt`.

`raw/` does not hold these files. The gap is flagged.

## Locator

Market notes: file persistent ID doi:10.7910/DVN/BPCDH5/2WNGZ4, 5,804 bytes, sections I through V. Field codes: doi:10.7910/DVN/BPCDH5/CWS5H3, 4,382 bytes, the block headed “Field Details.”

## What the files say

The market note documents prediction-market files. Year 2 was a continuous double auction run by Lumenogic. Group “lum1” did not receive training. Group “lum2” did. All participants worked independently. Year 3: “lum1” was US citizens; “lum2a” and “lum2” were not limited that way. “lum2a” ran until 2014-01-06, and the teamed “lum2” market ran from 2014-01-07. Those three were Lumenogic continuous double auctions. A fourth year-3 market, run by Inkling, was a logarithmic market scoring rule market with independent participants. Year 4: all five markets were Inkling logarithmic market scoring rule markets. The control had no training and independent work. Four markets used a batch auction on the first day of an IFP. The note says: “Top participants from year 3 who opted for prediction markets were placed in the ‘supers’ market.” The non-supers comparison was “batch.train.” A separate market placed participants on teams. The year-4 control market has no batch-order file.

The same note says usernames were removed. The experience column is a user’s self-reported rating, on a scale of 1 to 5, of expertise on the IFP. Year-3 orders also have a “Tru.Belief” column for the user’s belief about the true probability. Inkling orders have a “probability estimate” column. Neither column is a historical accuracy score.

The field-details file prints user-identifier bands: 00001–05999 year 1, 06000–06999 year 2, 07000–15999 year 3, and 17500+ year 4. Condition codes include 1a, individual without training, all years; 1b, individual with probability training, all years; 3s, Inkling Super Market, year 4; 5bxx, superteams with training, year 2; 5dxx, superteams with training and facilitators, year 3; and 5sxx, superteams with training and outcome accountability, year 4. The file also prints team, crowd-information, and other market codes. It does not define “top” with a Brier score, a percentile, or a count.

Forecast type codes: 0 new, 1 update, 2 affirm, 4 withdraw. Outcome is “a” through “e” as resolved. `q_status` includes “Voided - not counted for scoring” and “Closed - formally resolved and scored.” The files print no Brier score, no mean quadratic score, and no comparison of an average with an individual.

## Claims

- KEEP. The year-4 supers market is top year-3 participants who opted for prediction markets. Locator: section II of doi:10.7910/DVN/BPCDH5/2WNGZ4.
- KEEP. Condition 3s is the Inkling Super Market in year 4, and the 5-series codes are superteams. Locator: the condition block of doi:10.7910/DVN/BPCDH5/CWS5H3.
- KEEP. The experience column is a self-report from 1 to 5, not a historical accuracy weight. Locator: section IV of the market note.
- KEEP. The teamed Lumenogic market in year 3 starts 2014-01-07, after “lum2a” ends on 2014-01-06. Locator: section II.
- DROP. Reading either readme as the 28 April 2017 finding that averaging the most historically accurate forecasters beat individuals. The files define the arms and do not score them. The “millions of forecasts” sentence stays on [[iarpa-ace]], which is the news item, not this description field.

## Countercheck

The supers market is the closest wording to “historically accurate forecasters.” The note says those people opted in. It does not say they were randomly assigned, and it does not compare their market price with any individual forecast. The 1-to-5 experience rating is a different variable from that placement. [[ace-proposers-day-2010]], slide 17, put monetary incentives out of scope in May 2010. These readmes do not say whether the tournament later paid anyone.
