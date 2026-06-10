// ========================================
// GIDPAM - CHAT PAGE SCRIPT
// ========================================

// Translations for chat page
const chatTranslations = {
    fr: {
        chat_status: "En ligne - Prêt à t'aider",
        welcome_title: "Bonjou! Koman ou ye?",
        welcome_subtitle: "Je suis GidPam, ton guide d'orientation. Comment puis-je t'aider aujourd'hui?",
        suggestion_1_title: "Explorer les filières",
        suggestion_1_desc: "Découvre les options d'études",
        suggestion_2_title: "Bourses et étranger",
        suggestion_2_desc: "Études internationales",
        suggestion_3_title: "Soutien émotionnel",
        suggestion_3_desc: "Parle de tes inquiétudes",
        suggestion_4_title: "Métiers d'avenir",
        suggestion_4_desc: "Carrières prometteuses",
        input_placeholder: "Écris ton message ici...",
        input_disclaimer: "GidPam est ton guide, mais n'hésite pas à parler aussi aux adultes de confiance autour de toi.",
        error_message: "Désolé, une erreur s'est produite. Réessaye dans un moment.",
        history_title: "Historique des conversations",
        history_empty: "Aucune conversation enregistrée",
        history_today: "Aujourd'hui",
        history_yesterday: "Hier",
        history_days_ago: "il y a {days} jours",
        history_new_chat: "Nouvelle conversation",
        history_delete: "Supprimer",
        history_load: "Charger",
        voice_listening: "Écoute en cours...",
        voice_start: "Cliquez pour parler",
        file_download: "Télécharger la conversation",
        voice_listening: "Écoute en cours...",
        voice_start: "Cliquez pour parler",
        file_download: "Télécharger la conversation"
    },
    en: {
        chat_status: "Online - Ready to help",
        welcome_title: "Hello! How are you?",
        welcome_subtitle: "I'm GidPam, your career guide. How can I help you today?",
        suggestion_1_title: "Explore fields",
        suggestion_1_desc: "Discover study options",
        suggestion_2_title: "Scholarships abroad",
        suggestion_2_desc: "International studies",
        suggestion_3_title: "Emotional support",
        suggestion_3_desc: "Talk about your concerns",
        suggestion_4_title: "Future careers",
        suggestion_4_desc: "Promising careers",
        input_placeholder: "Write your message here...",
        input_disclaimer: "GidPam is your guide, but don't hesitate to also talk to trusted adults around you.",
        error_message: "Sorry, an error occurred. Try again in a moment.",
        history_title: "Conversation History",
        history_empty: "No conversations saved",
        history_today: "Today",
        history_yesterday: "Yesterday",
        history_days_ago: "{days} days ago",
        history_new_chat: "New conversation",
        history_delete: "Delete",
        history_load: "Load",
        voice_listening: "Listening...",
        voice_start: "Click to speak",
        file_download: "Download conversation"
    },
    ht: {
        chat_status: "An liy - Prè pou ede w",
        welcome_title: "Bonjou! Koman ou ye?",
        welcome_subtitle: "Mwen se GidPam, gid oryantasyon ou. Kijan mwen ka ede w jodi a?",
        suggestion_1_title: "Eksplore domèn yo",
        suggestion_1_desc: "Dekouvri opsyon etid",
        suggestion_2_title: "Bous ak aletranje",
        suggestion_2_desc: "Etid entènasyonal",
        suggestion_3_title: "Sipò emosyonèl",
        suggestion_3_desc: "Pale de enkyetid ou",
        suggestion_4_title: "Metye lavni",
        suggestion_4_desc: "Karyè pwometan",
        input_placeholder: "Ekri mesaj ou la...",
        input_disclaimer: "GidPam se gid ou, men pa ezite pale tou ak granmoun ou fè konfyans.",
        error_message: "Eskize, yon erè rive. Eseye ankò nan yon ti moman.",
        history_title: "Istorik konvèsasyon yo",
        history_empty: "Pa gen konvèsasyon ki anrejistre",
        history_today: "Jodi a",
        history_yesterday: "Yè",
        history_days_ago: "{days} jou de sa",
        history_new_chat: "Nouvo konvèsasyon",
        history_delete: "Efase",
        history_load: "Chaje",
        voice_listening: "Ap koute...",
        voice_start: "Klike pou pale",
        file_download: "Telechaje konvèsasyon an"
    }
};

// DOM Elements
const chatForm = document.getElementById('chatForm');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');
const messagesContainer = document.getElementById('messagesContainer');
const messagesWrapper = document.getElementById('messagesWrapper');
const welcomeScreen = document.getElementById('welcomeScreen');
const typingIndicator = document.getElementById('typingIndicator');
const errorBanner = document.getElementById('errorBanner');

// State
let messages = [];
let isLoading = false;
let currentLang = localStorage.getItem('avniou_lang') || 'fr';
let currentConversationId = null;

// Conversation history management
function saveConversation() {
    if (messages.length === 0) return;
    
    const conversations = getConversations();
    const conversation = {
        id: currentConversationId || generateId(),
        messages: [...messages],
        language: currentLang,
        timestamp: Date.now(),
        title: generateConversationTitle()
    };
    
    conversations[conversation.id] = conversation;
    localStorage.setItem('avniou_conversations', JSON.stringify(conversations));
    currentConversationId = conversation.id;
}

function getConversations() {
    try {
        return JSON.parse(localStorage.getItem('avniou_conversations') || '{}');
    } catch {
        return {};
    }
}

function generateConversationTitle() {
    const firstUserMessage = messages.find(msg => msg.role === 'user');
    if (firstUserMessage) {
        const text = firstUserMessage.parts?.[0]?.text || firstUserMessage.content || '';
        return text.length > 50 ? text.substring(0, 50) + '...' : text;
    }
    return 'Nouvelle conversation';
}

function loadConversation(conversationId) {
    const conversations = getConversations();
    const conversation = conversations[conversationId];
    if (conversation) {
        messages = [...conversation.messages];
        currentLang = conversation.language;
        currentConversationId = conversationId;
        
        // Update UI
        messagesContainer.innerHTML = '';
        messagesWrapper.classList.add('active');
        welcomeScreen.classList.add('hidden');
        
        // Render messages
        messages.forEach(message => {
            renderMessage(message);
        });
        
        // Update language display
        updateLangDisplay(currentLang);
        applyTranslations(currentLang);
        
        scrollToBottom();
    }
}

function deleteConversation(conversationId) {
    const conversations = getConversations();
    delete conversations[conversationId];
    localStorage.setItem('avniou_conversations', JSON.stringify(conversations));
    
    if (currentConversationId === conversationId) {
        startNewConversation();
    }
}

function startNewConversation() {
    saveConversation(); // Save current if exists
    messages = [];
    currentConversationId = null;
    messagesContainer.innerHTML = '';
    messagesWrapper.classList.remove('active');
    welcomeScreen.classList.remove('hidden');
    errorBanner.classList.remove('active');
}

function formatConversationDate(timestamp) {
    const now = Date.now();
    const diff = now - timestamp;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return chatTranslations[currentLang]?.history_today || 'Today';
    if (days === 1) return chatTranslations[currentLang]?.history_yesterday || 'Yesterday';
    
    const template = chatTranslations[currentLang]?.history_days_ago || '{days} days ago';
    return template.replace('{days}', days);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    const languagePickerScreen = document.getElementById('languagePickerScreen');
    const hasSelectedLanguage = localStorage.getItem('avniou_lang_selected') === 'true';
    
    if (hasSelectedLanguage) {
        languagePickerScreen.style.display = 'none';
        document.getElementById('welcomeScreen').style.display = 'block';
        initChat();
    } else {
        languagePickerScreen.style.display = 'flex';
    }
});

// Initialize chat after language selection
function initChat() {
    applyTranslations(currentLang);
    updateLangDisplay(currentLang);
    initLanguageSelector();
    initTextarea();
    initVoiceRecognition();
    messageInput.focus();
}

// Start chat with language
window.startChatWithLanguage = (lang) => {
    currentLang = lang;
    localStorage.setItem('avniou_lang', lang);
    localStorage.setItem('avniou_lang_selected', 'true');
    
    document.getElementById('languagePickerScreen').style.display = 'none';
    document.getElementById('welcomeScreen').style.display = 'block';
    initChat();
};

// Apply translations
function applyTranslations(lang) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (chatTranslations[lang] && chatTranslations[lang][key]) {
            el.textContent = chatTranslations[lang][key];
        }
    });
    
    const placeholder = document.querySelector('[data-i18n-placeholder]');
    if (placeholder && chatTranslations[lang]) {
        placeholder.placeholder = chatTranslations[lang].input_placeholder;
    }
    
    document.documentElement.lang = lang === 'ht' ? 'ht' : (lang === 'en' ? 'en' : 'fr');
}

// Update language display
function updateLangDisplay(lang) {
    const currentLangEl = document.getElementById('chatCurrentLang');
    if (currentLangEl) currentLangEl.textContent = lang.toUpperCase();
    
    document.querySelectorAll('.lang-option').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });
}

// Set language
function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('avniou_lang', lang);
    applyTranslations(lang);
    updateLangDisplay(lang);
    document.querySelectorAll('.language-selector').forEach(el => el.classList.remove('open'));
}

// Language selector
function initLanguageSelector() {
    const langBtn = document.getElementById('chatLangBtn');
    const langSelector = langBtn?.closest('.language-selector');
    
    if (langBtn && langSelector) {
        langBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            langSelector.classList.toggle('open');
        });
    }
    
    document.querySelectorAll('.lang-option').forEach(btn => {
        btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
    });
    
    document.addEventListener('click', () => {
        document.querySelectorAll('.language-selector').forEach(el => el.classList.remove('open'));
    });
}

// Auto-resize textarea
function initTextarea() {
    messageInput.addEventListener('input', () => {
        messageInput.style.height = 'auto';
        messageInput.style.height = Math.min(messageInput.scrollHeight, 120) + 'px';
        sendButton.disabled = messageInput.value.trim() === '' || isLoading;
    });
}

// Generate unique ID
function generateId() {
    return 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// Form submission
chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = messageInput.value.trim();
    if (!text || isLoading) return;
    await sendMessage(text);
});

// Keyboard shortcut
messageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        chatForm.dispatchEvent(new Event('submit'));
    }
});

// Send suggestion
window.sendSuggestion = async (text) => {
    if (isLoading) return;
    await sendMessage(text);
};

// Clear chat
window.clearChat = () => {
    startNewConversation();
};

// Show history modal
window.showHistory = () => {
    const modal = document.createElement('div');
    modal.className = 'history-modal';
    modal.innerHTML = `
        <div class="history-modal-content">
            <div class="history-modal-header">
                <h3>${chatTranslations[currentLang]?.history_title || 'Conversation History'}</h3>
                <button onclick="this.closest('.history-modal').remove()" class="history-close-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M18 6L6 18M6 6l12 12"/>
                    </svg>
                </button>
            </div>
            <div class="history-list" id="historyList">
                ${renderHistoryList()}
            </div>
        </div>
    `;
    document.body.appendChild(modal);
};

// Render history list
function renderHistoryList() {
    const conversations = getConversations();
    const conversationIds = Object.keys(conversations).sort((a, b) => 
        conversations[b].timestamp - conversations[a].timestamp
    );
    
    if (conversationIds.length === 0) {
        return `<div class="history-empty">${chatTranslations[currentLang]?.history_empty || 'No conversations saved'}</div>`;
    }
    
    return conversationIds.map(id => {
        const conv = conversations[id];
        const date = formatConversationDate(conv.timestamp);
        return `
            <div class="history-item">
                <div class="history-item-content">
                    <div class="history-item-title">${conv.title}</div>
                    <div class="history-item-date">${date}</div>
                </div>
                <div class="history-item-actions">
                    <button onclick="loadConversation('${id}'); this.closest('.history-modal').remove()" class="history-load-btn">
                        ${chatTranslations[currentLang]?.history_load || 'Load'}
                    </button>
                    <button onclick="deleteConversation('${id}'); this.closest('.history-modal').remove(); showHistory()" class="history-delete-btn">
                        ${chatTranslations[currentLang]?.history_delete || 'Delete'}
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Hide error
window.hideError = () => {
    errorBanner.classList.remove('active');
};

// Main send message function
async function sendMessage(text) {
    // Hide welcome, show messages
    welcomeScreen.classList.add('hidden');
    messagesWrapper.classList.add('active');
    errorBanner.classList.remove('active');
    
    // Create user message
    const userMessage = {
        id: generateId(),
        role: 'user',
        parts: [{ type: 'text', text: text }]
    };
    
    messages.push(userMessage);
    renderMessage(userMessage);
    
    // Clear input
    messageInput.value = '';
    messageInput.style.height = 'auto';
    sendButton.disabled = true;
    
    // Show typing
    isLoading = true;
    typingIndicator.classList.add('active');
    scrollToBottom();
    
    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ messages, language: currentLang }),
        });
        
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        
        // Create assistant message
        const assistantMessage = {
            id: generateId(),
            role: 'assistant',
            parts: [{ type: 'text', text: '' }]
        };
        messages.push(assistantMessage);
        
        typingIndicator.classList.remove('active');
        
        const messageEl = renderMessage(assistantMessage);
        const contentEl = messageEl.querySelector('.message-content');
        
        // Stream response
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let fullText = '';
        
        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            
            const chunk = decoder.decode(value, { stream: true });
            const lines = chunk.split('\n');
            
            for (const line of lines) {
                const trimmed = line.trim();
                if (trimmed.startsWith('data:')) {
                    const data = trimmed.slice(5).trim();
                    if (data === '[DONE]') continue;
                    
                    try {
                        const parsed = JSON.parse(data);
                        if (parsed.type === 'text-delta' && parsed.delta) {
                            fullText += parsed.delta;
                            contentEl.innerHTML = formatMarkdown(fullText);
                            scrollToBottom();
                        }
                    } catch (e) {}
                }
            }
        }
        
        assistantMessage.parts[0].text = fullText;
        
        // Save conversation after each exchange
        saveConversation();
        
    } catch (error) {
        console.error('Error:', error);
        typingIndicator.classList.remove('active');
        errorBanner.classList.add('active');
        scrollToBottom();
    } finally {
        isLoading = false;
        sendButton.disabled = messageInput.value.trim() === '';
    }
}

// Render message
function renderMessage(message) {
    const div = document.createElement('div');
    div.className = `message ${message.role}`;
    div.id = message.id;
    
    const text = message.parts.find(p => p.type === 'text')?.text || '';
    
    const avatarIcon = message.role === 'user' 
        ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
           </svg>`
        : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
            <path d="M6 12v5c3 3 9 3 12 0v-5"/>
           </svg>`;
    
    div.innerHTML = `
        <div class="message-avatar">${avatarIcon}</div>
        <div class="message-content">${formatMarkdown(text)}</div>
    `;
    
    messagesContainer.appendChild(div);
    scrollToBottom();
    return div;
}

// Format markdown (sans afficher les #)
function formatMarkdown(text) {
    if (!text) return '';
    
    let formatted = text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    
    // Supprimer les # des titres mais garder le texte
    formatted = formatted.replace(/^#{1,6}\s+(.+)$/gm, '<strong>$1</strong>');
    // Supprimer les tirets horizontaux
    formatted = formatted.replace(/^---+$/gm, '');
    
    formatted = formatted.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    formatted = formatted.replace(/\*(.*?)\*/g, '<em>$1</em>');
    formatted = formatted.replace(/`([^`]+)`/g, '<code>$1</code>');
    formatted = formatted.replace(/^[-*] (.+)$/gm, '<li>$1</li>');
    formatted = formatted.replace(/(<li>.*<\/li>\n?)+/g, '<ul>$&</ul>');
    formatted = formatted.replace(/^\d+\. (.+)$/gm, '<li>$1</li>');
    formatted = formatted.replace(/\n\n/g, '</p><p>');
    formatted = formatted.replace(/\n/g, '<br>');
    formatted = '<p>' + formatted + '</p>';
    formatted = formatted.replace(/<p><\/p>/g, '');
    
    return formatted;
}

// Scroll to bottom
function scrollToBottom() {
    const container = document.querySelector('.chat-container');
    if (container) {
        container.scrollTop = container.scrollHeight;
    }
}

// ========================================
// VOICE FEATURES
// ========================================

// Voice recognition
let recognition = null;
let isListening = false;

// Initialize voice recognition
function initVoiceRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = currentLang === 'fr' ? 'fr-FR' : currentLang === 'en' ? 'en-US' : 'ht-HT';
        
        recognition.onstart = () => {
            isListening = true;
            updateVoiceButton();
        };
        
        recognition.onend = () => {
            isListening = false;
            updateVoiceButton();
        };
        
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            messageInput.value = transcript;
            messageInput.style.height = 'auto';
            messageInput.style.height = Math.min(messageInput.scrollHeight, 120) + 'px';
            sendButton.disabled = false;
        };
        
        recognition.onerror = (event) => {
            console.error('Voice recognition error:', event.error);
            isListening = false;
            updateVoiceButton();
        };
    }
}

// Toggle voice recognition
function toggleVoiceRecognition() {
    if (!recognition) {
        initVoiceRecognition();
    }
    
    if (isListening) {
        recognition.stop();
    } else {
        recognition.start();
    }
}

// Update voice button appearance
function updateVoiceButton() {
    const voiceBtn = document.getElementById('voiceButton');
    if (voiceBtn) {
        voiceBtn.classList.toggle('listening', isListening);
    }
}

// ========================================
// FILE GENERATION FEATURES
// ========================================

// Generate conversation file
function generateConversationFile(format = 'txt') {
    if (messages.length === 0) return;
    
    const conversation = messages.map(msg => {
        const role = msg.role === 'user' ? 'Vous' : 'GidPam';
        const text = msg.parts?.[0]?.text || msg.content || '';
        return `${role}: ${text}`;
    }).join('\n\n');
    
    const timestamp = new Date().toLocaleString();
    const filename = `conversation-gidpam-${Date.now()}`;
    
    if (format === 'txt') {
        const blob = new Blob([`Conversation avec GidPam\nDate: ${timestamp}\n\n${conversation}`], { type: 'text/plain' });
        downloadFile(blob, `${filename}.txt`);
    } else if (format === 'pdf') {
        const pdfBlob = createSimplePdf(`Conversation avec GidPam
Date: ${timestamp}

${conversation}`);
        downloadFile(pdfBlob, `${filename}.pdf`);
    }
}

// Create a simple PDF document with plain text
function createSimplePdf(text) {
    const escapePdf = (value) => value.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
    const lines = text.split('\n').map(line => escapePdf(line));
    const content = [
        'BT',
        '/F1 12 Tf',
        '50 740 Td',
        ...lines.map((line, index) => index === 0 ? `(${line}) Tj` : `T* (${line}) Tj`),
        'ET'
    ].join('\n');
    const streamLength = content.length;

    const objects = [
        '%PDF-1.4\n',
        '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
        '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
        '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
        `4 0 obj\n<< /Length ${streamLength} >>\nstream\n${content}\nendstream\nendobj\n`,
        '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n'
    ];

    let offset = 0;
    const offsets = objects.map(obj => {
        const pos = offset;
        offset += obj.length;
        return pos;
    });

    const xrefLines = ['xref\n0 6\n0000000000 65535 f \n'];
    offsets.forEach(pos => {
        xrefLines.push(pos.toString().padStart(10, '0') + ' 00000 n \n');
    });
    const xref = xrefLines.join('');
    const trailer = `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${offset}\n%%EOF`;
    const pdfContent = objects.join('') + xref + trailer;
    return new Blob([pdfContent], { type: 'application/pdf' });
}

// Download file helper
function downloadFile(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Show file generation options
function showFileOptions() {
    const modal = document.createElement('div');
    modal.className = 'file-modal';
    modal.innerHTML = `
        <div class="file-modal-content">
            <div class="file-modal-header">
                <h3>Télécharger la conversation</h3>
                <button onclick="this.closest('.file-modal').remove()" class="file-close-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M18 6L6 18M6 6l12 12"/>
                    </svg>
                </button>
            </div>
            <div class="file-options">
                <button onclick="generateConversationFile('txt'); this.closest('.file-modal').remove()" class="file-option">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                        <polyline points="14,2 14,8 20,8"/>
                    </svg>
                    <div>
                        <strong>Fichier texte (.txt)</strong>
                        <small>Format simple et lisible</small>
                    </div>
                </button>
                <button onclick="generateConversationFile('pdf'); this.closest('.file-modal').remove()" class="file-option">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                        <polyline points="14,2 14,8 20,8"/>
                    </svg>
                    <div>
                        <strong>Fichier PDF (.pdf)</strong>
                        <small>Document téléchargeable</small>
                    </div>
                </button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}
