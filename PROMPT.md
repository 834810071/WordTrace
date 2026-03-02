# WordTrace Chrome Extension Prompt

## Initial English Prompt

```
I want to build a Chrome Extension (Manifest V3) that helps users learn English. Here are the requirements:

1. **Functionality:**
   - When a user selects a word on any webpage, a floating popup appears near the selected text
   - The popup shows:
     - Word pronunciation (with audio)
     - Part of speech
     - English definition
     - Example sentence

2. **Technical Requirements:**
   - Use Vanilla JavaScript
   - Follow Chrome Extension Manifest V3
   - Work on most websites
   - Use the free dictionaryapi.dev API

3. **UI/UX Requirements:**
   - Clean, minimal design
   - Popup should be near the selected text
   - Popup should close when clicking outside
   - Popup should close when pressing Escape key

4. **Additional Features:**
   - Support for multiple words (but focus on single word definitions)
   - Audio pronunciation for both words and example sentences

5. **File Structure:**
   - manifest.json
   - content.js
   - style.css
   - icons/ (icon16.png, icon48.png, icon128.png)
```

## Project Overview

WordTrace is a Chrome extension that helps users learn English by providing definitions, pronunciations, and example sentences for words selected on any webpage. The extension uses the free dictionaryapi.dev API for word definitions and the Web Speech API for audio pronunciation.

## Key Features

- **Word Definitions:** Get English definitions for any selected word
- **Audio Pronunciation:** Listen to word pronunciations (using dictionaryapi.dev) and example sentences (using Web Speech API)
- **Example Sentences:** See how words are used in context
- **Floating Popup:** Clean, minimal popup that appears near selected text
- **Cross-Website Compatibility:** Works on most websites
- **Easy to Use:** Simply select a word to see its definition

## Technical Implementation

- **Manifest V3:** Follows the latest Chrome Extension manifest format
- **Vanilla JavaScript:** No external dependencies
- **Dictionary API:** Uses the free dictionaryapi.dev API for word definitions
- **Web Speech API:** Uses the browser's built-in speech synthesis for example sentence pronunciation
- **Content Scripts:** Injects scripts and styles into webpages to enable the extension's functionality

## Usage

1. Install the extension in Chrome
2. Navigate to any webpage
3. Select a word with your mouse
4. A popup will appear with the word's definition, pronunciation, and example sentence
5. Click the audio button to hear the word or sentence pronunciation
6. Click outside the popup or press Escape to close it

## Files

- **manifest.json:** Extension configuration file
- **content.js:** Main extension logic
- **style.css:** Popup styling
- **icons/**: Extension icons
- **fix_icons.py:** Script to generate valid icon files

## Open Source

This project is open source and available for anyone to use, modify, and distribute. Contributions are welcome!