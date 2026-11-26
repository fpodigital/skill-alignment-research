# Skill Architect

An experimental, downloadable Agent Skill from **Skill Alignment Research**. Use it with a skills-compatible assistant to build a specialist skill around a real task, calibrate it against creator judgment, and review later changes in Train mode.

[Read the interactive research publication](https://fpodigital.github.io/skill-alignment-research/) · [Download Skill Architect](docs/skill-architect.zip) · [Inspect the instructions](skill-architect/SKILL.md) · [Suggest a change](https://github.com/fpodigital/skill-alignment-research/issues)

## Try it in Codex

Download and extract the ZIP. Place the enclosed `skill-architect` folder in your Codex skills directory (normally `~/.codex/skills/`). Open a new chat and invoke `$skill-architect`.

Try: “Use $skill-architect to build a specialist that writes beginner-friendly descriptions of public library events. Preserve dates and access conditions. Create the skill files and show me how to test them.”

## Review the method

The parent skill owns the complete job; an atomic skill can handle a bounded decision inside it. Shared knowledge has one authoritative source. The creator reviews consequential choices and stable versions. The research publication explains calibration, alternative architectures and proposed experiments.

This is an initial implementation. Effectiveness on finished professional work is an open research question. To contribute, open an issue with the version, a shareable brief, the behavior you expected and what happened. A counterexample or a failed replication is welcome. Use only information you have permission to share.
