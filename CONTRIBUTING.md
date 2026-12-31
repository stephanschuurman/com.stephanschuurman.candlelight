# Contributing to Candlelight (Homey IR Candle Controller)

Thank you for your interest in contributing!\
This project is small and lightweight, but contributions---such as new
IR codes, device profiles, or improvements---are always welcome.

## Before Submitting an Issue

Please check: - The error message carefully - Existing issues for
duplicates - Whether your Homey Pro and apps are up to date - That the
issue is specific to this app (not another IR device or integration)

Clear, reproducible issues increase the chance of a fast fix.

## Bug Reports Should Include

-   What you were trying to achieve
-   Exact steps to reproduce the issue
-   Logs or IDs (if available)
-   What you already investigated

## Feature Requests Should Include

-   The current situation
-   Why it's incomplete or limiting
-   A concrete proposal or example
-   Who benefits and why

## Pull Requests Guidelines

-   Keep changes minimal and focused on a single issue
-   Use a clean commit history (squash if needed)
-   Rebase on the latest `main` branch before submitting
-   Follow the existing structure and style of the project
-   Include documentation updates if needed
-   Test IR codes before submitting them

## Development Setup

``` bash
npm install
homey app run
```

For the Python image resizing tool, create an isolated environment and
install its dependencies:

``` bash
python3 -m venv tmp/image-tools-venv
tmp/image-tools-venv/bin/python -m pip install -r tools/requirements.txt
tmp/image-tools-venv/bin/python tools/resize-images.py driver --driver-name lun-8-button
```

The driver must have an `assets/images/native.png` input image.

## Thank You

Your contributions help improve support for IR-based LED candles and
tealights for all Homey users.
