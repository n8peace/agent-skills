# Reading the answer check

Configure your answer-check script and targets file for your products. Ask each question several times per assistant in a clean context with web search enabled.

- A row records `named`, first matching link `place`, `links`, `others`, and `measured` (false for an empty answer).
- Report named divided by measured. An empty answer is not measured.
- A run passes when at most one quarter of answers are empty. Re-ask only the failed assistant after a failed run.
- A target marked `won` may move to a monthly check. Honor its `stop_after` date and renew it deliberately.
- If an assistant cannot be checked cleanly, mark it skipped and say why.
- Compare the same target with its prior run. A new first-place rival is worth review.
