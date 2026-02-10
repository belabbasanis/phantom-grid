import gsap from 'gsap';

export class NavigationMenu {
  constructor(onFilterChange) {
    this.element = document.getElementById('nav-menu');
    this.menuButton = document.getElementById('menu-button');
    this.closeButton = document.getElementById('menu-close');
    this.filterButtons = document.querySelectorAll('.filter-button');
    this.isOpen = false;
    this.onFilterChange = onFilterChange;
    
    this.bindEvents();
  }

  bindEvents() {
    // Open menu
    this.menuButton.addEventListener('click', () => this.open());
    
    // Close menu
    this.closeButton.addEventListener('click', () => this.close());
    
    // Close on outside click
    document.addEventListener('click', (e) => {
      if (this.isOpen && 
          !this.element.contains(e.target) && 
          !this.menuButton.contains(e.target)) {
        this.close();
      }
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen) {
        this.close();
      }
    });

    // Filter buttons
    this.filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        const category = button.dataset.category;
        this.setActiveFilter(category);
        
        if (this.onFilterChange) {
          this.onFilterChange(category);
        }
      });
    });

    // Menu links
    const menuLinks = this.element.querySelectorAll('.menu-links a');
    menuLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        this.close();
        // Handle navigation if needed
      });
    });
  }

  open() {
    if (this.isOpen) return;
    
    this.isOpen = true;
    this.element.classList.add('open');
    
    // Animate with GSAP
    gsap.fromTo(this.element,
      { x: '100%' },
      { x: '0%', duration: 0.4, ease: 'power2.out' }
    );
  }

  close() {
    if (!this.isOpen) return;
    
    this.isOpen = false;
    
    // Animate with GSAP
    gsap.to(this.element, {
      x: '100%',
      duration: 0.4,
      ease: 'power2.in',
      onComplete: () => {
        this.element.classList.remove('open');
      }
    });
  }

  setActiveFilter(category) {
    this.filterButtons.forEach(button => {
      if (button.dataset.category === category) {
        button.classList.add('active');
      } else {
        button.classList.remove('active');
      }
    });
  }

  toggle() {
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  }
}
