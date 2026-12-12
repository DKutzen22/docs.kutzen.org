---
title: PHANTOM Overview
description: Modular Snakemake workflow for reproducible bacteriophage genome annotation and comparative analysis.
sidebar:
  order: 1
---

**PHANTOM** is a reproducible Snakemake pipeline for bacteriophage genome annotation, structural/functional prediction, and normalized SQLite packaging.

## Key Capabilities

- **Modular Annotation:** Integrates Pharokka, Phold, and Phynteny into deterministic Snakemake rules.
- **Normalized Storage:** Parses GenBank qualifiers into a validated SQLite database consumed by Pharos.
- **Isolated Environments:** Uses per-rule Conda/Singularity environments for reproducible execution across HPC and local workstations.

Next: [Quickstart →](/phantom/quickstart/)
