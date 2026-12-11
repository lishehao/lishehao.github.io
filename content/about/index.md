---
title: "About"
summary: "Shehao Li, Math-CS at UC San Diego: agent evaluation in a UC San Diego lab, internships at DMYH and Intalight, and a CSE 3 tutor."
tags: ["Profile", "UCSD", "Agent Evaluation", "Test Automation"]
---

I'm Shehao Li, a Mathematics-Computer Science undergraduate at UC San Diego. I switched from sociology in January 2025 and took my first programming class that quarter.

Most of what I have worked on comes back to one habit: looking for the part of a system that looks finished but is not. At DMYH, a run of the company's GUI agent published a post that looked fine; the log showed it had searched inside two of the five platforms the task required. At Intalight, a signal generator asked for more than its maximum frequency quietly stopped there and returned no error. I want to keep working on that problem: checking whether an AI agent did a task the way it was asked to, not only whether its output looks right. After my master's, I plan to work as an engineer on the evaluation and reliability of agent systems.

## Snapshot

- University of California, San Diego, B.S. Mathematics-Computer Science, expected March 2027
- GPA 3.952; Provost Honors in 8 quarters
- From Shanghai, China

## Research

### UC San Diego · Undergraduate Researcher
San Diego, CA | Oct 2026 to present

The lab builds AI-agent benchmarks from each user's own history with agents.

- The app already skipped scoring a run whose first command the sandbox blocked, but Codex runs slipped past it, because Codex reports a command only once it starts. I showed from Codex's session file what the agent had asked to run, and made the app read that file when Codex reported no command.
- With another lab member, I settled when a command counts as blocked. Replaying 18 of my own runs, the 8 with a broken sandbox are no longer scored and the 10 healthy ones still are. The change shipped in release v0.28.0.
- I am one of two annotators labeling a 400-prompt gold set.

## Experience

### DMYH · Technical Product Manager Intern
Shanghai, China (remote until June 20) | Apr 2026 to Sep 2026

DMYH is an AI startup in Shanghai.

- **Evaluation of the GUI agent.** I built the evaluation pipeline for the company's GUI agent, which reads each action as the change between the screens before and after it, and judged several hundred run logs. I reported about 20 to 30 runs whose result looked fine while the log showed a problem, such as in-app search on only 2 of the 5 required platforms. Fixes for failures my checks found shipped in OpenGUI, the company's later public release.
- **A character who hated coffee.** In a companion product, a character written to dislike coffee told a tester, "Coffee, of course, same as you." The character's settings and the user's preferences sat in one system prompt with nothing saying whose was whose. I rebuilt memory in separate, labeled parts for the character, the user, and the current scene. A product colleague and I wrote 12 trap conversations; each ran three times and passed only if all three held. The old version passed 4 and the new one 9. I added traps for changed preferences and scene switches, and proposed tagging each memory with its source and time, which went on the team's roadmap.
- **Every account got the World Cup.** I proposed a topic-finding tool for the content operators instead of the trend monitor they had asked for. On a day the World Cup was trending, it tied every account to the World Cup. I replaced the agent with stages that can be checked: a language model writes keywords from each account's topics, a script searches, and the operators choose at each step. The company estimates it cut three operators' daily research from 1 to 2 hours to about 15 minutes.

### Intalight · Software Engineering Intern
Shanghai, China | Jul 2025 to Sep 2025

Intalight is an ophthalmic-imaging company. Its hardware team set up frequency-response measurements on a signal generator and an oscilloscope by editing Python scripts by hand. I was the sole developer of the Python/Tkinter program that replaced that step, and wrote its 3,100+ lines.

- I asked the colleagues who ran the measurements what took their time, and had the program handle configuration, units, and output formats.
- The computed power swung oddly at high frequencies. After replugging cables and swapping boards, I read my log beside the instruments: asked for more than its maximum frequency, the generator quietly stopped there and returned no error. The program now reads back four settings, warns when one is off, and ends the sweep if the frequency is wrong.
- Acquisition runs on a worker thread with a queue and a stop event; results are saved as MAT, TXT, and CSV files with plots. After the company's test engineers had tested it on instruments, its engineers used it.

It is open-sourced with the company's permission as [Auto-Load-off-Test](/projects/auto-load-off-test/), tag [v0.1.0](https://github.com/lishehao/auto-load-off-test/tree/v0.1.0).

## Teaching

### UC San Diego · Tutor, CSE 3 (Fluency in Information Technology)
Fall 2026

- I tutor a pod of 41 students, many of them first-years outside computer science: a weekly lab, one-on-one help, and grading every homework. Around each deadline I contact students based on their Gradescope status.
- In the first week I posted a note explaining that each question is graded all-or-nothing; the instructor asked the other pod's tutor to send a similar one. When weekly reflections showed demand, I started matching study partners.

## Now

- **Whose preference is it?** A follow-up study of the coffee failure on three public models, with scripted conversations: does naming the owner of each fact in a character's profile stop the character from claiming the user's tastes? A human check of the automated judge is under way, and I will post results here when it is done.

## Contact

- Email: `lishehao@gmail.com`
- GitHub: [github.com/lishehao](https://github.com/lishehao)
- LinkedIn: [Shehao Li](https://www.linkedin.com/in/shehao-li-897626267/)
- Resume: [/resume/](/resume/)
