let orgRole = 'Admin';
let selectedProvinceCode = '12';
let selectedDistrict = '';

function getCommunes(provinceName, districtName) {
            const list = COMMUNE_OVERRIDES[districtName] || [
                `ឃុំ/សង្កាត់ទី១ (${districtName})`,
                `ឃុំ/សង្កាត់ទី២ (${districtName})`
            ];
            return [...new Set(list.map(x => String(x || '').trim()).filter(Boolean))];
        }

function getVillages(communeName) {
            const list = VILLAGE_OVERRIDES[communeName] || [`[រង់ចាំបញ្ចូលផ្លូវការ] ភូមិទី១ (${communeName})`, `[រង់ចាំបញ្ចូលផ្លូវការ] ភូមិទី២ (${communeName})`];
            return [...new Set(list.map(x => String(x || '').trim()).filter(Boolean))];
        }

        function toggleOrgRole() {
            orgRole = orgRole === 'Admin' ? 'Exec' : 'Admin';
            const badge = document.getElementById('orgRoleBadge');
            if (badge) badge.textContent = `សិទ្ធិ៖ ${orgRole}`;
            showToast(`បានប្ដូរសិទ្ធិទៅ ${orgRole}`);
        }

        function populateProvinceFilter() {
            const sel = document.getElementById('provinceFilterSelect');
            if (!sel) return;
            sel.innerHTML = CAMBODIA_25_PROVINCES.map(p => `<option value="${p.code}" ${p.code === selectedProvinceCode ? 'selected' : ''}>${p.code} · ${p.name}</option>`).join('');
        }

        function selectProvince(code) {
            selectedProvinceCode = code || '12';
            selectedDistrict = '';
            populateProvinceFilter();
            renderAdminTreeDiagram();
        }

        function resetAdminDrilldown() {
            const search = document.getElementById('adminSearchInput');
            if (search) search.value = '';
            selectedProvinceCode = '12';
            selectedDistrict = '';
            populateProvinceFilter();
            renderAdminTreeDiagram();
            showToast('បានកំណត់មែកធាងឡើងវិញ');
        }

        function syncExec25ProvinceSummary() {
            const totalProvinces = CAMBODIA_25_PROVINCES.length;
            const totalDistricts = CAMBODIA_25_PROVINCES.reduce((acc, p) => acc + p.districts.length, 0);
            const totalCommunes = CAMBODIA_25_PROVINCES.reduce((acc, p) => acc + p.districts.reduce((dAcc, d) => dAcc + getCommunes(p.name, d).length, 0), 0);
            const totalVillages = CAMBODIA_25_PROVINCES.reduce((acc, p) => acc + p.districts.reduce((dAcc, d) => dAcc + getCommunes(p.name, d).reduce((cAcc, c) => cAcc + getVillages(c).length, 0), 0), 0);
            const container = document.getElementById('exec25ProvinceSummary');
            if (!container) return;
            const cards = [
                { label: 'រាជធានី-ខេត្ត', val: totalProvinces, icon: 'fa-map' },
                { label: 'ក្រុង/ស្រុក/ខណ្ឌ', val: totalDistricts, icon: 'fa-city' },
                { label: 'ឃុំ/សង្កាត់', val: totalCommunes, icon: 'fa-building-flag' },
                { label: 'ភូមិ (គំរូមែកធាង)', val: totalVillages, icon: 'fa-house-chimney' }
            ];
            container.innerHTML = cards.map(c => `
                <div class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 flex items-center gap-3.5">
                    <div class="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center"><i class="fa-solid ${c.icon}"></i></div>
                    <div><div class="text-xs text-slate-500 dark:text-slate-400">${c.label}</div><div class="text-xl font-extrabold text-slate-900 dark:text-white">${c.val.toLocaleString()}</div></div>
                </div>
            `).join('');
        }

        function renderExec25ProvincesGrid() {
            const grid = document.getElementById('exec25ProvincesGrid');
            if (!grid) return;
            grid.innerHTML = CAMBODIA_25_PROVINCES.map(p => `
                <button onclick="selectProvince('${p.code}')" class="text-left p-4 rounded-2xl border ${p.code === selectedProvinceCode ? 'border-blue-500 bg-blue-50/70 dark:bg-blue-950/40' : 'border-slate-200 dark:border-slate-800 hover:border-blue-300'} transition">
                    <div class="flex items-center justify-between">
                        <span class="text-xs font-bold text-blue-600 dark:text-blue-400">កូដ ${p.code}</span>
                        <span class="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 font-semibold">${p.districts.length} ក្រុង/ស្រុក/ខណ្ឌ</span>
                    </div>
                    <div class="font-extrabold text-sm mt-1 text-slate-900 dark:text-white">${p.name}</div>
                </button>
            `).join('');
        }

        function renderAdminTreeDiagram() {
            const query = (document.getElementById('adminSearchInput')?.value || '').trim().toLowerCase();
            const province = CAMBODIA_25_PROVINCES.find(p => p.code === selectedProvinceCode) || CAMBODIA_25_PROVINCES[0];
            const treeEl = document.getElementById('adminTreeDiagram');
            const breadcrumbEl = document.getElementById('adminBreadcrumb');
            const countEl = document.getElementById('treeMatchCount');
            if (!treeEl) return;

            const matchingDistricts = province.districts.filter(d => {
                if (!query) return true;
                const communes = getCommunes(province.name, d);
                return province.name.toLowerCase().includes(query) || d.toLowerCase().includes(query) || communes.some(c => c.toLowerCase().includes(query) || getVillages(c).some(v => v.toLowerCase().includes(query)));
            });

            if (countEl) countEl.textContent = `បង្ហាញ ${matchingDistricts.length} ក្រុង/ស្រុក/ខណ្ឌ`;
            if (breadcrumbEl) {
                breadcrumbEl.innerHTML = ['<span>គណៈកម្មាធិការប្រតិបត្តិ</span>', '<i class="fa-solid fa-chevron-right text-[10px]"></i>', `<span>${province.name}</span>`, selectedDistrict ? `<i class="fa-solid fa-chevron-right text-[10px]"></i><span>${selectedDistrict}</span>` : ''].filter(Boolean).join('');
            }

            treeEl.innerHTML = `
                <div class="p-4 rounded-2xl navy-gradient text-white font-bold text-sm flex flex-wrap items-center justify-between gap-2">
                    <span><i class="fa-solid fa-landmark-dome mr-2 text-amber-300"></i>${province.name} (${province.code})</span>
                    <span class="text-xs text-amber-200">ប្រធានបម្រុង CTO: ហួកាំង ថារ៉ា</span>
                </div>
                <div class="tree-line space-y-3 mt-3">
                    ${matchingDistricts.map(d => {
                        const isOpen = selectedDistrict === d || Boolean(query);
                        const communes = getCommunes(province.name, d);
                        return `
                            <div class="tree-node relative">
                                <button onclick="selectedDistrict = selectedDistrict === '${d.replace(/'/g, "\\'")}' ? '' : '${d.replace(/'/g, "\\'")}'; renderAdminTreeDiagram();" class="w-full text-left px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 hover:border-blue-400 flex items-center justify-between text-sm font-bold">
                                    <span><i class="fa-solid fa-location-dot mr-2 text-blue-600"></i>${d}</span>
                                    <span class="text-xs text-slate-500">${communes.length} ឃុំ/សង្កាត់</span>
                                </button>
                                ${isOpen ? `<div class="tree-line space-y-2 mt-2">${communes.map(c => `<div class="tree-node relative"><div class="px-3.5 py-2 rounded-xl border border-blue-100 dark:border-blue-900 bg-blue-50/50 dark:bg-blue-950/30 text-xs font-bold text-blue-900 dark:text-blue-200">${c}</div><div class="tree-line space-y-1 mt-1.5">${getVillages(c).map(v => `<div class="tree-node relative px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">${v}</div>`).join('')}</div></div>`).join('')}</div>` : ''}
                            </div>
                        `;
                    }).join('')}
                </div>
            `;
        }
