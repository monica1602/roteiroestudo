// Roteiro de Estudo - App
document.addEventListener('DOMContentLoaded', () => {
    const STORAGE_KEY = 'roteiro-estudo-progress';

    // Load saved progress
    function loadProgress() {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            const completed = JSON.parse(saved);
            completed.forEach(courseId => {
                const checkbox = document.getElementById(courseId);
                if (checkbox) {
                    checkbox.checked = true;
                    const courseItem = checkbox.closest('.course-item');
                    if (courseItem) {
                        courseItem.classList.add('completed');
                    }
                }
            });
        }
        updateAllProgress();
    }

    // Save progress
    function saveProgress() {
        const checkboxes = document.querySelectorAll('.course-item input[type="checkbox"]');
        const completed = [];
        checkboxes.forEach(cb => {
            if (cb.checked) {
                completed.push(cb.id);
            }
        });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
    }

    // Update progress indicators
    function updateAllProgress() {
        const allCheckboxes = document.querySelectorAll('.course-item input[type="checkbox"]');
        const allCompleted = document.querySelectorAll('.course-item input[type="checkbox"]:checked');
        const total = allCheckboxes.length;
        const done = allCompleted.length;
        const percent = total > 0 ? Math.round((done / total) * 100) : 0;

        // Update main progress bar
        const progressBar = document.getElementById('progressBar');
        const progressText = document.getElementById('progressText');
        progressBar.style.width = percent + '%';
        progressText.textContent = `${done} de ${total} cursos concluídos (${percent}%)`;

        // Update per-phase progress
        document.querySelectorAll('.phase').forEach(phase => {
            const phaseNum = phase.dataset.phase;
            const phaseCheckboxes = phase.querySelectorAll('input[type="checkbox"]');
            const phaseCompleted = phase.querySelectorAll('input[type="checkbox"]:checked');
            const phaseTotal = phaseCheckboxes.length;
            const phaseDone = phaseCompleted.length;

            const phaseProgress = document.getElementById(`phase${phaseNum}-progress`);
            if (phaseProgress) {
                phaseProgress.textContent = `${phaseDone}/${phaseTotal}`;
            }

            // Mark phase as complete
            if (phaseDone === phaseTotal && phaseTotal > 0) {
                phase.classList.add('phase-complete');
            } else {
                phase.classList.remove('phase-complete');
            }
        });

        // Check if all complete
        if (done === total && total > 0) {
            showAllCompleteBanner();
            triggerConfetti();
        } else {
            removeAllCompleteBanner();
        }
    }

    // Show celebration banner
    function showAllCompleteBanner() {
        if (document.querySelector('.all-complete-banner')) return;
        const banner = document.createElement('div');
        banner.className = 'all-complete-banner';
        banner.innerHTML = `
            <h3>Parabéns! Você completou todos os cursos!</h3>
            <p>Roteiro de estudo 100% concluído. Continue praticando!</p>
        `;
        const main = document.querySelector('main');
        main.parentNode.insertBefore(banner, main);
    }

    function removeAllCompleteBanner() {
        const banner = document.querySelector('.all-complete-banner');
        if (banner) banner.remove();
    }

    // Confetti effect
    function triggerConfetti() {
        const container = document.getElementById('confetti');
        const colors = ['#4fc3f7', '#66bb6a', '#ab47bc', '#ffa726', '#ef5350', '#26c6da'];
        
        for (let i = 0; i < 50; i++) {
            const piece = document.createElement('div');
            piece.className = 'confetti-piece';
            piece.style.left = Math.random() * 100 + '%';
            piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            piece.style.animationDelay = Math.random() * 2 + 's';
            piece.style.width = Math.random() * 8 + 5 + 'px';
            piece.style.height = Math.random() * 8 + 5 + 'px';
            container.appendChild(piece);
        }

        setTimeout(() => {
            container.innerHTML = '';
        }, 4000);
    }

    // Mini confetti for individual course completion
    function miniConfetti() {
        const container = document.getElementById('confetti');
        const colors = ['#66bb6a', '#4fc3f7', '#ffa726'];
        
        for (let i = 0; i < 15; i++) {
            const piece = document.createElement('div');
            piece.className = 'confetti-piece';
            piece.style.left = Math.random() * 100 + '%';
            piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            piece.style.animationDelay = Math.random() * 0.5 + 's';
            piece.style.width = Math.random() * 6 + 4 + 'px';
            piece.style.height = Math.random() * 6 + 4 + 'px';
            container.appendChild(piece);
        }

        setTimeout(() => {
            container.innerHTML = '';
        }, 3000);
    }

    // Event listeners for checkboxes
    document.querySelectorAll('.course-item input[type="checkbox"]').forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            const courseItem = e.target.closest('.course-item');
            
            if (e.target.checked) {
                courseItem.classList.add('completed');
                miniConfetti();
            } else {
                courseItem.classList.remove('completed');
            }

            saveProgress();
            updateAllProgress();
        });
    });

    // Reset button
    document.getElementById('btnReset').addEventListener('click', () => {
        if (confirm('Tem certeza que deseja resetar todo o progresso?')) {
            localStorage.removeItem(STORAGE_KEY);
            document.querySelectorAll('.course-item input[type="checkbox"]').forEach(cb => {
                cb.checked = false;
                cb.closest('.course-item').classList.remove('completed');
            });
            updateAllProgress();
        }
    });

    // Initialize
    loadProgress();
});
