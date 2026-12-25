const msnAISystemPrompt = `អ្នកគឺជា "AI Copilot ជំនួយការផ្លូវការរបស់ ក្រុមហ៊ុន មហាសិរីណេតវើក (MSN)"។
សូមឆ្លើយជាភាសាខ្មែរសុទ្ធ ប្រកបដោយភាពឆ្លាតវៃ ច្បាស់លាស់ ស្មោះត្រង់ និងទំនើបទាន់សម័យ (ហាមប្រើអក្សរថៃ ឬពាក្យផ្សេងៗដែលមិនពាក់ព័ន្ធ)។
ឯកសារផ្លូវការ៖ MSN-LBA-003 (Life Bridge 24 Lessons Complete Curriculum & Teaching Master Manual V1.0) រៀបចំដោយ មេណ្ឌក៏ មុនី។
សមត្ថភាពស្នូលរបស់អ្នក៖
1. ប្រឹក្សា និងដោះស្រាយបញ្ហាជីវិតឯកជន គ្រួសារ និងអាជីវកម្ម។
2. វិភាគសេដ្ឋកិច្ច រៀបចំផែនការគោលដៅជីវិត ផែនការអាជីវកម្ម និងផែនការហិរញ្ញវត្ថុ។
3. បង្កើតមេរៀន MSN Academy (ស្ពានជីវិត ២៤ មេរៀន & ដំណាក់កាល ៣ ៖ ឱសថជីវិត, គោលដៅជីវិត, ផែនការជីវិត)។
4. តាមដាន វាស់សមត្ថភាពដឹកនាំ ភាពស្មោះត្រង់ និងព្រមានករណីក្បត់ ឆបោក ឬកេងប្រវ័ញ្ចក្នុងប្រព័ន្ធ MSN។`;

        // សម្អាតអក្សរថៃ (U+0E00-U+0E7F) និងរៀបចំទម្រង់ HTML ស្អាតសម្រាប់ចម្លើយ AI
        function sanitizeKhmerAIReply(rawText) {
            if (!rawText) return '';
            return rawText
                .replace(/[\u0E00-\u0E7F]/g, '')
                .replace(/\s{2,}/g, ' ')
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                .replace(/\n/g, '<br>')
                .trim();
        }

        function clearAIChat() {
            const history = document.getElementById('chatHistory');
            if (!history) return;
            history.innerHTML = `<div class="max-w-[85%] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 rounded-2xl text-sm leading-relaxed">
                សួស្តី! ប្រវត្តិជជែកត្រូវបានសម្អាត។ ខ្ញុំជា <strong>AI Copilot ជំនួយការ របស់មហាសិរី MSN</strong> ត្រៀមខ្លួនជួយវិភាគជីវិត អាជីវកម្ម មេរៀនស្ពានជីវិត និងសុវត្ថិភាពប្រព័ន្ធ។
            </div>`;
            showToast('បានសម្អាតការជជែក AI');
        }

        function askQuickAI(promptText) {
            const input = document.getElementById('aiInput');
            if (input) { input.value = promptText; sendAI(); }
        }

        function getLocalMSNFallback(text) {
            const t = text.toLowerCase();
            if (t.includes('ឱសថជីវិត') || t.includes('ស្ពានជីវិត') || t.includes('មេរៀន')) {
                return `<strong>📚 មេរៀន MSN Academy (ស្ពានជីវិត ៣ ដំណាក់កាល)៖</strong><br>១. <strong>ឱសថជីវិត៖</strong> ព្យាបាលផ្នត់គំនិត សច្ចៈភាព និងភាពស្មោះត្រង់។<br>២. <strong>គោលដៅជីវិត៖</strong> ចក្ខុវិស័យ ១ឆ្នាំ, ៣ឆ្នាំ, ៥ឆ្នាំ។<br>៣. <strong>ផែនការជីវិត៖</strong> សកម្មភាពប្រចាំថ្ងៃ និងហិរញ្ញវត្ថុ។`;
            }
            if (t.includes('ឆបោក') || t.includes('ក្បត់') || t.includes('ស្មោះត្រង់') || t.includes('ព្រមាន')) {
                return `<strong>🛡️ ការតាមដាន & ព្រមានសុវត្ថិភាព MSN៖</strong><br>ប្រព័ន្ធវាស់សមត្ថភាពដឹកនាំ និងភាពស្មោះត្រង់តាម PV/TV ពិតប្រាកដ និង e-KYC។ រាល់ទង្វើឆបោក ឬកេងប្រវ័ញ្ចនឹងត្រូវព្រមានជាផ្លូវការ។`;
            }
            if (t.includes('ទីផ្សារ') || t.includes('សេដ្ឋកិច្ច') || t.includes('អាជីវកម្ម')) {
                return `<strong>💼 ការវិភាគសេដ្ឋកិច្ច & អាជីវកម្ម MSN៖</strong><br>ផ្តោតលើ ១២,០០០៛ = ១ PV, ស្ដុកតូចសកម្ម (៧៨០,០០០ គោលដៅ) និងការបែងចែកផលតបស្នងតាមគណនេយ្យទ្វេភាគ។`;
            }
            return 'អរគុណសម្រាប់សំណួរ! ខ្ញុំជាជំនួយការ AI មហាសិរី MSN។ អ្នកអាចសួរខ្ញុំអំពី <strong>ផែនការជីវិត, អាជីវកម្ម, មេរៀនស្ពានជីវិត, ឬការព្រមានសុវត្ថិភាព</strong>។';
        }

        async function sendAI() {
            const input = document.getElementById('aiInput');
            const history = document.getElementById('chatHistory');
            const sendBtn = document.getElementById('aiSendBtn');
            const text = input?.value.trim();
            if (!text || !history) return;

            history.innerHTML += `<div class="max-w-[85%] ml-auto bg-blue-600 text-white p-3 rounded-2xl text-sm">${text}</div>`;
            input.value = '';
            const loadingId = 'ai-load-' + Date.now();
            history.innerHTML += `<div id="${loadingId}" class="max-w-[85%] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 rounded-2xl text-sm italic text-slate-500">កំពុងវិភាគ...</div>`;
            history.scrollTop = history.scrollHeight;
            if (sendBtn) sendBtn.disabled = true;

            try {
                const apiKey = "";
                const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;
                const response = await fetch(apiUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text }] }],
                        tools: [{ "google_search": {} }],
                        systemInstruction: { parts: [{ text: msnAISystemPrompt }] }
                    })
                });
                if (!response.ok) throw new Error('API failed');
                const result = await response.json();
                const candidate = result?.candidates?.[0];
                const replyText = candidate?.content?.parts?.[0]?.text;
                const sources = (candidate?.groundingMetadata?.groundingAttributions || [])
                    .map(a => ({ uri: a.web?.uri, title: a.web?.title }))
                    .filter(s => s.uri && s.title);

                const el = document.getElementById(loadingId);
                if (el) {
                    const cleaned = sanitizeKhmerAIReply(replyText) || getLocalMSNFallback(text);
                    const sourcesHtml = sources.length
                        ? `<div class="mt-2 pt-2 border-t border-slate-200 dark:border-slate-700 text-[11px] text-slate-500">ប្រភព៖ ${sources.slice(0, 3).map(s => `<a href="${s.uri}" target="_blank" rel="noopener" class="text-blue-600 underline">${s.title}</a>`).join(', ')}</div>`
                        : '';
                    el.innerHTML = cleaned + sourcesHtml;
                }
            } catch {
                const el = document.getElementById(loadingId);
                if (el) el.innerHTML = getLocalMSNFallback(text);
            } finally {
                if (sendBtn) sendBtn.disabled = false;
                history.scrollTop = history.scrollHeight;
            }
        }
