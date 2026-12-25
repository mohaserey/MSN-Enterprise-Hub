function renderRules(query = '') {
            const list = document.getElementById('rulesList');
            if (!list) return;
            const q = query.trim().toLowerCase();
            const filtered = msnRules.filter(r => !q || r.title.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q));
            list.innerHTML = filtered.map(r => `
                <div class="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 border-l-4 border-l-blue-600 space-y-1.5">
                    <div class="font-bold text-sm text-blue-700 dark:text-blue-400">${r.title}</div>
                    <div class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">${r.desc}</div>
                </div>
            `).join('');
        }

        function calculateMSN() {
            const amount = parseFloat(document.getElementById('calcAmount')?.value) || 0;
            const eduPct = parseFloat(document.getElementById('calcEduPercent')?.value) || 0.02;
            const pv = amount / 12000;
            const coins = pv / 2;
            const edu = amount * eduPct;
            const resPV = document.getElementById('resPV');
            const resCoin = document.getElementById('resCoin');
            const resEdu = document.getElementById('resEdu');
            if (resPV) resPV.textContent = `${pv % 1 === 0 ? pv : pv.toFixed(2)} PV`;
            if (resCoin) resCoin.textContent = `${coins % 1 === 0 ? coins : coins.toFixed(2)} Coins`;
            if (resEdu) resEdu.textContent = `${Math.round(edu).toLocaleString()} ៛`;
        }

        document.addEventListener('change', (e) => {
            if (e.target && (e.target.id === 'calcAmount' || e.target.id === 'calcEduPercent')) {
                if (typeof MSNAuth !== 'undefined') {
                    MSNAuth.saveUserState({
                        calcAmount: document.getElementById('calcAmount')?.value || 120000,
                        calcEduPercent: document.getElementById('calcEduPercent')?.value || '0.05'
                    });
                }
            }
        });
