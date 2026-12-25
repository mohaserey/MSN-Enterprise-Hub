function switchTab(tabId, closeMobileDrawer = false) {
            const tabs = Array.from(document.querySelectorAll('.tab-content'));
            const resolvedInput = typeof tabId === 'string' && tabId.startsWith('tab-') ? tabId.slice(4) : tabId;
            const targetTab = document.getElementById(`tab-${resolvedInput}`) || document.getElementById('tab-governance') || tabs[0];
            tabs.forEach(t => t.classList.toggle('hidden', t !== targetTab));

            document.querySelectorAll('.nav-btn').forEach(b => {
                b.classList.remove('bg-blue-50', 'text-blue-700', 'dark:bg-blue-900/30', 'dark:text-blue-400');
                b.classList.add('text-slate-600', 'dark:text-slate-400');
            });
            const resolvedId = targetTab ? targetTab.id.replace('tab-', '') : 'governance';
            const btn = document.getElementById(`nav-${resolvedId}`);
            if (btn) {
                btn.classList.add('bg-blue-50', 'text-blue-700', 'dark:bg-blue-900/30', 'dark:text-blue-400');
                btn.classList.remove('text-slate-600', 'dark:text-slate-400');
            }
            const titleEl = document.getElementById('pageTitle');
            const label = btn?.querySelector('[data-i18n]')?.textContent?.trim();
            if (titleEl && label) titleEl.textContent = label;

            if (resolvedId === 'governance') {
                syncExec25ProvinceSummary();
                renderExec25ProvincesGrid();
                renderAdminTreeDiagram();
            }
            if (closeMobileDrawer && window.innerWidth < 1024) toggleSidebar(false);
        }

        function toggleSidebar(forceOpen) {
            const sidebar = document.getElementById('sidebar');
            const overlay = document.getElementById('sidebarOverlay');
            if (!sidebar || !overlay) return;
            const shouldClose = typeof forceOpen === 'boolean' ? !forceOpen : !sidebar.classList.contains('-translate-x-full');
            sidebar.classList.toggle('-translate-x-full', shouldClose);
            overlay.classList.toggle('hidden', shouldClose);
        }

        function toggleLangMenu() { document.getElementById('langMenu')?.classList.toggle('hidden'); }
        function setLanguage(lang, skipSave = false) {
            const map = { km: 'KH', en: 'EN', ko: 'KO', zh: 'ZH', ja: 'JA' };
            const labels = I18N_LABELS[lang] || I18N_LABELS.km;
            Object.keys(labels).forEach(k => {
                const el = document.querySelector(`[data-i18n="${k}"]`);
                if (el) el.textContent = labels[k];
            });
            const el = document.getElementById('currentLangLabel');
            if (el) el.textContent = map[lang] || 'KH';
            document.getElementById('langMenu')?.classList.add('hidden');
            if (!skipSave && typeof MSNAuth !== 'undefined') MSNAuth.saveUserState({ preferredLang: lang });
            showToast(`ភាសា៖ ${map[lang] || 'KH'}`);
        }

        function openQrModal() {
            const m = document.getElementById('qrModal');
            if (m) { m.classList.remove('hidden'); m.classList.add('flex'); }
        }
        function closeQrModal() {
            const m = document.getElementById('qrModal');
            if (m) { m.classList.add('hidden'); m.classList.remove('flex'); }
        }

        function toggleTheme() { const isDark = document.documentElement.classList.toggle('dark'); if (typeof MSNAuth !== 'undefined') MSNAuth.saveUserState({ theme: isDark ? 'dark' : 'light' }); }
        function showToast(msg) {
            const t = document.getElementById('toast');
            const m = document.getElementById('toastMsg');
            if (!t || !m) return;
            m.textContent = msg;
            t.classList.remove('hidden');
            setTimeout(() => t.classList.remove('translate-y-4', 'opacity-0'), 10);
            setTimeout(() => { t.classList.add('translate-y-4', 'opacity-0'); setTimeout(() => t.classList.add('hidden'), 300); }, 2200);
        }
