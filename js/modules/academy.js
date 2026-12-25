let selectedAcademyPhase = 'all';

function switchAcademyView(viewKey) {
            document.querySelectorAll('.acad-view').forEach(v => v.classList.add('hidden'));
            const target = document.getElementById(`acad-view-${viewKey}`);
            if (target) target.classList.remove('hidden');

            document.querySelectorAll('.acad-sub-btn').forEach(b => {
                b.classList.remove('bg-blue-600', 'text-white');
                b.classList.add('text-slate-600', 'dark:text-slate-300', 'hover:bg-slate-100', 'dark:hover:bg-slate-800');
            });
            const activeBtn = document.getElementById(`acad-btn-${viewKey}`);
            if (activeBtn) {
                activeBtn.classList.add('bg-blue-600', 'text-white');
                activeBtn.classList.remove('text-slate-600', 'dark:text-slate-300', 'hover:bg-slate-100', 'dark:hover:bg-slate-800');
            }
        }

        function setAcademyPhase(phase) {
            selectedAcademyPhase = phase;
            document.querySelectorAll('.phase-btn').forEach(b => {
                b.classList.remove('bg-slate-900', 'text-white', 'dark:bg-blue-600');
                b.classList.add('bg-slate-100', 'dark:bg-slate-800');
            });
            const btn = document.getElementById(`phase-${phase}`);
            if (btn) {
                btn.classList.remove('bg-slate-100', 'dark:bg-slate-800');
                btn.classList.add('bg-slate-900', 'text-white', 'dark:bg-blue-600');
            }
            renderAcademyLessons();
        }

        function renderAcademyLessons() {
            const grid = document.getElementById('academyLessonsGrid');
            if (!grid) return;
            const q = (document.getElementById('academySearchInput')?.value || '').trim().toLowerCase();
            const items = LIFE_BRIDGE_24_LESSONS.filter(item => {
                const phaseOk = selectedAcademyPhase === 'all' || item.phase === selectedAcademyPhase;
                const queryOk = !q || item.kh.toLowerCase().includes(q) || item.en.toLowerCase().includes(q) || String(item.no).includes(q);
                return phaseOk && queryOk;
            });

            grid.innerHTML = items.map(item => `
                <div class="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-3">
                    <div class="space-y-1.5">
                        <div class="flex items-center justify-between text-[11px] font-bold">
                            <span class="px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300">មេរៀនទី ${item.no}</span>
                            <span class="text-slate-400">ដំណាក់កាល ${item.phase}</span>
                        </div>
                        <h5 class="font-extrabold text-sm text-slate-900 dark:text-white">${item.kh}</h5>
                        <div class="text-[11px] text-slate-500 italic">${item.en}</div>
                        <p class="text-xs text-slate-600 dark:text-slate-300"><strong>សកម្មភាព៖</strong> ${item.activity}</p>
                        <p class="text-xs text-slate-500 dark:text-slate-400"><strong>កិច្ចការផ្ទះ៖</strong> ${item.homework}</p>
                    </div>
                    <button onclick="switchTab('ai'); askQuickAI('រៀបចំផែនការបង្រៀនលម្អិតសម្រាប់ MSN-LBA-003 មេរៀនទី ${item.no}៖ ${item.kh} (${item.en})')" class="w-full py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white text-xs font-bold transition">
                        សួរ AI អំពីមេរៀននេះ
                    </button>
                </div>
            `).join('');
        }

        function saveAcademyForm() {
            const payload = {
                lessonNo: document.getElementById('reflLessonNo')?.value || '',
                learned: document.getElementById('reflLearned')?.value || '',
                apply: document.getElementById('reflApply')?.value || '',
                preparedBy: document.getElementById('apprPreparedBy')?.value || '',
                reviewedBy: document.getElementById('apprReviewedBy')?.value || '',
                decision: document.getElementById('apprDecision')?.value || 'អនុម័ត'
            };
            try { localStorage.setItem('msn_lba_003_form', JSON.stringify(payload)); } catch {}
            if (typeof MSNAuth !== 'undefined') MSNAuth.saveUserState({ academyForm: payload });
            const status = document.getElementById('academyFormStatus');
            if (status) status.textContent = `✓ បានរក្សាទុក (${payload.decision})`;
            showToast('បានរក្សាទុកទម្រង់ MSN-LBA-003');
        }

        function hydrateAcademyForm(payload) {
            if (!payload || typeof payload !== 'object') return;
            const fields = {
                reflLessonNo: payload.lessonNo,
                reflLearned: payload.learned,
                reflApply: payload.apply,
                apprPreparedBy: payload.preparedBy,
                apprReviewedBy: payload.reviewedBy,
                apprDecision: payload.decision
            };
            Object.entries(fields).forEach(([id, val]) => {
                const el = document.getElementById(id);
                if (el && val !== undefined) el.value = val;
            });
        }
