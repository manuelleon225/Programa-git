// ============================================
// BARRA DE PROGRESO DE SCROLL
// ============================================
window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    document.getElementById('progressBar').style.width = scrolled + '%';
});

// ============================================
// BOTÓN VOLVER ARRIBA
// ============================================
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// GENERADOR DE CONTRASEÑAS MEJORADO
// ============================================

// Actualizar el valor del slider
const lengthInput = document.getElementById('length');
const lengthValue = document.getElementById('lengthValue');

lengthInput.addEventListener('input', (e) => {
    lengthValue.textContent = e.target.value;
});

// Función principal de generación
function generarContrasena() {
    const length = parseInt(document.getElementById('length').value);
    const includeUppercase = document.getElementById('uppercase').checked;
    const includeLowercase = document.getElementById('lowercase').checked;
    const includeNumbers = document.getElementById('numbers').checked;
    const includeSymbols = document.getElementById('symbols').checked;

    // Validar que al menos una opción esté seleccionada
    if (!includeUppercase && !includeLowercase && !includeNumbers && !includeSymbols) {
        mostrarMensaje('Por favor, selecciona al menos un tipo de carácter.', 'error');
        return;
    }

    // Construir el conjunto de caracteres
    let caracteres = '';
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    if (includeUppercase) caracteres += uppercase;
    if (includeLowercase) caracteres += lowercase;
    if (includeNumbers) caracteres += numbers;
    if (includeSymbols) caracteres += symbols;

    // Generar la contraseña
    let contrasena = '';
    
    // Asegurar que incluya al menos un carácter de cada tipo seleccionado
    if (includeUppercase) contrasena += uppercase[Math.floor(Math.random() * uppercase.length)];
    if (includeLowercase) contrasena += lowercase[Math.floor(Math.random() * lowercase.length)];
    if (includeNumbers) contrasena += numbers[Math.floor(Math.random() * numbers.length)];
    if (includeSymbols) contrasena += symbols[Math.floor(Math.random() * symbols.length)];

    // Completar el resto de la longitud
    for (let i = contrasena.length; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * caracteres.length);
        contrasena += caracteres[randomIndex];
    }

    // Mezclar la contraseña para mayor seguridad
    contrasena = mezclarString(contrasena);

    // Mostrar resultado
    mostrarContrasena(contrasena);
    
    // Evaluar y mostrar fortaleza
    evaluarFortaleza(contrasena);
}

// Función para mezclar string
function mezclarString(str) {
    const arr = str.split('');
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.join('');
}

// Mostrar contraseña generada
function mostrarContrasena(contrasena) {
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = `
        <div class="password-display">${contrasena}</div>
        <button class="copy-btn" onclick="copiarContrasena('${contrasena}')">
            📋 Copiar
        </button>
    `;
    resultado.style.display = 'flex';
}

// Copiar contraseña al portapapeles
function copiarContrasena(contrasena) {
    navigator.clipboard.writeText(contrasena).then(() => {
        mostrarMensaje('¡Contraseña copiada al portapapeles!', 'success');
    }).catch(err => {
        console.error('Error al copiar:', err);
        mostrarMensaje('Error al copiar la contraseña', 'error');
    });
}

// Evaluar fortaleza de la contraseña
function evaluarFortaleza(contrasena) {
    let fuerza = 0;
    
    // Criterios de fortaleza
    if (contrasena.length >= 8) fuerza += 20;
    if (contrasena.length >= 12) fuerza += 20;
    if (contrasena.length >= 16) fuerza += 10;
    if (/[a-z]/.test(contrasena)) fuerza += 15;
    if (/[A-Z]/.test(contrasena)) fuerza += 15;
    if (/[0-9]/.test(contrasena)) fuerza += 10;
    if (/[^a-zA-Z0-9]/.test(contrasena)) fuerza += 10;
    
    let color, texto;
    
    if (fuerza < 40) {
        color = '#e53935';
        texto = 'Débil';
    } else if (fuerza < 70) {
        color = '#fb8c00';
        texto = 'Media';
    } else {
        color = '#43a047';
        texto = 'Fuerte';
    }
    
    const strengthMeter = document.getElementById('strength-meter');
    strengthMeter.innerHTML = `
        <div class="strength-bar">
            <div class="strength-fill" style="width: ${fuerza}%; background-color: ${color};"></div>
        </div>
        <div class="strength-text" style="color: ${color};">
            Fortaleza: ${texto} (${fuerza}%)
        </div>
    `;
}

// Mostrar mensajes temporales
function mostrarMensaje(mensaje, tipo) {
    const mensajeDiv = document.createElement('div');
    mensajeDiv.textContent = mensaje;
    mensajeDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 8px;
        background: ${tipo === 'success' ? '#43a047' : '#e53935'};
        color: white;
        font-weight: 600;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(mensajeDiv);
    
    setTimeout(() => {
        mensajeDiv.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => mensajeDiv.remove(), 300);
    }, 3000);
}

// ============================================
// QUIZ INTERACTIVO
// ============================================
const preguntasQuiz = [
    {
        pregunta: '¿Cuál es la longitud mínima recomendada para una contraseña segura?',
        opciones: ['6 caracteres', '8 caracteres', '12 caracteres', '20 caracteres'],
        respuestaCorrecta: 2
    },
    {
        pregunta: '¿Qué significa 2FA?',
        opciones: [
            'Two Factor Authentication',
            'Total File Access',
            'Two File Archive',
            'Technical Firewall Application'
        ],
        respuestaCorrecta: 0
    },
    {
        pregunta: '¿Cuál de estos es un tipo de amenaza cibernética?',
        opciones: ['Phishing', 'Swimming', 'Running', 'Walking'],
        respuestaCorrecta: 0
    },
    {
        pregunta: '¿Qué indica el candado en la barra de direcciones del navegador?',
        opciones: [
            'El sitio está bloqueado',
            'Conexión segura HTTPS',
            'Tienes que pagar',
            'El sitio es gratuito'
        ],
        respuestaCorrecta: 1
    },
    {
        pregunta: '¿Qué debes hacer si recibes un email sospechoso?',
        opciones: [
            'Abrirlo inmediatamente',
            'Hacer clic en todos los enlaces',
            'Eliminarlo sin abrir adjuntos',
            'Reenviar a todos tus contactos'
        ],
        respuestaCorrecta: 2
    }
];

let preguntaActual = 0;
let puntaje = 0;

function iniciarQuiz() {
    preguntaActual = 0;
    puntaje = 0;
    mostrarPregunta();
}

function mostrarPregunta() {
    const quizContent = document.getElementById('quiz-content');
    
    if (preguntaActual < preguntasQuiz.length) {
        const pregunta = preguntasQuiz[preguntaActual];
        
        let html = `
            <div class="quiz-question">
                <h3>Pregunta ${preguntaActual + 1} de ${preguntasQuiz.length}</h3>
                <p><strong>${pregunta.pregunta}</strong></p>
                <div class="quiz-options">
        `;
        
        pregunta.opciones.forEach((opcion, index) => {
            html += `
                <div class="quiz-option" onclick="verificarRespuesta(${index})">
                    ${opcion}
                </div>
            `;
        });
        
        html += `
                </div>
            </div>
        `;
        
        quizContent.innerHTML = html;
    } else {
        mostrarResultados();
    }
}

function verificarRespuesta(indiceSeleccionado) {
    const pregunta = preguntasQuiz[preguntaActual];
    const opciones = document.querySelectorAll('.quiz-option');
    
    // Deshabilitar todas las opciones
    opciones.forEach(opcion => {
        opcion.style.pointerEvents = 'none';
    });
    
    // Marcar respuesta correcta e incorrecta
    if (indiceSeleccionado === pregunta.respuestaCorrecta) {
        opciones[indiceSeleccionado].classList.add('correct');
        puntaje++;
        mostrarMensaje('¡Correcto! 🎉', 'success');
    } else {
        opciones[indiceSeleccionado].classList.add('incorrect');
        opciones[pregunta.respuestaCorrecta].classList.add('correct');
        mostrarMensaje('Incorrecto. La respuesta correcta está marcada en verde.', 'error');
    }
    
    // Siguiente pregunta después de 2 segundos
    setTimeout(() => {
        preguntaActual++;
        mostrarPregunta();
    }, 2000);
}

function mostrarResultados() {
    const quizContent = document.getElementById('quiz-content');
    const porcentaje = (puntaje / preguntasQuiz.length) * 100;
    
    let mensaje, emoji;
    if (porcentaje === 100) {
        mensaje = '¡Perfecto! Eres un experto en ciberseguridad';
        emoji = '🏆';
    } else if (porcentaje >= 60) {
        mensaje = '¡Buen trabajo! Tienes buenos conocimientos';
        emoji = '👍';
    } else {
        mensaje = 'Necesitas repasar más el contenido';
        emoji = '📚';
    }
    
    quizContent.innerHTML = `
        <div class="quiz-result" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white;">
            <div style="font-size: 4em; margin-bottom: 20px;">${emoji}</div>
            <p>${mensaje}</p>
            <p style="font-size: 2em; margin: 20px 0;">
                ${puntaje} / ${preguntasQuiz.length}
            </p>
            <p style="font-size: 1.2em;">Porcentaje: ${porcentaje.toFixed(0)}%</p>
            <button class="btn-primary" onclick="iniciarQuiz()" style="margin-top: 20px;">
                🔄 Intentar de nuevo
            </button>
        </div>
    `;
}

// ============================================
// ANIMACIONES DE CSS
// ============================================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// INICIALIZACIÓN AL CARGAR LA PÁGINA
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🔒 Tutorial de Ciberseguridad cargado correctamente');
    
    // Animación de aparición de secciones al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar todas las secciones
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});