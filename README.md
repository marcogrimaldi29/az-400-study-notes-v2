# AZ-400 Study Notes v2 — Designing and Implementing Microsoft DevOps Solutions

[![Built with HTML/CSS/JS](https://img.shields.io/badge/Built%20with-HTML%20%C2%B7%20CSS%20%C2%B7%20JS-0078d4)](#)
[![Exam](https://img.shields.io/badge/Exam-AZ--400-d83b01)](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-400)
[![Live site](https://img.shields.io/badge/Read%20online-marcogrimaldi29.com-107c10)](https://marcogrimaldi29.com/az-400-study-notes-v2/)
[![Retires](https://img.shields.io/badge/Retires-Feb%201%2C%202027-d83b01)](https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams)

Comprehensive, exam-focused study notes for the **Microsoft AZ-400: Designing and Implementing Microsoft DevOps Solutions** certification — a free, modern study companion to the official Microsoft documentation.

This is **version 2**: a full rebuild of the original AZ-400 notes, migrated off Jekyll to a hand-built **HTML · CSS · JavaScript** static site that shares the design language of the [MS-102 study notes](https://marcogrimaldi29.com/ms-102-study-notes/). Content has been re-grounded and refreshed against the **skills measured effective July 27, 2026**.

### 👉 [Read the notes online](https://marcogrimaldi29.com/az-400-study-notes-v2/)

> [!WARNING]
> **AZ-400 retires on February 1, 2027.** Microsoft is retiring **Exam AZ-400**, the **Microsoft Certified: DevOps Engineer Expert** certification and its renewal assessment on that date. After it, you can't take the exam, earn the certification, or renew it. If you already hold it, it stays on the transcript in your Microsoft Learn profile. ([study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-400) · [certification page](https://learn.microsoft.com/en-us/credentials/certifications/devops-engineer/) · [exam retirement](https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams))
>
> **Successor:** [Exam AZ-401: Designing and Implementing Microsoft Agentic DevOps Solutions](https://learn.microsoft.com/en-us/credentials/certifications/exams/az-401/) (beta) leads to [Microsoft Certified: Agentic DevOps Engineer Expert](https://learn.microsoft.com/en-us/credentials/certifications/agentic-devops-engineer-expert/). Microsoft's [announcement](https://techcommunity.microsoft.com/blog/skills-hub-blog/new-microsoft-certified-agentic-devops-engineer-expert/4528356) says general availability is expected in December 2026, and that the new certification also requires AZ-104 or GH-300. These notes cover AZ-400 only. The [Resources page](https://marcogrimaldi29.com/az-400-study-notes-v2/resources/#retirement) has the details.

---

## ⚠️ Disclaimer

These notes are an **independent study aid created for learning and study purposes only**. They are **not affiliated with, authorised, or endorsed by Microsoft**.

Microsoft frequently renames, re-scopes, and re-licenses its products (e.g. *Azure AD → Microsoft Entra ID*, *Guest Configuration → Azure Machine Configuration*, *classic release gates → environment checks*). Content can become outdated quickly.

**👉 Always verify every detail against the official Microsoft documentation before relying on it** — especially tooling names, feature availability, and exam scope.

---

## 📚 What's inside

Aligned to the official **AZ-400 "Skills Measured"** (effective **July 27, 2026**) and the **AZ-400T00** course.

| Domain | Exam weight |
|---|---|
| [1 · Design and implement processes and communications](https://marcogrimaldi29.com/az-400-study-notes-v2/domain-1-processes/) | 10–15% |
| [2 · Design and implement a source control strategy](https://marcogrimaldi29.com/az-400-study-notes-v2/domain-2-source-control/) | 10–15% |
| [3 · Design and implement build and release pipelines](https://marcogrimaldi29.com/az-400-study-notes-v2/domain-3-pipelines/) | **50–55%** |
| [4 · Develop a security and compliance plan](https://marcogrimaldi29.com/az-400-study-notes-v2/domain-4-security/) | 10–15% |
| [5 · Implement an instrumentation strategy](https://marcogrimaldi29.com/az-400-study-notes-v2/domain-5-instrumentation/) | 5–10% |
| [Exam tips & high-yield caveats](https://marcogrimaldi29.com/az-400-study-notes-v2/exam-tips/) | — |
| [Resources & study plan](https://marcogrimaldi29.com/az-400-study-notes-v2/resources/) | — |

Domain 3 (over half the exam) is split into six sub-pages: **package management, testing strategy, pipelines, deployments, infrastructure as code,** and **maintaining pipelines**.

### Features

- 📊 **Progress bars** for each domain's exam weighting
- 🧜 **Mermaid diagrams** for workflows, deployment strategies and architectures
- 🔀 **Side-by-side YAML** comparisons of Azure Pipelines vs GitHub Actions
- 🎯 **Exam-caveat callouts** and per-page rapid-recap decision tables
- 🧭 Per-page table of contents with scroll tracking, plus a nested nav dropdown for Domain 3
- 🌗 **Light / dark theme** (Microsoft/Azure-inspired styling, respects your OS preference)
- 📱 Fully responsive, with a print-friendly layout
- ♿ **Accessible by design**: skip link, visible focus, labelled landmarks and diagrams, and keyboard-scrollable tables and code — see the [accessibility statement](.github/ACCESSIBILITY.md)

### Privacy

The site uses **[Umami](https://umami.is/)** for **cookieless, privacy-respecting analytics** — no cookies, no personal data, and no cookie-consent banner.

---

## 🐞 Spotted a mistake?

Azure DevOps and GitHub change fast, so if something here is wrong or out of date, please **[report an issue](https://github.com/marcogrimaldi29/az-400-study-notes-v2/issues)** — ideally with a link to the relevant Microsoft documentation. The [contributing guide](.github/CONTRIBUTING.md) explains what makes a report quick to fix and what's out of scope.

---

## 👤 Author

**Marco Grimaldi** — Cloud Solution Architect.

- 🌐 Website / certification hub: **[marcogrimaldi29.com](https://marcogrimaldi29.com/)**
- ⌨️ GitHub: **[github.com/marcogrimaldi29](https://github.com/marcogrimaldi29)**
- 💼 LinkedIn: **[linkedin.com/in/marco-grimaldi29](https://www.linkedin.com/in/marco-grimaldi29/)**

Part of a wider collection of certification reviews and study notes on my personal hub.

---

## 💚 Support

If these notes helped you prepare for AZ-400, there are a couple of ways to show it: ⭐ star this repo on GitHub so other
candidates can find it, or 🤝 connect with me on LinkedIn.

<p>
  <a href="https://github.com/marcogrimaldi29/az-400-study-notes-v2"><img src="https://img.shields.io/badge/Star_on_GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="Star on GitHub" /></a>
  <a href="https://www.linkedin.com/in/marco-grimaldi29/"><img src="https://img.shields.io/badge/Connect_on_LinkedIn-0A66C2?style=for-the-badge&logo=data:image/svg%2Bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI%2BPHBhdGggZmlsbD0id2hpdGUiIGQ9Ik0yMC40NDcgMjAuNDUyaC0zLjU1NHYtNS41NjljMC0xLjMyOC0uMDI3LTMuMDM3LTEuODUyLTMuMDM3LTEuODUzIDAtMi4xMzYgMS40NDUtMi4xMzYgMi45Mzl2NS42NjdIOS4zNTFWOWgzLjQxNHYxLjU2MWguMDQ2Yy40NzctLjkgMS42MzctMS44NSAzLjM3LTEuODUgMy42MDEgMCA0LjI2NyAyLjM3IDQuMjY3IDUuNDU1djYuMjg2ek01LjMzNyA3LjQzM2EyLjA2MiAyLjA2MiAwIDAgMS0yLjA2My0yLjA2NSAyLjA2NCAyLjA2NCAwIDEgMSAyLjA2MyAyLjA2NXptMS43ODIgMTMuMDE5SDMuNTU1VjloMy41NjR2MTEuNDUyek0yMi4yMjUgMEgxLjc3MUMuNzkyIDAgMCAuNzc0IDAgMS43Mjl2MjAuNTQyQzAgMjMuMjI3Ljc5MiAyNCAxLjc3MSAyNGgyMC40NTFDMjMuMiAyNCAyNCAyMy4yMjcgMjQgMjIuMjcxVjEuNzI5QzI0IC43NzQgMjMuMiAwIDIyLjIyNSAweiIvPjwvc3ZnPg%3D%3D" alt="Connect on LinkedIn" /></a>
</p>

---

## 🔗 Official resources

- [AZ-400 Study Guide (Skills Measured)](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-400)
- [Course AZ-400T00: Designing and Implementing Microsoft DevOps Solutions](https://learn.microsoft.com/en-us/training/courses/az-400t00)
- [Official practice assessment](https://aka.ms/AZ400-PA) on AI Skills Navigator (the [legacy version on Learn](https://aka.ms/AZ400-LearnPA) is no longer updated)
- [Exam and assessment lab retirement](https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams) · [Credential retirement](https://learn.microsoft.com/en-us/credentials/support/credential-retirement)
- Successor: [AZ-401 Study Guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-401) · [Microsoft Certified: Agentic DevOps Engineer Expert](https://learn.microsoft.com/en-us/credentials/certifications/agentic-devops-engineer-expert/)
- [Azure DevOps documentation](https://learn.microsoft.com/en-us/azure/devops/)
- [GitHub Actions documentation](https://docs.github.com/en/actions)

---

_For study & learning purposes only. Always verify against the official Microsoft documentation._
