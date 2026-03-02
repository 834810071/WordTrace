// content.js - Main logic for WordTrace extension

// Create popup element
const popup = document.createElement('div');
popup.id = 'wordtrace-popup';
popup.className = 'wordtrace-popup';
popup.style.display = 'none';
document.body.appendChild(popup);
console.log('Popup element created and added to DOM');
console.log('Popup initial style:', window.getComputedStyle(popup));

// Event listener for text selection
// Use capture phase to ensure event is captured even if website stops propagation
document.addEventListener('mouseup', handleTextSelection, true);

// Add a backup event listener for text selection
document.addEventListener('touchend', handleTextSelection, true);

console.log('Event listeners added for text selection');

// Test if popup is accessible
setTimeout(() => {
  const popup = document.getElementById('wordtrace-popup');
  if (popup) {
    console.log('Popup element is accessible:', popup);
    console.log('Popup computed style:', window.getComputedStyle(popup));
  } else {
    console.error('Popup element not found!');
  }
}, 1000);

// Handle text selection function
function handleTextSelection(e) {
  try {
    console.log('Text selection event triggered:', e.type);
    const selectedText = window.getSelection().toString().trim();
    console.log('Selected text:', selectedText);
    
    // Process if text is selected (allow multiple words)
    if (selectedText) {
      // For multi-word selections, take the first word
      const word = selectedText.split(' ')[0];
      console.log('Processing word:', word);
      
      const selection = window.getSelection();
      console.log('Selection object:', selection);
      console.log('Range count:', selection.rangeCount);
      
      if (selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);
        console.log('Range object:', range);
        
        try {
          const rect = range.getBoundingClientRect();
          console.log('Selection rect:', rect);
          
          // Position the popup near the selected text
          positionPopup(rect);
          
          // Get word definition from API
          getWordDefinition(word);
        } catch (rectError) {
          console.error('Error getting bounding client rect:', rectError);
          // Fallback position
          positionPopup({ left: 100, top: 100, width: 100, height: 20 });
          getWordDefinition(word);
        }
      } else {
        console.warn('No range found in selection');
        // Fallback position
        positionPopup({ left: 100, top: 100, width: 100, height: 20 });
        getWordDefinition(word);
      }
    }
  } catch (error) {
    console.error('Error in handleTextSelection:', error);
  }
}

// Position the popup near the selected text
function positionPopup(rect) {
  try {
    const popup = document.getElementById('wordtrace-popup');
    if (!popup) {
      console.error('Popup element not found in positionPopup');
      return;
    }
    
    const viewportWidth = window.innerWidth || document.documentElement.clientWidth;
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    const popupWidth = 300;
    const popupHeight = 200;
    
    console.log('Positioning popup for rect:', rect);
    console.log('Viewport size:', { width: viewportWidth, height: viewportHeight });
    
    // Calculate position
    let left = (rect.left || 0) + ((rect.width || 100) / 2) - (popupWidth / 2);
    let top = (rect.top || 0) - popupHeight - 10;
    
    console.log('Calculated position:', { left, top });
    
    // Adjust if popup goes off screen
    if (left < 10) left = 10;
    if (left + popupWidth > viewportWidth - 10) left = viewportWidth - popupWidth - 10;
    if (top < 10) top = (rect.bottom || 100) + 10;
    
    console.log('Adjusted position:', { left, top });
    
    // Set popup styles
    popup.style.left = `${left}px`;
    popup.style.top = `${top}px`;
    popup.style.display = 'block';
    popup.style.width = `${popupWidth}px`;
    popup.style.height = `${popupHeight}px`;
    popup.style.position = 'fixed';
    popup.style.zIndex = '999999';
    popup.style.backgroundColor = 'white';
    popup.style.border = '1px solid #eaeaea';
    popup.style.borderRadius = '8px';
    popup.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    popup.style.padding = '16px';
    popup.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif';
    
    console.log('Popup display set to block');
    console.log('Popup final style:', window.getComputedStyle(popup));
    console.log('Popup offset:', { left: popup.offsetLeft, top: popup.offsetTop });
    console.log('Popup client rect:', popup.getBoundingClientRect());
  } catch (error) {
    console.error('Error in positionPopup:', error);
  }
}

// Get word definition from dictionary API
async function getWordDefinition(word) {
  try {
    console.log('Fetching definition for:', word);
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    console.log('API Response status:', response.status);
    if (!response.ok) throw new Error('Word not found');
    
    const data = await response.json();
    console.log('API Response data:', data);
    if (data && data.length > 0) {
      displayWordInfo(data[0], word);
    } else {
      throw new Error('No data returned');
    }
  } catch (error) {
    console.error('API Error:', error);
    displayError('Word not found in dictionary');
  }
}

// Display word information in popup
function displayWordInfo(wordData, word) {
  try {
    const popup = document.getElementById('wordtrace-popup');
    console.log('Displaying word info for:', word);
    console.log('Word data:', wordData);
    
    // Check if popup exists
    if (!popup) {
      console.error('Popup element not found!');
      return;
    }
    
    // Extract relevant information
    const phonetic = wordData.phonetic || '';
    console.log('Word data phonetics:', wordData.phonetics);
    
    // Try to find audio URL from phonetics
    let audio = '';
    if (wordData.phonetics && Array.isArray(wordData.phonetics)) {
      console.log('Phonetics array length:', wordData.phonetics.length);
      for (let i = 0; i < wordData.phonetics.length; i++) {
        const p = wordData.phonetics[i];
        console.log(`Phonetic ${i}:`, p);
        if (p.audio && p.audio.length > 0) {
          audio = p.audio;
          console.log('Found audio URL:', audio);
          break;
        }
      }
    }
    
    const meanings = wordData.meanings && Array.isArray(wordData.meanings) ? wordData.meanings : [];
    
    console.log('Extracted data:', { phonetic, audio, meaningsCount: meanings.length });
    
    // Clear existing content
    while (popup.firstChild) {
      popup.removeChild(popup.firstChild);
    }
    
    // Create header
    const header = document.createElement('div');
    header.className = 'wordtrace-header';
    header.style.display = 'flex';
    header.style.justifyContent = 'space-between';
    header.style.alignItems = 'flex-start';
    
    const wordInfo = document.createElement('div');
    
    const wordTitle = document.createElement('h3');
    wordTitle.textContent = word;
    wordInfo.appendChild(wordTitle);
    
    if (phonetic) {
      const phoneticElement = document.createElement('p');
      phoneticElement.className = 'phonetic';
      phoneticElement.textContent = phonetic;
      wordInfo.appendChild(phoneticElement);
    }
    
    // Always add audio button, even if no audio URL (will use Web Speech API as fallback)
    const audioBtn = document.createElement('button');
    audioBtn.className = 'audio-btn';
    audioBtn.setAttribute('data-word', word);
    audioBtn.setAttribute('data-audio', audio);
    audioBtn.textContent = '🔊';
    audioBtn.style.background = 'none';
    audioBtn.style.border = 'none';
    audioBtn.style.fontSize = '18px';
    audioBtn.style.cursor = 'pointer';
    audioBtn.style.padding = '4px';
    audioBtn.style.borderRadius = '4px';
    audioBtn.style.transition = 'background-color 0.2s';
    audioBtn.addEventListener('click', function() {
      const audioUrl = this.getAttribute('data-audio');
      const wordText = this.getAttribute('data-word');
      if (audioUrl) {
        console.log('Playing audio from URL:', audioUrl);
        playAudio(audioUrl);
      } else {
        console.log('Playing audio from Web Speech API for word:', wordText);
        playExampleAudio(wordText);
      }
    });
    
    header.appendChild(wordInfo);
    header.appendChild(audioBtn);
    
    // Create body
    const body = document.createElement('div');
    body.className = 'wordtrace-body';
    
    if (meanings.length > 0) {
      console.log('Adding meanings:', meanings.length);
      meanings.forEach((meaning, index) => {
        console.log(`Meaning ${index}:`, meaning);
        const meaningElement = document.createElement('div');
        meaningElement.className = 'meaning';
        
        if (meaning.partOfSpeech) {
          const partOfSpeech = document.createElement('p');
          partOfSpeech.className = 'part-of-speech';
          partOfSpeech.textContent = meaning.partOfSpeech;
          partOfSpeech.style.margin = '0 0 4px 0';
          partOfSpeech.style.fontSize = '12px';
          partOfSpeech.style.color = '#888';
          partOfSpeech.style.textTransform = 'capitalize';
          meaningElement.appendChild(partOfSpeech);
        }
        
        if (meaning.definitions && meaning.definitions[0]) {
          const definition = document.createElement('p');
          definition.className = 'definition';
          definition.textContent = meaning.definitions[0].definition;
          definition.style.margin = '0 0 4px 0';
          definition.style.color = '#333';
          meaningElement.appendChild(definition);
        }
        
        if (meaning.definitions && meaning.definitions[0]?.example) {
          const exampleContainer = document.createElement('div');
          exampleContainer.style.display = 'flex';
          exampleContainer.style.alignItems = 'center';
          exampleContainer.style.gap = '8px';
          
          const example = document.createElement('p');
          example.className = 'example';
          example.textContent = `"${meaning.definitions[0].example}"`;
          example.style.margin = '4px 0 0 0';
          example.style.color = '#666';
          example.style.fontStyle = 'italic';
          example.style.fontSize = '13px';
          example.style.flex = '1';
          
          // Add audio button for example
          const exampleAudioBtn = document.createElement('button');
          exampleAudioBtn.className = 'audio-btn';
          exampleAudioBtn.textContent = '🔊';
          exampleAudioBtn.style.background = 'none';
          exampleAudioBtn.style.border = 'none';
          exampleAudioBtn.style.fontSize = '14px';
          exampleAudioBtn.style.cursor = 'pointer';
          exampleAudioBtn.style.padding = '2px';
          exampleAudioBtn.style.borderRadius = '4px';
          exampleAudioBtn.style.transition = 'background-color 0.2s';
          exampleAudioBtn.setAttribute('data-example', meaning.definitions[0].example);
          exampleAudioBtn.addEventListener('click', function() {
            const exampleText = this.getAttribute('data-example');
            playExampleAudio(exampleText);
          });
          
          exampleContainer.appendChild(example);
          exampleContainer.appendChild(exampleAudioBtn);
          meaningElement.appendChild(exampleContainer);
        }
        
        body.appendChild(meaningElement);
      });
    } else {
      console.log('No meanings found');
      const noMeanings = document.createElement('p');
      noMeanings.textContent = 'No meanings found';
      body.appendChild(noMeanings);
    }
    
    // Append all elements to popup
    popup.appendChild(header);
    popup.appendChild(body);
    
    // Ensure popup has proper dimensions
    popup.style.width = '300px';
    popup.style.height = '200px';
    popup.style.display = 'block';
    popup.style.position = 'fixed';
    popup.style.zIndex = '999999';
    popup.style.backgroundColor = 'white';
    popup.style.border = '1px solid #eaeaea';
    popup.style.borderRadius = '8px';
    popup.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    popup.style.padding = '16px';
    popup.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif';
    popup.style.pointerEvents = 'auto'; // Ensure popup can receive events
    
    // Add click event listener to document to handle close button clicks
    document.addEventListener('click', function(e) {
      console.log('Document clicked, target:', e.target);
      // Check if click is on close button or within it
      if (e.target === closeBtn || e.target.closest('.close-btn')) {
        e.stopPropagation();
        e.preventDefault();
        console.log('Close button clicked via document listener');
        closePopup();
      }
    }, true); // Use capture phase
    
    // Add a backup method: close popup when Escape key is pressed
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        console.log('Escape key pressed, closing popup');
        closePopup();
      }
    });
    
    // Force reflow
    popup.offsetHeight;
    
    console.log('Popup content updated using DOM manipulation');
    console.log('Popup client rect after update:', popup.getBoundingClientRect());
    console.log('Popup offset after update:', { left: popup.offsetLeft, top: popup.offsetTop, width: popup.offsetWidth, height: popup.offsetHeight });
    console.log('Popup style after update:', window.getComputedStyle(popup));
    console.log('Popup updated with content');
  } catch (error) {
    console.error('Error in displayWordInfo:', error);
    displayError('Error displaying word information');
  }
}

// Display error message
function displayError(message) {
  const popup = document.getElementById('wordtrace-popup');
  if (!popup) return;
  
  // Clear existing content
  while (popup.firstChild) {
    popup.removeChild(popup.firstChild);
  }
  
  // Create header
  const header = document.createElement('div');
  header.className = 'wordtrace-header';
  
  const errorTitle = document.createElement('h3');
  errorTitle.textContent = 'Error';
  header.appendChild(errorTitle);
  
  // Create body
  const body = document.createElement('div');
  body.className = 'wordtrace-body';
  
  const errorMessage = document.createElement('p');
  errorMessage.textContent = message;
  body.appendChild(errorMessage);
  
  // Append all elements to popup
  popup.appendChild(header);
  popup.appendChild(body);
  
  // Ensure popup has proper dimensions
  popup.style.width = '300px';
  popup.style.height = '200px';
  popup.style.display = 'block';
  popup.style.position = 'fixed';
  popup.style.zIndex = '999999';
  
  // Force reflow
  popup.offsetHeight;
  
  console.log('Error message displayed:', message);
  console.log('Popup client rect:', popup.getBoundingClientRect());
}

// Play audio pronunciation
function playAudio(audioUrl) {
  if (audioUrl) {
    const audio = new Audio(audioUrl);
    audio.play().catch(err => console.error('Error playing audio:', err));
  }
}

// Play example sentence audio using Web Speech API
function playExampleAudio(text) {
  if (text && 'speechSynthesis' in window) {
    console.log('Playing example audio:', text);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;
    speechSynthesis.speak(utterance);
  } else {
    console.error('Web Speech API not supported or no text provided');
  }
}

// Close popup
function closePopup() {
  console.log('closePopup function called');
  const popup = document.getElementById('wordtrace-popup');
  if (popup) {
    console.log('Popup found, closing it');
    console.log('Popup current style:', window.getComputedStyle(popup));
    popup.style.display = 'none';
    console.log('Popup style after close:', window.getComputedStyle(popup));
  } else {
    console.error('Popup element not found in closePopup');
  }
}

// Close popup when clicking outside
document.addEventListener('click', function(e) {
  const popup = document.getElementById('wordtrace-popup');
  if (popup.style.display === 'block' && !popup.contains(e.target)) {
    closePopup();
  }
});

// Close popup when pressing Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closePopup();
  }
});