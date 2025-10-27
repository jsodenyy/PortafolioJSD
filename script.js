console.log('🚀 Portfolio cargado correctamente');
console.log('💙 Diseñado con pasión');

// Datos de los proyectos
const projectsData = {
    web: {
        title: 'Páginas Web Modernas',
        description: 'Desarrollo completo de sitios web responsive con diseño contemporáneo. Cada proyecto está optimizado para SEO, accesibilidad y rendimiento. Utilizo las últimas tecnologías y mejores prácticas para crear experiencias web excepcionales que se adaptan a cualquier dispositivo.',
        images: [
            'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80',
            'https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80',
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
            'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=800&q=80'
        ],
        features: [
            'Diseño responsive que se adapta a todos los dispositivos',
            'Optimización SEO para mejor posicionamiento en buscadores',
            'Carga rápida y rendimiento optimizado',
            'Código limpio y semántico siguiendo estándares W3C',
            'Animaciones y transiciones suaves',
            'Compatible con todos los navegadores modernos'
        ],
        tech: ['HTML5', 'CSS3', 'JavaScript', 'SASS', 'Bootstrap', 'jQuery', 'Git']
    },
    login: {
        title: 'Sistema de Login & Registro',
        description: 'Implementación de sistemas de autenticación robustos y seguros. Incluye validación de datos en frontend y backend, encriptación de contraseñas con bcrypt, protección contra ataques CSRF y XSS, gestión de sesiones segura y recuperación de contraseñas por email.',
        images: [
            'https://images.unsplash.com/photo-1633265486064-086b219458ec?w=800&q=80',
            'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80',
            'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80',
            'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80'
        ],
        features: [
            'Encriptación segura de contraseñas con bcrypt',
            'Validación de datos en tiempo real',
            'Protección contra ataques SQL injection',
            'Sistema de recuperación de contraseñas',
            'Gestión de sesiones con tokens',
            'Límite de intentos de login fallidos',
            'Autenticación de dos factores (2FA) opcional'
        ],
        tech: ['PHP', 'MySQL', 'JavaScript', 'Sessions', 'Bcrypt', 'AJAX', 'HTML5']
    },
    inventory: {
        title: 'Sistema de Inventarios',
        description: 'Sistema completo de gestión de inventarios con operaciones CRUD, reportes detallados, búsqueda avanzada con filtros múltiples, alertas de stock bajo, historial de movimientos y exportación de datos a Excel y PDF. Incluye panel administrativo intuitivo con gráficos y estadísticas.',
        images: [
            'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80',
            'https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80',
            'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
            'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?w=800&q=80'
        ],
        features: [
            'CRUD completo de productos y categorías',
            'Búsqueda avanzada con múltiples filtros',
            'Control de stock en tiempo real',
            'Alertas automáticas de stock bajo',
            'Historial completo de movimientos',
            'Reportes y estadísticas detalladas',
            'Exportación a Excel y PDF',
            'Código de barras para productos'
        ],
        tech: ['PHP', 'MySQL', 'JavaScript', 'AJAX', 'Chart.js', 'DataTables', 'Bootstrap']
    },
    database: {
        title: 'Diseño de Bases de Datos',
        description: 'Arquitectura y diseño de bases de datos relacionales eficientes. Implemento normalización hasta 3NF, optimización de queries, índices estratégicos, procedimientos almacenados, triggers y vistas. Incluyo documentación completa con diagramas ER y diccionario de datos.',
        images: [
            'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&q=80',
            'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
            'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
            'https://images.unsplash.com/photo-1576614228601-4f4b8d9c1a0e?w=800&q=80'
        ],
        features: [
            'Modelado de datos con diagramas ER',
            'Normalización hasta 3NF',
            'Optimización de queries complejas',
            'Índices estratégicos para mejor rendimiento',
            'Procedimientos almacenados y funciones',
            'Triggers para automatización',
            'Backups automáticos programados',
            'Documentación técnica completa'
        ],
        tech: ['MySQL', 'PostgreSQL', 'SQL Server', 'MongoDB', 'Redis', 'phpMyAdmin']
    },
    fullstack: {
        title: 'Sistemas Full Stack Completos',
        description: 'Desarrollo de aplicaciones web completas desde el frontend hasta el backend. Implemento arquitectura MVC, APIs RESTful, autenticación JWT, panel administrativo completo, gestión de roles y permisos, y sistema de notificaciones en tiempo real. Todo con código escalable y mantenible.',
        images: [
            'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80',
            'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=80',
            'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&q=80',
            'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&q=80'
        ],
        features: [
            'Arquitectura MVC escalable',
            'API RESTful completa y documentada',
            'Autenticación con JWT tokens',
            'Panel administrativo completo',
            'Sistema de roles y permisos',
            'Notificaciones en tiempo real',
            'Integración con servicios externos',
            'Testing automatizado'
        ],
        tech: ['PHP', 'Node.js', 'Express', 'MySQL', 'React', 'Vue.js', 'REST API', 'JWT']
    },
    dashboard: {
        title: 'Dashboards Interactivos',
        description: 'Desarrollo de paneles de control dinámicos con visualización de datos en tiempo real. Incluyo gráficos interactivos, tablas con búsqueda y filtros, exportación de reportes, widgets personalizables y actualización automática de métricas. Todo con diseño intuitivo y responsive.',
        images: [
            'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
            'https://images.unsplash.com/photo-1543286386-713bdd548da4?w=800&q=80',
            'https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=800&q=80'
        ],
        features: [
            'Gráficos interactivos con múltiples tipos',
            'Actualización de datos en tiempo real',
            'Filtros avanzados y búsqueda rápida',
            'Exportación de reportes a Excel y PDF',
            'Widgets personalizables y arrastrables',
            'Métricas y KPIs visuales',
            'Responsive design para tablets y móviles',
            'Temas claro y oscuro'
        ],
        tech: ['JavaScript', 'Chart.js', 'D3.js', 'DataTables', 'Socket.io', 'Bootstrap', 'AJAX']
    }
};

// Función para abrir el modal con información del proyecto
function openProjectModal(projectType) {
    const modal = document.getElementById('projectModal');
    const data = projectsData[projectType];
    
    if (!data) return;
    
    // Llenar el título y descripción
    modal.querySelector('.modal-title').textContent = data.title;
    modal.querySelector('.modal-description').textContent = data.description;
    
    // Llenar la imagen principal
    const mainImage = modal.querySelector('.modal-main-image');
    mainImage.src = data.images[0];
    
    // Llenar las miniaturas
    const thumbnails = modal.querySelector('.modal-thumbnails');
    thumbnails.innerHTML = data.images.map((img, index) => 
        `<img src="${img}" alt="Screenshot ${index + 1}" class="${index === 0 ? 'active' : ''}" onclick="changeMainImage('${img}', this)">`
    ).join('');
    
    // Llenar características
    const featuresList = modal.querySelector('.features-list');
    featuresList.innerHTML = data.features.map(feature => 
        `<li>${feature}</li>`
    ).join('');
    
    // Llenar tecnologías
    const techStack = modal.querySelector('.tech-stack');
    techStack.innerHTML = data.tech.map(tech => 
        `<span class="tag">${tech}</span>`
    ).join('');
    
    // Mostrar el modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Función para cambiar la imagen principal
function changeMainImage(imgSrc, thumbnail) {
    const mainImage = document.querySelector('.modal-main-image');
    mainImage.style.opacity = '0';
    
    setTimeout(() => {
        mainImage.src = imgSrc;
        mainImage.style.opacity = '1';
    }, 200);
    
    // Actualizar thumbnails activos
    document.querySelectorAll('.modal-thumbnails img').forEach(img => {
        img.classList.remove('active');
    });
    thumbnail.classList.add('active');
}

// Cerrar modal
const modalClose = document.querySelector('.modal-close');
const modal = document.getElementById('projectModal');

modalClose.addEventListener('click', () => {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Cerrar modal al hacer click fuera
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Cerrar modal con tecla ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Agregar event listeners a las tarjetas de proyecto
document.querySelectorAll('.project-card').forEach(card => {
    const projectLink = card.querySelector('.project-link');
    const projectType = card.getAttribute('data-project');
    
    // Click en "Ver más detalles"
    projectLink.addEventListener('click', (e) => {
        e.preventDefault();
        openProjectModal(projectType);
    });
    
    // También abrir al hacer click en toda la tarjeta
    card.addEventListener('click', (e) => {
        // No abrir si se hizo click en el link
        if (e.target.classList.contains('project-link')) return;
        openProjectModal(projectType);
    });
});

// Hacer la función global para que funcione desde el HTML
window.changeMainImage = changeMainImage;// Menu Toggle para móvil
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animación del icono hamburguesa
    const spans = menuToggle.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Cerrar menú al hacer click en un link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = menuToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Active link según scroll position
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Animación de aparición de elementos
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            
            // Animar las barras de progreso cuando aparecen
            if (entry.target.classList.contains('skill-item')) {
                const progressBar = entry.target.querySelector('.skill-progress');
                if (progressBar) {
                    progressBar.style.animation = 'none';
                    setTimeout(() => {
                        progressBar.style.animation = 'progressAnimation 1.5s ease-out';
                    }, 100);
                }
            }
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar tarjetas de proyectos
document.querySelectorAll('.project-card').forEach(card => {
    observer.observe(card);
});

// Observar categorías de habilidades
document.querySelectorAll('.skill-category').forEach(category => {
    observer.observe(category);
});

// Observar items de habilidades
document.querySelectorAll('.skill-item').forEach(item => {
    observer.observe(item);
});

// Efecto parallax en el hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    const codeWindow = document.querySelector('.code-window');
    
    if (heroBackground) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
    
    if (codeWindow && scrolled < 800) {
        codeWindow.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
});

// Animación de typing para el código
const codeLines = document.querySelectorAll('.code-line');
let typingDelay = 500;

codeLines.forEach((line, index) => {
    setTimeout(() => {
        line.style.opacity = '1';
    }, typingDelay + (index * 200));
});

// Efecto de partículas en el fondo (opcional - ligero)
function createParticle() {
    const hero = document.querySelector('.hero');
    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.width = '2px';
    particle.style.height = '2px';
    particle.style.background = 'rgba(0, 102, 255, 0.5)';
    particle.style.borderRadius = '50%';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.pointerEvents = 'none';
    particle.style.animation = `particleFloat ${5 + Math.random() * 5}s linear infinite`;
    
    hero.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 10000);
}

// Crear partículas cada cierto tiempo
setInterval(createParticle, 3000);

// Agregar animación de partículas al CSS dinámicamente
const style = document.createElement('style');
style.textContent = `
    @keyframes particleFloat {
        0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
        }
        10% {
            opacity: 0.5;
        }
        90% {
            opacity: 0.5;
        }
        100% {
            transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Form submission
const contactForm = document.querySelector('.contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Aquí puedes agregar la lógica para enviar el formulario
    // Por ahora, solo mostraremos una alerta
    
    const inputs = contactForm.querySelectorAll('input, textarea');
    let isValid = true;
    
    inputs.forEach(input => {
        if (input.value.trim() === '') {
            isValid = false;
            input.style.borderColor = '#ff5f57';
            setTimeout(() => {
                input.style.borderColor = 'rgba(0, 102, 255, 0.1)';
            }, 2000);
        }
    });
    
    if (isValid) {
        // Simular envío exitoso
        const submitBtn = contactForm.querySelector('.btn');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '¡Mensaje Enviado! ✓';
        submitBtn.style.background = 'linear-gradient(135deg, #28ca42 0%, #50fa7b 100%)';
        
        // Limpiar formulario
        contactForm.reset();
        
        // Restaurar botón después de 3 segundos
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = '';
        }, 3000);
    }
});

// Efecto de hover en las tarjetas de proyecto
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Contador animado para las barras de habilidades
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    skillBars.forEach(bar => {
        const targetWidth = bar.style.width;
        bar.style.width = '0%';
        
        setTimeout(() => {
            bar.style.transition = 'width 1.5s ease-out';
            bar.style.width = targetWidth;
        }, 100);
    });
}

// Llamar a la función cuando se hace scroll a la sección de habilidades
const skillsSection = document.querySelector('.skills');
let skillsAnimated = false;

const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !skillsAnimated) {
            animateSkillBars();
            skillsAnimated = true;
        }
    });
}, { threshold: 0.3 });

if (skillsSection) {
    skillsObserver.observe(skillsSection);
}

// Efecto cursor personalizado (opcional)
const cursor = document.createElement('div');
cursor.style.width = '20px';
cursor.style.height = '20px';
cursor.style.border = '2px solid rgba(0, 102, 255, 0.5)';
cursor.style.borderRadius = '50%';
cursor.style.position = 'fixed';
cursor.style.pointerEvents = 'none';
cursor.style.zIndex = '9999';
cursor.style.transition = 'transform 0.15s ease';
cursor.style.transform = 'translate(-50%, -50%)';
document.body.appendChild(cursor);

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Agrandar cursor en elementos interactivos
document.querySelectorAll('a, button, .project-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursor.style.background = 'rgba(0, 102, 255, 0.1)';
    });
    
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursor.style.background = 'transparent';
    });
});

// Prevenir que el cursor personalizado se muestre en móviles
if (window.innerWidth < 768) {
    cursor.style.display = 'none';
}

console.log('🚀 Portfolio cargado correctamente');
console.log('💙 Diseñado con pasión');