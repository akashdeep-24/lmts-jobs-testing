/** 
 * SPA Router for Tensor Zodiac Portal 
 */

const router = {
    contentDiv: null,
    
    init() {
        this.contentDiv = document.getElementById('app-content');
        window.addEventListener('hashchange', () => this.handleRoute());
        this.handleRoute(); // Initial load
    },

    handleRoute() {
        const hash = window.location.hash.substring(1) || 'home';
        this.showView(hash);
        this.updateNav(hash);
    },

    showView(viewId) {
        const views = document.querySelectorAll('.view');
        views.forEach(v => v.classList.remove('active'));

        const target = document.getElementById(viewId);
        if (target) {
            target.classList.add('active');
            this.renderViewContent(viewId);
        }
    },

    updateNav(viewId) {
        const links = document.querySelectorAll('.nav-link');
        links.forEach(l => {
            const lHash = l.getAttribute('href').substring(1);
            if (lHash === viewId) l.style.color = 'var(--primary-color)';
            else l.style.color = 'var(--text-secondary)';
        });
    },

    renderViewContent(viewId) {
        const container = document.getElementById(viewId);
        if (!container) return;

        // Skip home as it is static for now
        if (viewId === 'home') return;

        switch(viewId) {
            case 'job-portal':
                this.renderJobs(container);
                break;
            case 'prep-hub':
                this.renderPrep(container);
                break;
            case 'companies':
                this.renderCompanies(container);
                break;
            case 'dsa-roadmap':
                this.renderDSARoadmap(container);
                break;
        }
    },

    renderJobs(container) {
        container.innerHTML = `
            <div class="section-header">
                <h2>Browse <span>Tech Jobs</span></h2>
                <p>Latest opportunities for interns and specialists.</p>
            </div>
            <div class="job-list">
                ${APP_DATA.jobs.map(job => `
                    <div class="job-card">
                        <div class="job-info">
                            <span class="company">${job.company}</span>
                            <h3>${job.title}</h3>
                            <div class="job-details">
                                <span>📍 ${job.location}</span>
                                <span>🕒 ${job.type}</span>
                                <span>💰 ${job.salary}</span>
                            </div>
                        </div>
                        <div class="job-actions">
                            <button class="btn btn-secondary">View Detail</button>
                            <button class="btn btn-primary">Apply Now</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    },

    renderPrep(container) {
        container.innerHTML = `
            <div class="section-header">
                <h2>Preparation <span>Hub</span></h2>
                <p>Master every round with our comprehensive guides.</p>
            </div>
            <div class="prep-grid">
                <div class="prep-card">
                    <h3>🧩 Aptitude & Reasoning</h3>
                    <div class="prep-content">
                        ${APP_DATA.prep.aptitude.map(item => `
                            <div class="prep-item">
                                <span>${item.name}</span>
                                <span class="tag tag-easy">${item.problems} Problems</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="prep-card">
                    <h3>💻 Technical Concepts</h3>
                    <div class="prep-content">
                        ${APP_DATA.prep.technical.map(item => `
                            <div class="prep-item">
                                <span>${item.name}</span>
                                <span class="tag tag-medium">${item.problems} Problems</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                <div class="prep-card">
                    <h3>🤝 HR & Behavioral</h3>
                    <div class="prep-content">
                        ${APP_DATA.prep.hr.map(item => `
                            <div class="prep-item">
                                <span>${item.name}</span>
                                <span class="tag tag-hard">${item.problems} Problems</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    },

    renderCompanies(container) {
        container.innerHTML = `
            <div class="section-header">
                <h2>Hiring <span>Process & Syllabi</span></h2>
                <p>Understand the interview blueprint of top companies.</p>
            </div>
            <div class="prep-grid">
                ${APP_DATA.companies.map(co => `
                    <div class="prep-card">
                        <h3>🏢 ${co.name}</h3>
                        <div class="prep-content">
                            <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 20px;">
                                <strong>Pattern:</strong> ${co.hiringProcess.pattern}<br><br>
                                <strong>Syllabus:</strong> ${co.hiringProcess.syllabus}<br><br>
                                <strong>Eligibility:</strong> ${co.hiringProcess.eligibility}
                            </p>
                            <button class="btn btn-primary" style="width: 100%;">LMT Guide</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    },

    renderDSARoadmap(container) {
        container.innerHTML = `
            <div class="section-header">
                <h2>DSA <span>Topic-wise Sheet</span></h2>
                <p>Track your progress across 100+ curated problems.</p>
            </div>
            ${APP_DATA.dsaSheet.map(section => `
                <h3 style="margin-top: 40px; color: var(--primary-color);">${section.topic}</h3>
                <table class="roadmap-table">
                    <thead>
                        <tr>
                            <th>Problem Name</th>
                            <th>Difficulty</th>
                            <th>Status</th>
                            <th>Link</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${section.problems.map(prob => `
                            <tr>
                                <td>${prob.name}</td>
                                <td><span class="tag tag-${prob.difficulty.toLowerCase()}">${prob.difficulty}</span></td>
                                <td class="status-incomplete">● ${prob.status}</td>
                                <td><a href="${prob.url}" target="_blank" class="btn btn-secondary" style="padding: 5px 10px; font-size: 0.8rem;">Solve</a></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            `).join('')}
        `;
    }
};

window.onload = () => router.init();
