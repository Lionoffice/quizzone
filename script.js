const quizzes = {
    science: [
        {
            question: "What is the chemical symbol for gold?",
            options: ["Go", "Gd", "Au", "Ag"],
            correct: 2,
            explanation: "Gold's chemical symbol is Au, derived from the Latin word 'aurum' meaning gold."
        },
        {
            question: "What planet is known as the Red Planet?",
            options: ["Venus", "Mars", "Jupiter", "Saturn"],
            correct: 1,
            explanation: "Mars is called the Red Planet because of its reddish appearance, caused by iron oxide on its surface."
        },
        {
            question: "What is the hardest natural substance on Earth?",
            options: ["Gold", "Iron", "Diamond", "Platinum"],
            correct: 2,
            explanation: "Diamond is the hardest known natural material, scoring 10 on the Mohs scale of mineral hardness."
        },
        {
            question: "How many bones are in the adult human body?",
            options: ["186", "206", "226", "246"],
            correct: 1,
            explanation: "Adults have 206 bones. Babies are born with around 270, but many fuse together as they grow."
        },
        {
            question: "What is the largest organ in the human body?",
            options: ["Heart", "Liver", "Brain", "Skin"],
            correct: 3,
            explanation: "The skin is the largest organ, covering about 2 square meters and accounting for about 16% of body weight."
        },
        {
            question: "What is the speed of light in a vacuum?",
            options: ["300,000 km/s", "150,000 km/s", "500,000 km/s", "1,000,000 km/s"],
            correct: 0,
            explanation: "The speed of light in a vacuum is approximately 300,000 kilometers per second (or 186,000 miles per second)."
        },
        {
            question: "What gas do plants absorb from the atmosphere for photosynthesis?",
            options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
            correct: 2,
            explanation: "Plants absorb carbon dioxide from the atmosphere and use it, along with water and sunlight, to produce glucose and oxygen."
        },
        {
            question: "What is the most abundant gas in Earth's atmosphere?",
            options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
            correct: 2,
            explanation: "Nitrogen makes up about 78% of Earth's atmosphere, making it the most abundant gas."
        },
        {
            question: "What is the powerhouse of the cell?",
            options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi apparatus"],
            correct: 2,
            explanation: "Mitochondria are known as the powerhouse of the cell because they generate most of the cell's supply of adenosine triphosphate (ATP)."
        },
        {
            question: "What is the chemical formula for water?",
            options: ["CO2", "H2O", "NaCl", "O2"],
            correct: 1,
            explanation: "Water's chemical formula is H2O, meaning each water molecule contains two hydrogen atoms and one oxygen atom."
        },
        {
            question: "What is the closest star to Earth?",
            options: ["Alpha Centauri", "Proxima Centauri", "The Sun", "Sirius"],
            correct: 2,
            explanation: "The Sun is the closest star to Earth, at an average distance of about 93 million miles (150 million kilometers)."
        },
        {
            question: "What type of animal is a dolphin?",
            options: ["Fish", "Reptile", "Mammal", "Amphibian"],
            correct: 2,
            explanation: "Dolphins are mammals, not fish. They breathe air, give birth to live young, and nurse their babies with milk."
        },
        {
            question: "What is the study of earthquakes called?",
            options: ["Meteorology", "Seismology", "Geology", "Volcanology"],
            correct: 1,
            explanation: "Seismology is the scientific study of earthquakes and the propagation of elastic waves through the Earth."
        },
        {
            question: "What is the periodic table symbol for oxygen?",
            options: ["Ox", "Og", "O", "On"],
            correct: 2,
            explanation: "Oxygen's chemical symbol is O, derived from the Greek word 'oxy' meaning acid and 'genes' meaning forming."
        },
        {
            question: "How many chambers does the human heart have?",
            options: ["2", "3", "4", "5"],
            correct: 2,
            explanation: "The human heart has four chambers: two atria (upper chambers) and two ventricles (lower chambers)."
        }
    ],
    history: [
        {
            question: "In which year did World War II end?",
            options: ["1943", "1944", "1945", "1946"],
            correct: 2,
            explanation: "World War II ended in 1945 with the surrender of Germany in May and Japan in September."
        },
        {
            question: "Who was the first President of the United States?",
            options: ["Thomas Jefferson", "John Adams", "George Washington", "Benjamin Franklin"],
            correct: 2,
            explanation: "George Washington served as the first U.S. President from 1789 to 1797."
        },
        {
            question: "The Great Wall of China was primarily built to protect against invasions from which direction?",
            options: ["South", "East", "West", "North"],
            correct: 3,
            explanation: "The Great Wall was built to protect against invasions from northern nomadic tribes."
        },
        {
            question: "Which ancient civilization built the Machu Picchu complex?",
            options: ["Aztec", "Maya", "Inca", "Olmec"],
            correct: 2,
            explanation: "The Inca civilization built Machu Picchu in the 15th century high in the Andes Mountains."
        },
        {
            question: "In which year did the Titanic sink?",
            options: ["1910", "1912", "1914", "1916"],
            correct: 1,
            explanation: "The RMS Titanic sank on April 15, 1912, after hitting an iceberg on its maiden voyage."
        },
        {
            question: "Who was the first woman to fly solo across the Atlantic Ocean?",
            options: ["Bessie Coleman", "Amelia Earhart", "Harriet Quimby", "Jacqueline Cochran"],
            correct: 1,
            explanation: "Amelia Earhart became the first woman to fly solo across the Atlantic Ocean in 1932."
        },
        {
            question: "Which empire was ruled by Genghis Khan?",
            options: ["Roman Empire", "Mongol Empire", "Ottoman Empire", "Persian Empire"],
            correct: 1,
            explanation: "Genghis Khan founded and ruled the Mongol Empire, which became the largest contiguous land empire in history."
        },
        {
            question: "In which year did the Berlin Wall fall?",
            options: ["1987", "1988", "1989", "1990"],
            correct: 2,
            explanation: "The Berlin Wall fell on November 9, 1989, marking the end of the Cold War division of Germany."
        },
        {
            question: "Who painted the ceiling of the Sistine Chapel?",
            options: ["Leonardo da Vinci", "Raphael", "Michelangelo", "Donatello"],
            correct: 2,
            explanation: "Michelangelo painted the Sistine Chapel ceiling between 1508 and 1512 under commission from Pope Julius II."
        },
        {
            question: "Which civilization invented the writing system known as hieroglyphics?",
            options: ["Greek", "Roman", "Egyptian", "Mesopotamian"],
            correct: 2,
            explanation: "Ancient Egyptians invented hieroglyphics, a writing system using picture symbols, around 3200 BCE."
        },
        {
            question: "Who wrote the Declaration of Independence?",
            options: ["George Washington", "Benjamin Franklin", "Thomas Jefferson", "John Adams"],
            correct: 2,
            explanation: "Thomas Jefferson was the primary author of the Declaration of Independence, adopted on July 4, 1776."
        },
        {
            question: "The French Revolution began in which year?",
            options: ["1776", "1789", "1799", "1804"],
            correct: 1,
            explanation: "The French Revolution began in 1789 with the storming of the Bastille on July 14."
        },
        {
            question: "Who was the first emperor of Rome?",
            options: ["Julius Caesar", "Augustus", "Nero", "Trajan"],
            correct: 1,
            explanation: "Augustus (formerly Octavian) became the first Roman Emperor in 27 BCE after the fall of the Roman Republic."
        },
        {
            question: "In which year did the first moon landing occur?",
            options: ["1967", "1968", "1969", "1970"],
            correct: 2,
            explanation: "Apollo 11 landed on the moon on July 20, 1969, with Neil Armstrong becoming the first human to walk on its surface."
        },
        {
            question: "Which ancient wonder was located in Alexandria, Egypt?",
            options: ["Hanging Gardens", "Colossus of Rhodes", "Lighthouse of Alexandria", "Mausoleum at Halicarnassus"],
            correct: 2,
            explanation: "The Lighthouse of Alexandria was one of the Seven Wonders of the Ancient World, built on the island of Pharos."
        }
    ],
    geography: [
        {
            question: "What is the largest country in the world by land area?",
            options: ["China", "United States", "Canada", "Russia"],
            correct: 3,
            explanation: "Russia is the largest country, covering over 17 million square kilometers."
        },
        {
            question: "Which river is the longest in the world?",
            options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
            correct: 1,
            explanation: "The Nile River is approximately 6,650 km long, flowing through northeastern Africa."
        },
        {
            question: "What is the capital of Australia?",
            options: ["Sydney", "Melbourne", "Canberra", "Perth"],
            correct: 2,
            explanation: "Canberra is the capital of Australia, chosen as a compromise between Sydney and Melbourne."
        },
        {
            question: "Mount Everest is located in which mountain range?",
            options: ["Alps", "Andes", "Himalayas", "Rockies"],
            correct: 2,
            explanation: "Mount Everest is part of the Himalayas, on the border between Nepal and China."
        },
        {
            question: "Which continent has the most countries?",
            options: ["Asia", "Europe", "Africa", "South America"],
            correct: 2,
            explanation: "Africa has 54 recognized sovereign countries, the most of any continent."
        },
        {
            question: "What is the smallest country in the world?",
            options: ["Monaco", "San Marino", "Vatican City", "Liechtenstein"],
            correct: 2,
            explanation: "Vatican City is the smallest country, covering just 0.44 square kilometers (0.17 square miles)."
        },
        {
            question: "Which desert is the largest in the world?",
            options: ["Gobi Desert", "Sahara Desert", "Arabian Desert", "Antarctic Desert"],
            correct: 3,
            explanation: "The Antarctic Desert is the largest desert in the world, covering about 14 million square kilometers."
        },
        {
            question: "What is the capital of Japan?",
            options: ["Osaka", "Kyoto", "Tokyo", "Yokohama"],
            correct: 2,
            explanation: "Tokyo is the capital of Japan and one of the most populous cities in the world."
        },
        {
            question: "Which country has the most natural lakes?",
            options: ["United States", "Russia", "Canada", "Finland"],
            correct: 2,
            explanation: "Canada has the most natural lakes in the world, with over 890,000 lakes covering 9% of its land area."
        },
        {
            question: "What is the longest mountain range in the world?",
            options: ["Himalayas", "Andes", "Rockies", "Alps"],
            correct: 1,
            explanation: "The Andes is the longest mountain range, stretching about 7,000 kilometers (4,300 miles) along South America's western edge."
        },
        {
            question: "Which ocean is the smallest?",
            options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
            correct: 2,
            explanation: "The Arctic Ocean is the smallest and shallowest of the world's five oceans."
        },
        {
            question: "What is the capital of Brazil?",
            options: ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"],
            correct: 2,
            explanation: "Brasília is the capital of Brazil, planned and built in the 1950s to replace Rio de Janeiro."
        },
        {
            question: "Which country is known as the Land of the Rising Sun?",
            options: ["China", "South Korea", "Japan", "Thailand"],
            correct: 2,
            explanation: "Japan is known as the Land of the Rising Sun because it is one of the first countries to see the sunrise each day."
        },
        {
            question: "What is the largest island in the world?",
            options: ["Borneo", "Madagascar", "Greenland", "New Guinea"],
            correct: 2,
            explanation: "Greenland is the largest island in the world, covering about 2.16 million square kilometers."
        },
        {
            question: "Which city is built on two continents?",
            options: ["Cairo", "Istanbul", "Suez", "Jerusalem"],
            correct: 1,
            explanation: "Istanbul spans both Europe and Asia, connected by the Bosphorus Strait."
        }
    ],
    general: [
        {
            question: "What is the currency of Japan?",
            options: ["Yuan", "Won", "Yen", "Ringgit"],
            correct: 2,
            explanation: "The Japanese Yen (JPY) is the official currency of Japan."
        },
        {
            question: "How many players are on a standard soccer team on the field?",
            options: ["9", "10", "11", "12"],
            correct: 2,
            explanation: "A standard soccer team has 11 players on the field at a time."
        },
        {
            question: "What is the largest ocean on Earth?",
            options: ["Atlantic", "Indian", "Arctic", "Pacific"],
            correct: 3,
            explanation: "The Pacific Ocean is the largest and deepest ocean, covering about 63 million square miles."
        },
        {
            question: "Who painted the Mona Lisa?",
            options: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Donatello"],
            correct: 1,
            explanation: "Leonardo da Vinci painted the Mona Lisa in the early 16th century."
        },
        {
            question: "What is the smallest prime number?",
            options: ["0", "1", "2", "3"],
            correct: 2,
            explanation: "2 is the smallest prime number. A prime number is greater than 1 and only divisible by 1 and itself."
        },
        {
            question: "How many keys are on a standard piano?",
            options: ["68", "78", "88", "98"],
            correct: 2,
            explanation: "A standard piano has 88 keys: 52 white keys and 36 black keys."
        },
        {
            question: "What is the national sport of Japan?",
            options: ["Karate", "Judo", "Sumo", "Baseball"],
            correct: 2,
            explanation: "Sumo is considered Japan's national sport, with a history spanning over 1,500 years."
        },
        {
            question: "How many sides does a hexagon have?",
            options: ["5", "6", "7", "8"],
            correct: 1,
            explanation: "A hexagon has six sides, as indicated by the prefix 'hex' meaning six."
        },
        {
            question: "What is the most spoken language in the world?",
            options: ["English", "Spanish", "Mandarin Chinese", "Hindi"],
            correct: 2,
            explanation: "Mandarin Chinese is the most spoken language, with over 1 billion native speakers."
        },
        {
            question: "How many stripes are on the US flag?",
            options: ["11", "12", "13", "14"],
            correct: 2,
            explanation: "The US flag has 13 stripes, representing the original 13 colonies."
        },
        {
            question: "What is the hardest rock?",
            options: ["Granite", "Marble", "Diamond", "Quartz"],
            correct: 2,
            explanation: "Diamond is the hardest natural material, not technically a rock but a mineral."
        },
        {
            question: "How many days are in a leap year?",
            options: ["364", "365", "366", "367"],
            correct: 2,
            explanation: "A leap year has 366 days, occurring every 4 years to account for the extra quarter-day in Earth's orbit."
        },
        {
            question: "What is the largest mammal in the world?",
            options: ["African Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
            correct: 1,
            explanation: "The Blue Whale is the largest mammal, reaching lengths of up to 100 feet and weights of 200 tons."
        },
        {
            question: "How many letters are in the English alphabet?",
            options: ["24", "25", "26", "27"],
            correct: 2,
            explanation: "The modern English alphabet has 26 letters, from A to Z."
        },
        {
            question: "What is the currency of the United Kingdom?",
            options: ["Euro", "Dollar", "Pound Sterling", "Franc"],
            correct: 2,
            explanation: "The Pound Sterling (£) is the official currency of the United Kingdom."
        }
    ]
};

let currentQuiz = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;

function startQuiz(category) {
    currentQuiz = [...quizzes[category]];
    currentQuestionIndex = 0;
    score = 0;
    selectedAnswer = null;
    
    const main = document.querySelector('main');
    main.innerHTML = `
        <div class="quiz-container">
            <div class="quiz-header">
                <div class="progress">Question 1 of ${currentQuiz.length}</div>
                <div class="score">Score: 0</div>
            </div>
            <div class="question">${currentQuiz[0].question}</div>
            <div class="options" id="options"></div>
            <div class="explanation" id="explanation"></div>
            <div class="quiz-buttons">
                <button class="quiz-button next-button" id="nextBtn" onclick="nextQuestion()" disabled>Next</button>
            </div>
        </div>
    `;
    
    renderOptions();
}

function renderOptions() {
    const optionsContainer = document.getElementById('options');
    const currentQuestion = currentQuiz[currentQuestionIndex];
    
    optionsContainer.innerHTML = currentQuestion.options.map((option, index) => `
        <div class="option" onclick="selectAnswer(${index})" data-index="${index}">${option}</div>
    `).join('');
}

function selectAnswer(index) {
    if (selectedAnswer !== null) return;
    
    selectedAnswer = index;
    const currentQuestion = currentQuiz[currentQuestionIndex];
    const options = document.querySelectorAll('.option');
    
    options.forEach((option, i) => {
        option.classList.remove('selected');
        if (i === currentQuestion.correct) {
            option.classList.add('correct');
        } else if (i === index && index !== currentQuestion.correct) {
            option.classList.add('incorrect');
        }
    });
    
    if (index === currentQuestion.correct) {
        score++;
        document.querySelector('.score').textContent = `Score: ${score}`;
    }
    
    const explanation = document.getElementById('explanation');
    explanation.innerHTML = `<strong>${index === currentQuestion.correct ? 'Correct!' : 'Incorrect!'}</strong><br><br>${currentQuestion.explanation}`;
    explanation.classList.add('show');
    
    document.getElementById('nextBtn').disabled = false;
}

function nextQuestion() {
    currentQuestionIndex++;
    selectedAnswer = null;
    
    if (currentQuestionIndex >= currentQuiz.length) {
        showResults();
        return;
    }
    
    const main = document.querySelector('main');
    const currentQuestion = currentQuiz[currentQuestionIndex];
    
    main.innerHTML = `
        <div class="quiz-container">
            <div class="quiz-header">
                <div class="progress">Question ${currentQuestionIndex + 1} of ${currentQuiz.length}</div>
                <div class="score">Score: ${score}</div>
            </div>
            <div class="question">${currentQuestion.question}</div>
            <div class="options" id="options"></div>
            <div class="explanation" id="explanation"></div>
            <div class="quiz-buttons">
                <button class="quiz-button next-button" id="nextBtn" onclick="nextQuestion()" disabled>Next</button>
            </div>
        </div>
    `;
    
    renderOptions();
}

function showResults() {
    const percentage = Math.round((score / currentQuiz.length) * 100);
    let message = '';
    
    if (percentage === 100) {
        message = "Perfect score! You're a quiz master! 🏆";
    } else if (percentage >= 80) {
        message = "Excellent work! You really know your stuff! 🌟";
    } else if (percentage >= 60) {
        message = "Good job! Keep learning and improving! 📚";
    } else if (percentage >= 40) {
        message = "Not bad! There's always room to learn more! 💪";
    } else {
        message = "Keep practicing! Every mistake is a learning opportunity! 🎯";
    }
    
    const main = document.querySelector('main');
    main.innerHTML = `
        <div class="results-container">
            <h1>Quiz Complete!</h1>
            <div class="final-score">${score}/${currentQuiz.length}</div>
            <div class="score-message">${message}</div>
            <a href="index.html" class="results-button">Back to Home</a>
            <a href="javascript:location.reload()" class="results-button">Try Again</a>
        </div>
    `;
}