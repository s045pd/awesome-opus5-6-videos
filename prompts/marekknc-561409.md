# 7 Karpathy repos turned into an Obsidian evolution wiki in 11 minutes

An Opus 5.6 video by [@marekknc](https://x.com/marekknc) · [Original post with the video](https://x.com/marekknc/status/2137476770261561409)

- **Category:** Apps, UIs & sites
- **Author:** [@marekknc](https://x.com/marekknc) (marekk)
- **Posted:** 2026-12-28 (JST)
- **Tech (from the post):** Claude Code
- **Video length:** 22s

11 分钟把 Karpathy 7 个核心仓库变成 Obsidian 演进知识库：单提示并行 4 个子代理 + 1 个校验代理，把 micrograd 到 autoresearch 等 7 个仓库整理为 68 篇带源码行号引用的演进笔记

## Prompt

Prompt quoted in the post.

```text
raw/ holds my repos and notes.
Turn them into an Obsidian evolution wiki in wiki/.

- raw/ is read-only
- start 4 subagents in parallel, one per concept track
- each note covers: idea, why it exists, what changed later
- 50 to 70 notes, one concept each
- 70 to 150 words per note
- file names in kebab-case
- agree on note names first, save them to wiki/index.md
- 4 or more [[note-name]] links per note
- end every claim with (raw/repo/file:line)
- flag toy simplifications vs production trade-offs
- then a fifth agent checks 30 random claims against raw/ and fixes mismatches
- it finds broken links and lonely notes
- it writes wiki/evolution.md, wiki/gotchas.md, and wiki/reading-order.md
- finish with exact counts: notes, cited claims, verified/fixed, and trade-offs found
```

## Original post

> i don't understand why everyone is still reading repos file by file: Claude Opus 5.6 turned 7 Karpathy repos into a full engineering playbook in 11 minutes
>
> it got 7 repos and one prompt
>
> what came back:
>
> > 68 concept-evolution notes
> > 614 claims, each pinned to file and line
> > 23 trade-offs and beginner traps across repos
>
> one idea starts as toy Python in micrograd
> gets stripped for raw speed in llm.c
> good luck tracing that jump by hand
>
> the 7 repos:
>
> -> autoresearch ★103K
> https://t.co/2v5tAMOCEg
> -> nanoGPT ★66K
> https://t.co/CX5xS5qbsU
> -> nanochat ★62K
> https://t.co/AGTe7Ye2gd
> -> llm.c ★32K
> https://t.co/oB9XVgl2UQ
> -> zero-to-hero ★27K
> https://t.co/EsFpbbhjkl
> -> micrograd ★20K
> https://t.co/oSOTZZ1P7H
> -> minbpe ★11K
> https://t.co/9W8KcXMJ5C
>
> the prompt:
>
> raw/ holds my repos and notes.
> Turn them into an Obsidian evolution wiki in wiki/.
>
> - raw/ is read-only
> - start 4 subagents in parallel, one per concept track
> - each note covers: idea, why it exists, what changed later
> - 50 to 70 notes, one concept each
> - 70 to 150 words per note
> - file names in kebab-case
> - agree on note names first, save them to wiki/index.md
> - 4 or more [[note-name]] links per note
> - end every claim with (raw/repo/file:line)
> - flag toy simplifications vs production trade-offs
> - then a fifth agent checks 30 random claims against raw/ and fixes mismatches
> - it finds broken links and lonely notes
> - it writes wiki/evolution.md, wiki/gotchas.md, and wiki/reading-order.md
> - finish with exact counts: notes, cited claims, verified/fixed, and trade-offs found
>
> the idea comes from Karpathy's llm-wiki:
> https://t.co/wXXTLWtrlM
>
> now point it at the repo stack sitting in your bookmarks
>
> which codebase would you feed into this first?
