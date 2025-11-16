document.addEventListener('DOMContentLoaded', function() {
    const progress = document.querySelectorAll('.progress, .mini-fill');
    progress.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.width = width;
        }, 300);
    });
    
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    const statCards = document.querySelectorAll('.stat-card');
    const animateValue = (element, start, end, duration) => {
        const range = end - start;
        const increment = range / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
                element.textContent = formatValue(end);
                clearInterval(timer);
            } else {
                element.textContent = formatValue(Math.floor(current));
            }
        }, 16);
    };
    
    const formatValue = (value) => {
        const original = document.querySelector('.stat-value').textContent;
        if (original.includes('$')) return '$' + value.toLocaleString();
        if (original.includes('%')) return value + '%';
        return value.toLocaleString();
    };
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const valueElement = entry.target.querySelector('.stat-value');
                const text = valueElement.textContent;
                const number = parseFloat(text.replace(/[^0-9.]/g, ''));
                animateValue(valueElement, 0, number, 1000);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    statCards.forEach(card => observer.observe(card));
    
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            navItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    const iconBtns = document.querySelectorAll('.icon-btn');
    iconBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const badge = this.querySelector('.badge');
            if (badge) {
                badge.style.animation = 'ping 0.5s ease-out';
                setTimeout(() => {
                    badge.style.animation = '';
                }, 500);
            }
        });
    });
    
    const tableRows = document.querySelectorAll('.data-table tbody tr');
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            this.style.background = 'var(--light)';
        });
        row.addEventListener('mouseleave', function() {
            this.style.background = 'white';
        });
    });
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ping {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.2); }
        }
    `;
    document.head.appendChild(style);
});
