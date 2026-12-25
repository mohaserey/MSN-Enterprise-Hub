function bootMsnSystemApp() {
            populateProvinceFilter();
            syncExec25ProvinceSummary();
            renderExec25ProvincesGrid();
            renderAdminTreeDiagram();
            renderRules();
            renderAcademyLessons();
            calculateMSN();
            switchTab('governance', false);
            if (typeof MSNAuth !== 'undefined') {
                MSNAuth.populateRegisterProvinces();
                try {
                    const cached = JSON.parse(localStorage.getItem('msn_lba_003_form') || 'null');
                    if (cached && typeof hydrateAcademyForm === 'function') hydrateAcademyForm(cached);
                } catch {}
                MSNAuth.refreshSession();
            }
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', bootMsnSystemApp);
        } else {
            bootMsnSystemApp();
        }
