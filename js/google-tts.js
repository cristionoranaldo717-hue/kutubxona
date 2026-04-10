// Google Cloud Text-to-Speech Integration
// Bu fayl Google TTS API bilan ishlash uchun

class GoogleTTS {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.baseUrl = 'https://texttospeech.googleapis.com/v1/text:synthesize';
        this.audioCache = new Map();
    }
    
    // O'zbek tilida audio yaratish
    async synthesize(text, options = {}) {
        const cacheKey = `${text}_${JSON.stringify(options)}`;
        
        // Cache'dan tekshirish
        if (this.audioCache.has(cacheKey)) {
            return this.audioCache.get(cacheKey);
        }
        
        const requestBody = {
            input: { text: text },
            voice: {
                languageCode: options.languageCode || 'uz-UZ', // O'zbek tili
                name: options.voiceName || 'uz-UZ-Standard-A',
                ssmlGender: options.gender || 'FEMALE'
            },
            audioConfig: {
                audioEncoding: 'MP3',
                speakingRate: options.rate || 1.0,
                pitch: options.pitch || 0.0,
                volumeGainDb: options.volume || 0.0
            }
        };
        
        try {
            const response = await fetch(`${this.baseUrl}?key=${this.apiKey}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestBody)
            });
            
            if (!response.ok) {
                throw new Error('Google TTS API xatosi');
            }
            
            const data = await response.json();
            const audioContent = data.audioContent;
            
            // Cache'ga saqlash
            this.audioCache.set(cacheKey, audioContent);
            
            return audioContent;
        } catch (error) {
            console.error('Google TTS xatosi:', error);
            throw error;
        }
    }
    
    // Audio'ni ijro etish
    playAudio(audioContent) {
        const audio = new Audio('data:audio/mp3;base64,' + audioContent);
        return audio;
    }
}

// Offline TTS (brauzer ovozi) - fallback
class OfflineTTS {
    constructor() {
        this.synth = window.speechSynthesis;
        this.voices = [];
        this.loadVoices();
    }
    
    loadVoices() {
        this.voices = this.synth.getVoices();
        
        if (this.voices.length === 0) {
            setTimeout(() => this.loadVoices(), 100);
        }
    }
    
    // Eng yaxshi ovozni topish (Rus tili - O'zbek tiliga yaqin)
    getBestVoice() {
        // Rus tili ayol ovozi
        let voice = this.voices.find(v => 
            v.lang.includes('ru') && 
            (v.name.toLowerCase().includes('female') || 
             v.name.toLowerCase().includes('irina') ||
             v.name.toLowerCase().includes('elena'))
        );
        
        if (voice) return voice;
        
        // Rus tili (har qanday)
        voice = this.voices.find(v => v.lang.includes('ru'));
        if (voice) return voice;
        
        // Turk tili
        voice = this.voices.find(v => v.lang.includes('tr'));
        if (voice) return voice;
        
        // Default
        return this.voices[0];
    }
    
    speak(text, options = {}) {
        const utterance = new SpeechSynthesisUtterance(text);
        
        const voice = this.getBestVoice();
        if (voice) {
            utterance.voice = voice;
            utterance.lang = voice.lang;
        } else {
            utterance.lang = 'ru-RU';
        }
        
        utterance.rate = options.rate || 1.0;
        utterance.pitch = options.pitch || 1.1;
        utterance.volume = options.volume || 1.0;
        
        return new Promise((resolve, reject) => {
            utterance.onend = resolve;
            utterance.onerror = reject;
            this.synth.speak(utterance);
        });
    }
    
    stop() {
        this.synth.cancel();
    }
    
    pause() {
        this.synth.pause();
    }
    
    resume() {
        this.synth.resume();
    }
}

// Export
window.GoogleTTS = GoogleTTS;
window.OfflineTTS = OfflineTTS;
