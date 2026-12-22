---
name: engineering-principles
description: Five working principles for writing and fixing code - fix root causes, take the laziest change that works, model the domain, attack a shared premise, guard only the boundaries. Use when planning a fix, sizing a diff, writing stateful or branchy code, after two failed fixes, or when wiring validation and error handling.
---

# Engineering principles

Distilled from poteto-mode (pstack). Only the five we use. Name the principle that changed a decision when you report.

## 1. Fix root causes

Trace the symptom back to the first place the system went wrong and fix it there. A guard is a fix only when the state it handles is legitimate.
- Check: if I delete my fix, does the bad state still get created? Then it is a patch.
- Example: a restore fails on an empty chain. Don't catch the error in the restore. Find why the backup wrote an empty chain.

## 2. Laziness protocol

Smallest change that solves the problem. Delete before adding. No new abstraction, layer or flag for one caller.
- Check: can this diff be smaller, or can code be removed instead?
- Example: reuse the existing job-settings field instead of a new config struct.

## 3. Model the domain

When logic branches a lot or repeats the same shape assumption across files, put the domain in one structure (state machine, typed model, table) instead of scattered `if`s.
- Check: is the same condition written in more than one place?
- Example: job states (queued, running, warning, failed) as one table the UI and service both read.

## 4. Attack the premise

Two fixes that share one premise have failed the same gate. Write the premise down and test it directly before a third fix.
- Check: what do my last two attempts both assume? Prove that assumption.
- Example: two speed fixes both assumed the network was the limit. Measure first; the staging disk was.

## 5. Boundary discipline

Validate and handle errors where data enters the system (API, file, user input, other service). Inside, trust the types and keep business logic pure.
- Check: is this guard at a boundary, or defending against my own code?
- Example: validate the restore request in the handler, not again in every helper below it.

## Not covered

Autonomy, model choice and PR rules from poteto-mode are left out on purpose. The owner builds, tests and commits app code; agents never do.
