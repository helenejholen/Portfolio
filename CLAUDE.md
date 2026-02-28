# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a personal portfolio repository containing a vanilla HTML/CSS/JavaScript to-do list application. There is no build system, package manager, or framework — all files are plain static web files.

## Running the App

Open `test/index.html` directly in a browser. No server or build step is required.

## Architecture

The app lives entirely in `test/`:

- `index.html` — Structure: a name-entry form that personalizes the list title, and a task-entry form that appends items to a `<ul>`
- `script.js` — All interactivity via vanilla DOM manipulation. Two main flows:
  1. Name form (`addNavn` button) → updates `<h1>` title with the user's full name
  2. Task form (`addGjoremal` button) → creates `<li>` elements with a checkbox (toggles `.completed` strike-through), a text `<span>`, and a delete button
- `style.css` — Styles scoped to `.container`, `li`, and state class `.completed`

## Language Note

The UI and code comments are in Norwegian (e.g., `fornavn` = first name, `etternavn` = last name, `gjøremål` = task/to-do item).
