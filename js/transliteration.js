const Transliteration = {
    /**
     * Enable transliteration on an input field
     * @param {string} inputId - The ID of the input element
     */
    enable: function (inputId) {
        const input = document.getElementById(inputId);
        if (!input) return;

        let isTransliterating = false;

        input.addEventListener('keydown', async function (e) {
            // Check for Space key (32)
            if (e.keyCode === 32 && !isTransliterating) {
                const cursorPosition = input.selectionStart;
                const value = input.value;

                // Get text up to cursor
                const leftPart = value.substring(0, cursorPosition);

                // Regex to find the last English word segment immediately before cursor
                // match returns [fullMatch, group1, index, input]
                // We look for [a-zA-Z] chars at the end of the string
                const match = leftPart.match(/([a-zA-Z]+)$/);

                if (match) {
                    const lastWord = match[1];
                    const wordStart = match.index;

                    e.preventDefault(); // Prevent the space
                    isTransliterating = true;

                    try {
                        const marathiWord = await Transliteration.fetchTransliteration(lastWord);

                        // Construct new text: text_before_word + marathi_word + space + text_after_cursor
                        const prefix = leftPart.substring(0, wordStart);
                        const suffix = value.substring(cursorPosition);

                        const newText = prefix + marathiWord + " " + suffix;

                        input.value = newText;

                        // Set cursor after the inserted word and space
                        const newCursorPos = prefix.length + marathiWord.length + 1;
                        input.setSelectionRange(newCursorPos, newCursorPos);
                    } catch (err) {
                        // Fallback: just insert the space
                        input.value = value.substring(0, cursorPosition) + " " + value.substring(cursorPosition);
                        input.setSelectionRange(cursorPosition + 1, cursorPosition + 1);
                        console.error("Transliteration failed", err);
                    } finally {
                        isTransliterating = false;
                    }
                }
            }
        });
    },

    /**
     * Fetch transliteration from Google Input Tools API, with fallback to Translate API
     * @param {string} word - The word to transliterate
     * @returns {Promise<string>} - The transliterated word
     */
    fetchTransliteration: async function (word) {
        // Primary: Input Tools (Transliteration)
        const urlInputTools = `https://inputtools.google.com/request?text=${encodeURIComponent(word)}&itc=mr-t-i0-und&num=1&cp=0&cs=1&ie=utf-8&oe=utf-8`;

        // Fallback: Google Translate (often works for names/proper nouns)
        const urlTranslate = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=mr&dt=t&q=${encodeURIComponent(word)}`;

        try {
            // Try Input Tools
            const response = await fetch(urlInputTools);
            if (response.ok) {
                const data = await response.json();
                if (data[0] === 'SUCCESS' && data[1] && data[1][0] && data[1][0][1] && data[1][0][1][0]) {
                    return data[1][0][1][0];
                }
            }
            throw new Error('Input Tools failed');
        } catch (e) {
            console.warn('Primary transliteration failed, trying fallback...');
            try {
                // Try Translate API
                const response = await fetch(urlTranslate);
                if (response.ok) {
                    const data = await response.json();
                    if (data && data[0] && data[0][0] && data[0][0][0]) {
                        return data[0][0][0];
                    }
                }
            } catch (err) {
                console.error('All transliteration attempts failed', err);
            }
        }
        return word;
    }
};
