## What This Module Owns

- **Quiz Studio & Authoring:** Create quizzes with cover images, configure question types (carrying over the previous type automatically), attach images to questions, and save questions individually.
- **Existing Questions Management:** Dedicated list view for reviewing, editing, and saving existing quiz questions separately from new-question creation.
- **Challenge Yourself & Attend Quiz:** Browse available quizzes, launch sessions, and answer text, image-based, and multi-answer fill-in-the-blank questions.
- **Scoring, Participants & Answer Review:** Displays participant standings, score badges, and post-submission answer review with question images.

```mermaid
flowchart TD
    STU["<b>Quiz Studio</b><br/>Cover image &amp; question authoring"] -->|"Per-question save"| QLIST["<b>Existing Questions List</b><br/>Edit &amp; organize quiz items"]
    QLIST -->|"Published quiz"| CHAL["<b>Challenge Yourself</b><br/>Browse &amp; preview quizzes"]
    CHAL -->|"Start session"| ATT["<b>Attend Quiz</b><br/>Image questions &amp; multi-answer blanks"]
    ATT -->|"Submit answers"| REV["<b>Score &amp; Answer Review</b><br/>Results, participants &amp; image review"]
```
