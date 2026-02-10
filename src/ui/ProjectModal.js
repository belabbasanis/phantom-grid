import gsap from 'gsap';
import { formatDate, escapeHtml } from '../utils/helpers.js';

export class ProjectModal {
  constructor(contentManager) {
    this.contentManager = contentManager;
    this.element = document.getElementById('project-modal');
    this.overlay = this.element.querySelector('.modal-overlay');
    this.container = this.element.querySelector('.modal-container');
    this.content = document.getElementById('modal-content');
    this.closeButton = document.getElementById('modal-close');
    this.prevButton = document.getElementById('modal-prev');
    this.nextButton = document.getElementById('modal-next');
    
    this.currentProject = null;
    this.isOpen = false;
    
    this.bindEvents();
  }

  bindEvents() {
    // Close button
    this.closeButton.addEventListener('click', () => this.close());
    
    // Close on overlay click
    this.overlay.addEventListener('click', () => this.close());
    
    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen) {
        this.close();
      }
    });

    // Navigation buttons
    this.prevButton.addEventListener('click', () => this.showPrevious());
    this.nextButton.addEventListener('click', () => this.showNext());

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (!this.isOpen) return;
      
      if (e.key === 'ArrowLeft') {
        this.showPrevious();
      } else if (e.key === 'ArrowRight') {
        this.showNext();
      }
    });
  }

  open(project) {
    if (!project) return;
    
    this.currentProject = project;
    this.isOpen = true;
    
    // Populate content
    this.populateContent(project);
    
    // Show modal
    this.element.classList.remove('hidden');
    
    // Animate with GSAP
    gsap.fromTo(this.element,
      { opacity: 0 },
      { opacity: 1, duration: 0.3, ease: 'power2.out' }
    );
    
    gsap.fromTo(this.container,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out', delay: 0.1 }
    );

    // Update navigation buttons
    this.updateNavigationButtons();
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
  }

  close() {
    if (!this.isOpen) return;
    
    this.isOpen = false;
    
    // Animate out
    gsap.to(this.element, {
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => {
        this.element.classList.add('hidden');
        this.content.innerHTML = '';
      }
    });

    // Restore body scroll
    document.body.style.overflow = '';
  }

  populateContent(project) {
    const details = project.details || {};
    
    let html = '';

    // Hero image
    if (details.hero) {
      html += `
        <div class="modal-hero">
          <img src="${details.hero}" alt="${escapeHtml(project.title)}" loading="lazy">
        </div>
      `;
    }

    // Header
    html += `
      <div class="modal-header">
        <span class="modal-category">${escapeHtml(project.category || 'Project')}</span>
        <h1 class="modal-title">${escapeHtml(project.title)}</h1>
        ${project.client ? `<p class="modal-client">${escapeHtml(project.client)}</p>` : ''}
        ${project.date ? `<p class="modal-date">${formatDate(project.date)}</p>` : ''}
      </div>
    `;

    // Description
    if (details.description) {
      html += `
        <div class="modal-section">
          <h2>Overview</h2>
          <p>${escapeHtml(details.description)}</p>
        </div>
      `;
    }

    // Challenge
    if (details.challenge) {
      html += `
        <div class="modal-section">
          <h3>Challenge</h3>
          <p>${escapeHtml(details.challenge)}</p>
        </div>
      `;
    }

    // Solution
    if (details.solution) {
      html += `
        <div class="modal-section">
          <h3>Solution</h3>
          <p>${escapeHtml(details.solution)}</p>
        </div>
      `;
    }

    // Results
    if (details.results && details.results.length > 0) {
      html += `
        <div class="modal-section">
          <h3>Results</h3>
          <ul class="modal-results">
            ${details.results.map(result => `<li>${escapeHtml(result)}</li>`).join('')}
          </ul>
        </div>
      `;
    }

    // Gallery
    if (details.gallery && details.gallery.length > 0) {
      html += `
        <div class="modal-section">
          <h2>Gallery</h2>
          <div class="modal-gallery">
            ${details.gallery.map(img => `
              <div class="modal-gallery-item">
                <img src="${img.url}" alt="${escapeHtml(img.caption || project.title)}" loading="lazy">
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    // Metadata
    if (details.metadata) {
      const meta = details.metadata;
      html += `
        <div class="modal-section">
          <div class="modal-metadata">
            ${meta.year ? `
              <div class="metadata-item">
                <h4>Year</h4>
                <p>${escapeHtml(meta.year)}</p>
              </div>
            ` : ''}
            ${meta.services && meta.services.length > 0 ? `
              <div class="metadata-item">
                <h4>Services</h4>
                <ul>
                  ${meta.services.map(s => `<li>${escapeHtml(s)}</li>`).join('')}
                </ul>
              </div>
            ` : ''}
            ${meta.technologies && meta.technologies.length > 0 ? `
              <div class="metadata-item">
                <h4>Technologies</h4>
                <ul>
                  ${meta.technologies.map(t => `<li>${escapeHtml(t)}</li>`).join('')}
                </ul>
              </div>
            ` : ''}
          </div>
        </div>
      `;
    }

    // Links
    if (details.links) {
      const links = details.links;
      const hasLinks = links.live || links.github || links.video;
      
      if (hasLinks) {
        html += `
          <div class="modal-section">
            <div class="modal-links">
              ${links.live ? `<a href="${links.live}" target="_blank" rel="noopener" class="modal-link">View Live Site</a>` : ''}
              ${links.github ? `<a href="${links.github}" target="_blank" rel="noopener" class="modal-link secondary">View on GitHub</a>` : ''}
              ${links.video ? `<a href="${links.video}" target="_blank" rel="noopener" class="modal-link secondary">Watch Video</a>` : ''}
            </div>
          </div>
        `;
      }
    }

    this.content.innerHTML = html;
    this.container.scrollTop = 0;
  }

  showNext() {
    const projects = this.contentManager.getProjects();
    const currentIndex = projects.findIndex(p => p.id === this.currentProject.id);
    const nextIndex = (currentIndex + 1) % projects.length;
    const nextProject = projects[nextIndex];
    
    if (nextProject) {
      this.populateContent(nextProject);
      this.currentProject = nextProject;
      this.updateNavigationButtons();
      this.container.scrollTop = 0;
    }
  }

  showPrevious() {
    const projects = this.contentManager.getProjects();
    const currentIndex = projects.findIndex(p => p.id === this.currentProject.id);
    const prevIndex = (currentIndex - 1 + projects.length) % projects.length;
    const prevProject = projects[prevIndex];
    
    if (prevProject) {
      this.populateContent(prevProject);
      this.currentProject = prevProject;
      this.updateNavigationButtons();
      this.container.scrollTop = 0;
    }
  }

  updateNavigationButtons() {
    const projects = this.contentManager.getProjects();
    
    // Always enable if we have projects
    this.prevButton.disabled = projects.length <= 1;
    this.nextButton.disabled = projects.length <= 1;
  }
}
