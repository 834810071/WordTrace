# WordTrace Chrome Extension

A Chrome extension that helps users learn English words by selecting them on any webpage. When you select a word, a floating popup appears with the word's pronunciation, part of speech, definition, and example sentence.

## Features

- Shows word definitions when selecting text on any webpage
- Provides audio pronunciation for words
- Displays part of speech and example sentences
- Clean, minimal floating popup design
- Works on most websites

## Installation

1. **Clone or download** this repository to your local machine
2. **Open Chrome** and navigate to `chrome://extensions`
3. **Enable Developer mode** by toggling the switch in the top right corner
4. **Click "Load unpacked"** and select the directory containing this extension
5. The extension should now be installed and active

## How to Use

1. **Select any word** on a webpage with your mouse
2. A **floating popup** will appear near the selected word
3. The popup will display:
   - The selected word
   - Phonetic pronunciation (if available)
   - Audio pronunciation button (if available)
   - Part of speech
   - Definition
   - Example sentence (if available)
4. **Click the audio button** to hear the pronunciation
5. **Click outside the popup** or press **Escape** to close it

## Debugging

If the popup doesn't display results:

1. **Check Chrome Developer Tools**:
   - Right-click on the webpage and select "Inspect"
   - Go to the "Console" tab to see any error messages
   - Look for API request logs and response data

2. **Check network requests**:
   - In Developer Tools, go to the "Network" tab
   - Select a word and look for requests to `api.dictionaryapi.dev`
   - Check if the request was successful and if data was returned

3. **Verify extension is active**:
   - Go to `chrome://extensions`
   - Ensure WordTrace is enabled
   - Check that there are no errors listed

4. **Try with different words**:
   - Some words may not be available in the dictionary API
   - Try common words like "hello", "world", or "example"

## Technical Details

- **Manifest Version**: 3
- **API**: Uses the free [dictionaryapi.dev](https://dictionaryapi.dev/) API
- **Language**: Vanilla JavaScript
- **Files**:
  - `manifest.json` - Extension configuration
  - `content.js` - Main logic for text selection and popup display
  - `style.css` - Popup styling
  - `icons/` - Extension icons (16x16, 48x48, 128x128)

## Troubleshooting

### Popup doesn't appear
- Make sure you're selecting a single word
- Check that the extension is enabled in Chrome
- Refresh the webpage and try again

### No audio pronunciation
- Not all words have audio available in the API
- Check your internet connection

### API errors
- The dictionary API may be temporarily unavailable
- Check the console for error messages
- Try again later

## Future Improvements

- Add support for multiple definitions
- Implement a favorites feature to save words
- Add translations to other languages
- Improve popup positioning for different screen sizes
- Add keyboard shortcuts for easier use

## License

MIT License