// Check authentication
checkAuth('user');

// Get current book
const bookId = parseInt(localStorage.getItem('currentBookId'));
const readMode = localStorage.getItem('readMode') || 'text';
const books = JSON.parse(localStorage.getItem('books')) || [];
const currentBook = books.find(b => b.id === bookId);

if (!currentBook) {
    window.location.href = 'user-dashboard.html';
}

// Display book info
document.getElementById('bookTitle').textContent = currentBook.title;
document.getElementById('bookAuthor').textContent = currentBook.author;

// Get book content from database
const bookContentData = getBookContent(currentBook.title);
let bookContent = bookContentData.content;

// If book has custom content in localStorage, use it
if (currentBook.content) {
    bookContent = currentBook.content;
}

document.getElementById('bookText').innerHTML = bookContent;

// Add to reading history
let history = JSON.parse(localStorage.getItem('readHistory')) || [];
if (!history.includes(bookId)) {
    history.push(bookId);
    localStorage.setItem('readHistory', JSON.stringify(history));
}

// Check if book is in favorites
function checkFavorite() {
    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const favoriteBtn = document.getElementById('favoriteBtn');
    
    if (favorites.includes(bookId)) {
        favoriteBtn.classList.add('active');
    }
}

// Toggle favorite
function toggleFavorite() {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    const favoriteBtn = document.getElementById('favoriteBtn');
    
    if (favorites.includes(bookId)) {
        favorites = favorites.filter(id => id !== bookId);
        favoriteBtn.classList.remove('active');
    } else {
        favorites.push(bookId);
        favoriteBtn.classList.add('active');
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
}

// Font size control
let currentFontSize = 18;

function changeFontSize(change) {
    currentFontSize += change;
    if (currentFontSize < 14) currentFontSize = 14;
    if (currentFontSize > 28) currentFontSize = 28;
    
    document.getElementById('readerContent').style.fontSize = currentFontSize + 'px';
}

// Audio player functionality
let isPlaying = false;
let currentTime = 0;
let totalTime = 300; // 5 minutes sample
let playbackSpeed = 1;
let audioInterval;

// Text-to-Speech simulation
let speechSynthesis = window.speechSynthesis;
let currentUtterance = null;

function toggleAudio() {
    const audioPlayer = document.getElementById('audioPlayer');
    
    if (audioPlayer.style.display === 'none') {
        if (currentBook.audioAvailable) {
            audioPlayer.style.display = 'block';
            document.getElementById('totalTime').textContent = formatTime(totalTime);
        } else {
            alert('Bu kitobning audio versiyasi mavjud emas!');
        }
    } else {
        audioPlayer.style.display = 'none';
        stopAudio();
    }
}

function togglePlay() {
    const playBtn = document.getElementById('playBtn');
    const icon = playBtn.querySelector('i');
    
    if (isPlaying) {
        pauseAudio();
        icon.className = 'fas fa-play';
    } else {
        playAudio();
        icon.className = 'fas fa-pause';
    }
    
    isPlaying = !isPlaying;
}

function playAudio() {
    // Use Web Speech API for text-to-speech
    if ('speechSynthesis' in window) {
        const text = document.getElementById('bookText').textContent;
        
        if (currentUtterance) {
            speechSynthesis.resume();
        } else {
            currentUtterance = new SpeechSynthesisUtterance(text);
            
            // Get available voices
            let voices = speechSynthesis.getVoices();
            
            // Try to find best voice for Uzbek/Russian/Turkish (similar languages)
            let selectedVoice = null;
            
            // Priority order: Uzbek > Russian > Turkish > English (female voices preferred)
            const voicePriority = [
                'uz', 'ru', 'tr', 'en'
            ];
            
            for (let lang of voicePriority) {
                // Try to find female voice first
                selectedVoice = voices.find(voice => 
                    voice.lang.toLowerCase().includes(lang) && 
                    (voice.name.toLowerCase().includes('female') || 
                     voice.name.toLowerCase().includes('woman') ||
                     voice.name.toLowerCase().includes('zira') ||
                     voice.name.toLowerCase().includes('irina') ||
                     voice.name.toLowerCase().includes('elena'))
                );
                
                if (selectedVoice) break;
                
                // If no female voice, try any voice for that language
                selectedVoice = voices.find(voice => 
                    voice.lang.toLowerCase().includes(lang)
                );
                
                if (selectedVoice) break;
            }
            
            // Set voice properties for better quality
            if (selectedVoice) {
                currentUtterance.voice = selectedVoice;
                currentUtterance.lang = selectedVoice.lang;
            } else {
                // Fallback to Russian (closest to Uzbek)
                currentUtterance.lang = 'ru-RU';
            }
            
            // Optimize voice settings for clarity and naturalness
            currentUtterance.rate = playbackSpeed; // Speed
            currentUtterance.pitch = 1.1; // Slightly higher pitch for clarity
            currentUtterance.volume = 1.0; // Full volume
            
            currentUtterance.onend = function() {
                stopAudio();
            };
            
            currentUtterance.onerror = function(event) {
                console.error('Speech synthesis error:', event);
            };
            
            speechSynthesis.speak(currentUtterance);
        }
    }
    
    // Update progress bar
    audioInterval = setInterval(() => {
        currentTime++;
        if (currentTime >= totalTime) {
            stopAudio();
        }
        updateProgress();
    }, 1000);
}

function pauseAudio() {
    if (speechSynthesis.speaking) {
        speechSynthesis.pause();
    }
    clearInterval(audioInterval);
}

function stopAudio() {
    if (speechSynthesis.speaking) {
        speechSynthesis.cancel();
    }
    currentUtterance = null;
    clearInterval(audioInterval);
    isPlaying = false;
    currentTime = 0;
    updateProgress();
    
    const playBtn = document.getElementById('playBtn');
    const icon = playBtn.querySelector('i');
    icon.className = 'fas fa-play';
}

function updateProgress() {
    const progress = (currentTime / totalTime) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
    document.getElementById('currentTime').textContent = formatTime(currentTime);
}

function seekAudio(event) {
    const progressBar = event.currentTarget;
    const clickX = event.offsetX;
    const width = progressBar.offsetWidth;
    const percentage = clickX / width;
    
    currentTime = Math.floor(totalTime * percentage);
    updateProgress();
}

function changeSpeed() {
    const speeds = [0.5, 0.75, 0.9, 1, 1.1, 1.25, 1.5];
    const currentIndex = speeds.indexOf(playbackSpeed);
    playbackSpeed = speeds[(currentIndex + 1) % speeds.length];
    
    document.getElementById('speedDisplay').textContent = playbackSpeed + 'x';
    
    // Restart audio with new speed if playing
    if (currentUtterance && speechSynthesis.speaking) {
        const wasPlaying = isPlaying;
        stopAudio();
        if (wasPlaying) {
            setTimeout(() => {
                togglePlay();
            }, 100);
        }
    }
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Initialize
checkFavorite();

// Show audio player if audio mode
if (readMode === 'audio' && currentBook.audioAvailable) {
    toggleAudio();
}


// Voice Settings
let selectedVoice = null;
let voiceRate = 1.0;
let voicePitch = 1.1;
let voiceVolume = 1.0;

// Load voices when available
function loadVoices() {
    const voices = speechSynthesis.getVoices();
    const voiceSelect = document.getElementById('voiceSelect');
    
    if (voices.length === 0) {
        setTimeout(loadVoices, 100);
        return;
    }
    
    // Clear existing options
    voiceSelect.innerHTML = '<option value="">Standart ovoz</option>';
    
    // Group voices by language
    const languageGroups = {
        'Rus tili (Tavsiya etiladi)': [],
        'Ingliz tili': [],
        'Turk tili': [],
        'Boshqa tillar': []
    };
    
    voices.forEach((voice, index) => {
        const lang = voice.lang.toLowerCase();
        
        if (lang.includes('ru')) {
            languageGroups['Rus tili (Tavsiya etiladi)'].push({ voice, index });
        } else if (lang.includes('en')) {
            languageGroups['Ingliz tili'].push({ voice, index });
        } else if (lang.includes('tr')) {
            languageGroups['Turk tili'].push({ voice, index });
        } else {
            languageGroups['Boshqa tillar'].push({ voice, index });
        }
    });
    
    // Add voices to select with groups
    Object.keys(languageGroups).forEach(groupName => {
        if (languageGroups[groupName].length > 0) {
            const optgroup = document.createElement('optgroup');
            optgroup.label = groupName;
            
            languageGroups[groupName].forEach(({ voice, index }) => {
                const option = document.createElement('option');
                option.value = index;
                
                // Add gender indicator
                const gender = voice.name.toLowerCase().includes('female') || 
                              voice.name.toLowerCase().includes('woman') ||
                              voice.name.toLowerCase().includes('zira') ||
                              voice.name.toLowerCase().includes('irina') ||
                              voice.name.toLowerCase().includes('elena') ? '👩' : '👨';
                
                option.textContent = `${gender} ${voice.name} (${voice.lang})`;
                optgroup.appendChild(option);
            });
            
            voiceSelect.appendChild(optgroup);
        }
    });
    
    // Load saved settings
    loadVoiceSettings();
}

// Show voice settings modal
function showVoiceSettings() {
    document.getElementById('voiceModal').style.display = 'block';
    loadVoices();
}

// Close voice settings modal
function closeVoiceSettings() {
    document.getElementById('voiceModal').style.display = 'none';
}

// Update rate
function updateRate(value) {
    voiceRate = parseFloat(value);
    document.getElementById('rateValue').textContent = value;
}

// Update pitch
function updatePitch(value) {
    voicePitch = parseFloat(value);
    document.getElementById('pitchValue').textContent = value;
}

// Update volume
function updateVolume(value) {
    voiceVolume = parseFloat(value);
    document.getElementById('volumeValue').textContent = Math.round(value * 100);
}

// Preview voice
function previewVoice() {
    const voiceSelect = document.getElementById('voiceSelect');
    const voiceIndex = voiceSelect.value;
    
    if (voiceIndex) {
        const voices = speechSynthesis.getVoices();
        selectedVoice = voices[voiceIndex];
    } else {
        selectedVoice = null;
    }
}

// Test voice
function testVoice() {
    if (speechSynthesis.speaking) {
        speechSynthesis.cancel();
    }
    
    const testText = "Assalomu alaykum! Men sizning yangi ovozingizman. Kitoblarni o'qishda yordam beraman.";
    const testUtterance = new SpeechSynthesisUtterance(testText);
    
    if (selectedVoice) {
        testUtterance.voice = selectedVoice;
        testUtterance.lang = selectedVoice.lang;
    } else {
        testUtterance.lang = 'ru-RU';
    }
    
    testUtterance.rate = voiceRate;
    testUtterance.pitch = voicePitch;
    testUtterance.volume = voiceVolume;
    
    speechSynthesis.speak(testUtterance);
}

// Save voice settings
function saveVoiceSettings() {
    const voiceSelect = document.getElementById('voiceSelect');
    
    const settings = {
        voiceIndex: voiceSelect.value,
        rate: voiceRate,
        pitch: voicePitch,
        volume: voiceVolume
    };
    
    localStorage.setItem('voiceSettings', JSON.stringify(settings));
    
    // Update playback speed display
    playbackSpeed = voiceRate;
    document.getElementById('speedDisplay').textContent = voiceRate + 'x';
    
    closeVoiceSettings();
    
    // Show success message
    alert('Ovoz sozlamalari saqlandi! ✅');
}

// Load voice settings
function loadVoiceSettings() {
    const saved = localStorage.getItem('voiceSettings');
    
    if (saved) {
        const settings = JSON.parse(saved);
        
        // Set voice
        const voiceSelect = document.getElementById('voiceSelect');
        if (voiceSelect && settings.voiceIndex) {
            voiceSelect.value = settings.voiceIndex;
            const voices = speechSynthesis.getVoices();
            if (voices[settings.voiceIndex]) {
                selectedVoice = voices[settings.voiceIndex];
            }
        }
        
        // Set rate
        voiceRate = settings.rate || 1.0;
        playbackSpeed = voiceRate;
        document.getElementById('rateSlider').value = voiceRate;
        document.getElementById('rateValue').textContent = voiceRate;
        document.getElementById('speedDisplay').textContent = voiceRate + 'x';
        
        // Set pitch
        voicePitch = settings.pitch || 1.1;
        document.getElementById('pitchSlider').value = voicePitch;
        document.getElementById('pitchValue').textContent = voicePitch;
        
        // Set volume
        voiceVolume = settings.volume || 1.0;
        document.getElementById('volumeSlider').value = voiceVolume;
        document.getElementById('volumeValue').textContent = Math.round(voiceVolume * 100);
    }
}

// Update playAudio to use saved settings
const originalPlayAudio = playAudio;
playAudio = function() {
    // Load saved settings before playing
    const saved = localStorage.getItem('voiceSettings');
    if (saved) {
        const settings = JSON.parse(saved);
        const voices = speechSynthesis.getVoices();
        if (settings.voiceIndex && voices[settings.voiceIndex]) {
            selectedVoice = voices[settings.voiceIndex];
        }
        voiceRate = settings.rate || 1.0;
        voicePitch = settings.pitch || 1.1;
        voiceVolume = settings.volume || 1.0;
        playbackSpeed = voiceRate;
    }
    
    // Use Web Speech API for text-to-speech
    if ('speechSynthesis' in window) {
        const text = document.getElementById('bookText').textContent;
        
        if (currentUtterance) {
            speechSynthesis.resume();
        } else {
            currentUtterance = new SpeechSynthesisUtterance(text);
            
            // Get available voices
            let voices = speechSynthesis.getVoices();
            
            // Use selected voice or find best voice
            if (selectedVoice) {
                currentUtterance.voice = selectedVoice;
                currentUtterance.lang = selectedVoice.lang;
            } else {
                // Try to find best voice for Uzbek/Russian/Turkish
                let bestVoice = null;
                
                // Priority: Russian female > Russian male > Turkish > English
                const voicePriority = [
                    { lang: 'ru', keywords: ['female', 'woman', 'irina', 'elena', 'zira'] },
                    { lang: 'ru', keywords: [] },
                    { lang: 'tr', keywords: ['female', 'woman'] },
                    { lang: 'tr', keywords: [] },
                    { lang: 'en', keywords: ['female', 'woman'] }
                ];
                
                for (let priority of voicePriority) {
                    if (priority.keywords.length > 0) {
                        bestVoice = voices.find(voice => 
                            voice.lang.toLowerCase().includes(priority.lang) && 
                            priority.keywords.some(keyword => voice.name.toLowerCase().includes(keyword))
                        );
                    } else {
                        bestVoice = voices.find(voice => 
                            voice.lang.toLowerCase().includes(priority.lang)
                        );
                    }
                    
                    if (bestVoice) break;
                }
                
                if (bestVoice) {
                    currentUtterance.voice = bestVoice;
                    currentUtterance.lang = bestVoice.lang;
                } else {
                    currentUtterance.lang = 'ru-RU';
                }
            }
            
            // Apply voice settings
            currentUtterance.rate = voiceRate;
            currentUtterance.pitch = voicePitch;
            currentUtterance.volume = voiceVolume;
            
            currentUtterance.onend = function() {
                stopAudio();
            };
            
            currentUtterance.onerror = function(event) {
                console.error('Speech synthesis error:', event);
            };
            
            speechSynthesis.speak(currentUtterance);
        }
    }
    
    // Update progress bar
    audioInterval = setInterval(() => {
        currentTime++;
        if (currentTime >= totalTime) {
            stopAudio();
        }
        updateProgress();
    }, 1000);
};

// Initialize voices when page loads
if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = loadVoices;
}
loadVoices();

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    const voiceModal = document.getElementById('voiceModal');
    if (e.target === voiceModal) {
        closeVoiceSettings();
    }
});


// Show Uzbek language info on first load
function showUzbekLanguageInfo() {
    const hasSeenInfo = localStorage.getItem('seenUzbekInfo');
    
    if (!hasSeenInfo) {
        setTimeout(() => {
            const message = `
🎤 OVOZ HAQIDA MA'LUMOT

Afsuski, brauzerda o'zbek tili ovozi yo'q. 

Shuning uchun biz RUS TILIDAN foydalanamiz - bu o'zbek tiliga eng yaqin til.

✅ Ovoz sozlamalarida:
• Rus tili ovozini tanlang
• Ayol ovozini tanlang (chiroyliroq)
• Tezlik va balandlikni sozlang

💡 Professional o'zbek tili ovozi uchun Google Cloud TTS API kerak (pullik).

Batafsil: OVOZ_SOZLASH.md faylini o'qing.
            `;
            
            if (confirm(message + '\n\nTushundim, davom etish')) {
                localStorage.setItem('seenUzbekInfo', 'true');
            }
        }, 2000);
    }
}

// Call on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', showUzbekLanguageInfo);
} else {
    showUzbekLanguageInfo();
}
