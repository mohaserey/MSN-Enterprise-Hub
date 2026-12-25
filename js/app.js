function bootMsnSystemApp() {
            populateProvinceFilter();
            syncExec25ProvinceSummary();
            renderExec25ProvincesGrid();
            renderAdminTreeDiagram();
            renderRules();
            renderAcademyLessons();
            calculateMSN();
            switchTab('governance', false);
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', bootMsnSystemApp);
        } else {
            bootMsnSystemApp();
        }
