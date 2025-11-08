// Información detallada para cada fase
const phaseInfo = {
    'preliminary': {
        title: 'Preliminar',
        iconClass: 'phase-preliminary',
        iconText: 'P',
        content: `
            <p>Fase inicial del proceso de arquitectura empresarial donde se establecen los fundamentos y se prepara el terreno para el desarrollo de la arquitectura.</p>
            <p><strong>Actividades principales:</strong></p>
            <ul>
                <li>Definir el marco de trabajo arquitectónico para desarrollar la plataforma ERP modular</li>
                <li>Directores de IntoTouch, desarrolladores, contadores asesores, representantes de PYMES.</li>
                <li>Principios de arquitectura: Modularidad, seguridad, cumplimiento legal colombiano, escalabilidad cloud, facilidad de uso.</li>
                <li>Gobernanza: Se establecerá un comité de arquitectura que evalúe decisiones técnicas y cambios.</li>
                <li>Herramientas: TOGAF, ArchiMate, Jira, GitHub, y marcos ITIL y Scrum para gestión.</li>
            </ul>
            <p>Esta fase asegura que todos los participantes tengan una comprensión común de los objetivos y el enfoque.</p>
        `
    },
    'a': {
        title: 'Vision de Arquitectura',
        iconClass: 'phase-a',
        iconText: 'A',
        content: `
            <p>En esta fase se define la visión de la arquitectura empresarial, estableciendo los objetivos y el alcance del trabajo.</p>
            <p><strong>Actividades principales:</strong></p>
            <ul>
                <li>Objetivo: Crear una visión clara del ERP que automatice procesos contables y administrativos de PYMES.</li>
                <li>Misión: Simplificar la gestión de las PYMES mediante una plataforma ERP segura, local y en la nube.</li>
                <li>Visión: Ser la empresa líder en Colombia en el desarrollo de soluciones de automatización y gestión empresarial basadas en la nube, reconocida por su innovación, accesibilidad y capacidad para transformar digitalmente a las pequeñas y medianas empresas del país.</li>
                <li>Propuesta de valor: ERP modular con cumplimiento tributario colombiano, soporte local y precios accesibles.</li>
                <li>Casos de uso clave: Facturación electrónica, control de inventario, nómina, y reportes financieros automáticos.</li>
            </ul>
            <p>La visión de arquitectura proporciona una base sólida para las decisiones de diseño posteriores.</p>
        `
    },
    'b': {
        title: 'Arquitectura de Negocio',
        iconClass: 'phase-b',
        iconText: 'B',
        content: `
            <p>Se desarrolla la arquitectura del negocio, describiendo la estructura empresarial, los procesos de negocio, la gobernanza y la estrategia.</p>
            <p><strong>Actividades principales:</strong></p>
            <ul>
                <li>Situación actual (AS-IS): PYMES manejan procesos con hojas de cálculo o software básico no integrado.</li>
                <li>Situación futura (TO-BE): Todos los procesos conectados en un ERP cloud con módulos interrelacionados.</li>
                <li>Procesos clave: Contabilidad, compras, ventas, inventario, talento humano, informes tributarios.</li>
                <li>Roles: Administrador, contador, gerente PYME, técnico de soporte.</li>
                <li>Entregables: Diagramas de procesos BPMN, modelo de negocio y catálogos de funciones</li>
            </ul>
            <p>Esta fase se centra en alinear los objetivos de TI con los objetivos del negocio.</p>
        `
    },
    'c': {
        title: 'Arquitectura de Sistemas de Información',
        iconClass: 'phase-c',
        iconText: 'C',
        content: `
            <p>En esta fase se definen las arquitecturas de datos y aplicaciones. Se describen los sistemas de información necesarios para soportar la arquitectura del negocio.</p>
            <p><strong>Actividades principales:</strong></p>
            <ul>
                <li>Bases de datos relacionales (PostgreSQL o MySQL) en la nube.</li>
                <li>Definición de arquitectura de aplicaciones</li>
                <li>Módulos: Contabilidad, Facturación, Inventario, Nómina, CRM.</li>
                <li>Especificación de interfaces entre sistemas</li>
                <li>Identificación de componentes de software reutilizables</li>
            </ul>
            <p>Esta fase asegura que los sistemas de información soporten efectivamente los procesos de negocio.</p>
        `
    },
    'd': {
        title: 'Arquitectura Tecnológica',
        iconClass: 'phase-d',
        iconText: 'D',
        content: `
            <p>Se describe la infraestructura tecnológica necesaria para soportar las arquitecturas de aplicaciones y datos.</p>
            <p><strong>Actividades principales:</strong></p>
            <ul>
                <li>Infraestructura cloud: AWS o Google Cloud con escalado automático.</li>
                <li>Disponibilidad: Arquitectura de microservicios, balanceadores de carga y redundancia.</li>
                <li>Definición de estándares de hardware y software</li>
                <li>Especificación de requisitos de seguridad</li>
                <li>Entregables: Diagrama de arquitectura técnica y especificaciones de plataforma.</li>
            </ul>
            <p>La arquitectura tecnológica proporciona la base para implementar las soluciones de información.</p>
        `
    },
    'e': {
        title: 'Oportunidades y Soluciones',
        iconClass: 'phase-e',
        iconText: 'E',
        content: `
            <p>En esta fase se identifican y evalúan las oportunidades de implementación y se definen las soluciones.</p>
            <p><strong>Actividades principales:</strong></p>
            <ul>
                <li>Oportunidades: Gran demanda de soluciones cloud asequibles para PYMES.</li>
                <li>Soluciones: ERP modular SaaS (Software as a Service) implementado gradualmente.</li>
                <li>Priorización de proyectos</li>
                <li>Creación de plan de implementación de alto nivel</li>
                <li>Evaluación de riesgos y dependencias</li>
            </ul>
            <p>Esta fase conecta la arquitectura con la implementación práctica.</p>
        `
    },
    'f': {
        title: 'Planificación de la Migración',
        iconClass: 'phase-f',
        iconText: 'F',
        content: `
            <p>Se desarrolla un plan detallado para la migración desde el estado actual al estado objetivo de la arquitectura.</p>
            <p><strong>Actividades principales:</strong></p>
            <ul>
                <li>Estrategia: Implementación por fases (mínimo producto viable → módulos adicionales).</li>
                <li>Riesgos: Resistencia de usuarios, cumplimiento normativo, conectividad.</li>
                <li>Plan: Cronograma, recursos y presupuesto del despliegue cloud.</li>
                <li>Definición de hitos y entregables</li>
                <li>Desarrollo de plan de transición detallado</li>
            </ul>
            <p>El plan de migración asegura una transición ordenada hacia la arquitectura objetivo.</p>
        `
    },
    'g': {
        title: 'Gobernanza de la Implementación',
        iconClass: 'phase-g',
        iconText: 'G',
        content: `
            <p>Se establecen los mecanismos de gobierno para supervisar la implementación de la arquitectura.</p>
            <p><strong>Actividades principales:</strong></p>
            <ul>
                <li>Supervisión: Comité de Arquitectura y PMO revisan entregables y cumplimiento.</li>
                <li>Control: Aplicar lineamientos TOGAF y estándares de código.</li>
                <li>Evaluación: Revisión de calidad, pruebas automatizadas, control de versiones.</li>
                <li>Desarrollo de estándares y políticas</li>
                <li>Implementación de controles de calidad</li>
            </ul>
            <p>La gobernanza asegura que la implementación se mantenga alineada con la arquitectura definida.</p>
        `
    },
    'h': {
        title: 'Gestión del Cambio en la Arquitectura',
        iconClass: 'phase-h',
        iconText: 'H',
        content: `
            <p>Se establecen procesos para gestionar los cambios en la arquitectura a lo largo del tiempo.</p>
            <p><strong>Actividades principales:</strong></p>
            <ul>
                <li>Monitoreo continuo: Detección de mejoras o nuevos requerimientos del cliente.</li>
                <li>Gestión del cambio: Aplicación de procesos ITIL (cambio, incidente, mejora).</li>
                <li>Actualización: Revisión anual de la arquitectura y su alineación con los objetivos de negocio.</li>
                <li>Resultados: Plan de evolución del ERP y roadmap de innovación.</li>
            </ul>
            <p>Esta fase asegura que la arquitectura evolucione de manera controlada para seguir siendo relevante.</p>
        `
    }
};

// Elementos del DOM para la sección de arquitectura
const cards = document.querySelectorAll('.card');
const infoPanel = document.getElementById('info-panel');
const infoTitle = document.getElementById('info-title');
const infoContent = document.getElementById('info-content');
const infoIcon = document.getElementById('info-icon');

// Función para mostrar información de una fase
function showPhaseInfo(phaseId) {
    // Remover clase active de todas las cards
    cards.forEach(card => card.classList.remove('active'));
    
    // Agregar clase active a la card seleccionada
    document.getElementById(`card-${phaseId}`).classList.add('active');
    
    // Mostrar información
    const info = phaseInfo[phaseId];
    infoTitle.textContent = info.title;
    infoContent.innerHTML = info.content;
    infoIcon.className = `info-icon ${info.iconClass}`;
    infoIcon.textContent = info.iconText;
    infoPanel.classList.add('active');
}

// Event listeners para las cards
cards.forEach(card => {
    card.addEventListener('click', () => {
        const phaseId = card.id.replace('card-', '');
        showPhaseInfo(phaseId);
    });
});

// Mostrar información inicial
showPhaseInfo('preliminary');

// Funcionalidad del Navbar
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Funcionalidad del Carrusel
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const indicators = document.querySelectorAll('.indicator');
const prevButton = document.querySelector('.carousel-prev');
const nextButton = document.querySelector('.carousel-next');

function showSlide(index) {
    // Asegurar que el índice esté dentro de los límites
    if (index >= slides.length) currentSlide = 0;
    if (index < 0) currentSlide = slides.length - 1;
    
    // Ocultar todas las slides
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    // Mostrar slide actual
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
}

function nextSlide() {
    currentSlide++;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide--;
    showSlide(currentSlide);
}

// Event listeners para controles del carrusel
nextButton.addEventListener('click', nextSlide);
prevButton.addEventListener('click', prevSlide);

// Event listeners para indicadores
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        currentSlide = index;
        showSlide(currentSlide);
    });
});

// Cambio automático de slides cada 5 segundos
setInterval(nextSlide, 5000);

// Smooth scroll para enlaces internos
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

// Formulario de contacto
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Aquí puedes agregar la lógica para enviar el formulario
    const formData = new FormData(this);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    // Simulación de envío exitoso
    alert(`¡Gracias ${name}! Tu mensaje ha sido enviado. Te contactaremos pronto.`);
    this.reset();
});

// Efecto de scroll en navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});