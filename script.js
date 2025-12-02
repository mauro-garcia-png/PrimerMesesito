// =====================================================
// ZONA DE EDICIÓN 1: LA HISTORIA
// =====================================================
// Asegúrate de tener las imágenes en la misma carpeta o usar URLs válidas.
const storyData = [
    {
        // Diapositiva 1
        img: "historia1.webp",  // Nombre de tu primera imagen
        text: "Había una vez un hermoso caballero (yo), el cual había sido encerrado por el malvado científico Cantos en la torre más alta de FIEC, su plan era hacerlo repetir una y mil veces Dibujo, haciéndolo pagar 2da matrícula y dejándolo en bancarrota"
    },
    {
        // Diapositiva 2
        img: "historia2.webp", // Nombre de tu segunda imagen
        text: "Pero el malvado científico Cantos no contaba con la astucia de la Doncella Dana, que valientemente trepó la torre y le dijo \"Déjalo mmv\", a lo que Cantos respondió \"Termina con él Dana, tú y yo podemos ser muy felices\" pero Dana sabía que su corazón le pertenecía a Mauro, además ella sabía que Mauro era ampliamente más atractivo que Cantos"
    },
    {
        // Diapositiva 3 (La última antes de jugar)
        img: "historia3.webp", // Nombre de tu tercera imagen
        text: "\" JAMÁS \" dijo Dana, a lo que Cantos respondió \" Ok... Si así lo quieres, tienes que responderme estas 60 preguntas sobre ustedes dos, si respondes todas bien lo dejo libre, esto depende de ti\""
    },
    {
        img:"historia4.webp",
        text: "¿Podrá la Doncella Dana responder las 60 preguntas correctamente y salvar al Jóven Mauro? (son 7 preguntas chill)"
    }
    // Puedes añadir más pasos si quieres {}
];

// =====================================================
// ZONA DE EDICIÓN 2: TUS PREGUNTAS DE TRIVIA
// =====================================================
const myQuestions = [
    {
        question: "Nivel 1: Para romperle el pulgar a cantos y que no pueda agarrar un lapiz jamás... ¿Qué comimos en nuestra primer cita?",
        options: ["Pizza", "Hamburguesas", "Sushi", "Nos comimos los dos jajsja"],
        correctAnswer: 2 // (El Azul es la correcta aquí porque es el índice 0)
    },
    {
        question: "Nivel 2: ¡Da Hee está ayudando a Cantos! ¿Qué banda dije que era mejor que Babasónicos?",
        options: ["Viejas Locas", "Tan Biónica", "Soda Stereo", "Enanitos Verdes"],
        correctAnswer: 1
    },
    {
        question: "Nivel 3: ¡Cantos te está intentando besar! ¿A qué edad aprendió Dana a andar en Bicicleta?",
        options: ["5 años", "12 años", "ajsja no sabe", "7 años"],
        correctAnswer: 2
    },
    {
        question: "Nivel 4: ¡Ya casi me salvas! ¿Con qué apellido confundí al tuyo?",
        options: ["Cajas", "Navajas", "Barbas", "Narvaez"],
        correctAnswer: 3
    },
    {
        question: "Nivel 5: Dale con la silla Dana! ¿Quién dio el primer paso en la relación?",
        options: ["La tercera", "Una más abajo", "Mauro", "ups, te pasaste, sube!"],
        correctAnswer: 2
    },
    {
        question: "Nivel 6: Amor deja de pegarle, ya no se mueve, ¿Cuál es nuestra canción?",
        options: ["Alto Troyanaje", "Tu y yo y tu", "Vitamina", "Bohemian Rhapsody"],
        correctAnswer: 1
    },
    {
        question: "Ya casi amorsito! Esta y ya, ¿Cómo se llamará el primero?",
        options: ["Mauro Issac", "Mauro Valentín", "Mauro Mateo", "Mateo Valentín"],
        correctAnswer: 3
    }
    // Añade las preguntas que quieras...
];

// =====================================================
// LÓGICA DEL JUEGO (NO NECESITAS EDITAR ABAJO)
// =====================================================

let storyIndex = 0;
let currentQuestionIndex = 0;

// Elementos del DOM
const storyScreen = document.getElementById('story-screen');
const storyImg = document.getElementById('story-img');
const storyCaption = document.getElementById('story-caption');
const nextStoryBtn = document.getElementById('next-story-btn');

const quizScreen = document.getElementById('quiz-screen');
const gameOverScreen = document.getElementById('game-over');
const successScreen = document.getElementById('success');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');

// --- LÓGICA DE LA HISTORIA ---

// Inicializar la primera diapositiva de historia al cargar
updateStorySlide();

nextStoryBtn.addEventListener('click', () => {
    storyIndex++;
    // Si aún hay historia, muéstrala. Si se acabó, empieza el juego.
    if (storyIndex < storyData.length) {
        updateStorySlide();
    } else {
        startGame();
    }
});

function updateStorySlide() {
    const currentStory = storyData[storyIndex];
    storyImg.src = currentStory.img;
    storyCaption.textContent = currentStory.text;
    
    // Si es la última diapositiva, cambiamos el texto del botón
    if (storyIndex === storyData.length - 1) {
        nextStoryBtn.textContent = "¡Comenzar la Misión! ▶";
        // Opcional: añadir una clase para hacerlo resaltar más
        nextStoryBtn.classList.add('pulse-animation');
    }
}


// --- LÓGICA DE LA TRIVIA ---

document.getElementById('restart-btn').addEventListener('click', restartGame);

function startGame() {
    storyScreen.classList.add('hidden'); // Ocultar historia
    quizScreen.classList.remove('hidden'); // Mostrar trivia
    currentQuestionIndex = 0;
    showQuestion();
}

function showQuestion() {
    let currentQuestion = myQuestions[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    optionsContainer.innerHTML = ''; 

    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option-btn');
        button.onclick = () => checkAnswer(index);
        optionsContainer.appendChild(button);
    });
}

function checkAnswer(selectedIndex) {
    let currentQuestion = myQuestions[currentQuestionIndex];
    
    if (selectedIndex === currentQuestion.correctAnswer) {
        // Correcto
        currentQuestionIndex++;
        if (currentQuestionIndex < myQuestions.length) {
            showQuestion(); 
        } else {
            showSuccess(); // Ganó
        }
    } else {
        // Incorrecto
        showGameOver();
    }
}

function showGameOver() {
    quizScreen.classList.add('hidden');
    gameOverScreen.classList.remove('hidden');
}

function restartGame() {
    gameOverScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    currentQuestionIndex = 0;
    showQuestion();
}

function showSuccess() {
    quizScreen.classList.add('hidden');
    successScreen.classList.remove('hidden');
}