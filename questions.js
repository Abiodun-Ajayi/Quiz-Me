const QUESTION_BANK = [
  {
    id: "maths",
    name: "Mathematics",
    icon: "➗",
    questions: [
      {
        question: "What is 7 × 8?",
        options: ["54", "56", "58", "64"],
        answer: "56",
        explanation: "7 × 8 = 56.",
      },
      {
        question: "Solve for x: 2x + 6 = 14",
        options: ["3", "4", "5", "10"],
        answer: "4",
        explanation: "2x = 14 − 6 = 8, so x = 4.",
      },
      {
        question: "What is the square root of 144?",
        options: ["11", "12", "14", "16"],
        answer: "12",
        explanation: "12 × 12 = 144.",
      },
      {
        question: "What do the interior angles of a triangle add up to?",
        options: ["90°", "180°", "270°", "360°"],
        answer: "180°",
        explanation: "The three angles of any triangle always add up to 180°.",
      },
      {
        question: "What is 15% of 200?",
        options: ["15", "20", "30", "35"],
        answer: "30",
        explanation: "15% of 200 = 0.15 × 200 = 30.",
      },
      {
        question: "Which formula gives the area of a circle with radius r?",
        options: ["2πr", "πr²", "πd", "2πr²"],
        answer: "πr²",
        explanation: "Area = πr². 2πr is the circumference.",
      },
      {
        question: "What is the next prime number after 7?",
        options: ["9", "10", "11", "13"],
        answer: "11",
        explanation:
          "8, 9 and 10 can all be divided by smaller numbers; 11 can't.",
      },
      {
        question: "What is the derivative of x²?",
        options: ["x", "2x", "x³/3", "2"],
        answer: "2x",
        explanation:
          "Bring the power down and reduce it by one: d/dx(x²) = 2x.",
      },
      {
        question: "What is the value of π (pi) to 2 decimal places?",
        options: ["3.12", "3.14", "3.16", "3.18"],
        answer: "3.14",
        explanation: "π ≈ 3.14159, so to 2 decimal places it is 3.14.",
      },
      {
        question: "What is the sum of the angles in a quadrilateral?",
        options: ["180°", "270°", "360°", "540°"],
        answer: "360°",
        explanation:
          "The sum of the interior angles of any quadrilateral is 360°.",
      },
      {
        question: "What is the value of 0 factorial (0!)?",
        options: ["0", "1", "Undefined", "Infinity"],
        answer: "1",
        explanation: "By definition, 0! = 1.",
      },
      {
        question: "What is the next number in the sequence: 2, 4, 8, 16, ...?",
        options: ["18", "20", "32", "64"],
        answer: "32",
        explanation: "Each number is multiplied by 2 to get the next one.",
      },
      {
        question: "What is the value of the expression 3² + 4²?",
        options: ["12", "16", "25", "49"],
        answer: "25",
        explanation: "3² = 9, 4² = 16, so 9 + 16 = 25.",
      },
      {
        question:
          "What is the perimeter of a rectangle with length 5 and width 3?",
        options: ["8", "10", "16", "18"],
        answer: "16",
        explanation: "Perimeter = 2(length + width) = 2(5 + 3) = 16.",
      },
      {
        question: "What is the value of sin(90°)?",
        options: ["0", "1/2", "1", "-1"],
        answer: "1",
        explanation: "sin(90°) = 1.",
      },
      {
        question: "What is the value of log₁₀(100)?",
        options: ["1", "2", "10", "100"],
        answer: "2",
        explanation: "log₁₀(100) = 2 because 10² = 100.",
      },
      {
        question: "What is the value of 2³?",
        options: ["4", "6", "8", "10"],
        answer: "8",
        explanation: "2³ = 2 × 2 × 2 = 8.",
      },
    ],
  },
  {
    id: "physics",
    name: "Physics",
    icon: "⚛️",
    questions: [
      {
        question: "What is the SI unit of force?",
        options: ["Joule", "Newton", "Watt", "Pascal"],
        answer: "Newton",
        explanation: "Force is measured in newtons (N); 1 N = 1 kg·m/s².",
      },
      {
        question: "Roughly how fast does light travel in a vacuum?",
        options: ["3 × 10⁴ m/s", "3 × 10⁶ m/s", "3 × 10⁸ m/s", "3 × 10¹⁰ m/s"],
        answer: "3 × 10⁸ m/s",
        explanation: "Light travels at about 300,000,000 m/s.",
      },
      {
        question: "Which equation is Ohm's law?",
        options: ["V = IR", "V = I/R", "V = R/I", "V = I²R"],
        answer: "V = IR",
        explanation: "Voltage = current × resistance.",
      },
      {
        question: "What is the unit of electrical resistance?",
        options: ["Volt", "Ampere", "Ohm", "Farad"],
        answer: "Ohm",
        explanation: "Resistance is measured in ohms (Ω).",
      },
      {
        question: "Which of these is a vector quantity?",
        options: ["Mass", "Speed", "Velocity", "Energy"],
        answer: "Velocity",
        explanation:
          "A vector has size and direction. Velocity is speed in a given direction.",
      },
      {
        question:
          "What is the approximate acceleration due to gravity on Earth?",
        options: ["1.6 m/s²", "8.9 m/s²", "9.8 m/s²", "10.8 m/s²"],
        answer: "9.8 m/s²",
        explanation:
          "g ≈ 9.8 m/s² near Earth's surface. 1.6 m/s² is the Moon's.",
      },
      {
        question: "What kind of energy does a stretched spring store?",
        options: [
          "Kinetic energy",
          "Elastic potential energy",
          "Thermal energy",
          "Chemical energy",
        ],
        answer: "Elastic potential energy",
        explanation:
          "Stretching or squashing a spring stores elastic potential energy.",
      },
      {
        question: "What is frequency measured in?",
        options: ["Hertz", "Decibels", "Tesla", "Henry"],
        answer: "Hertz",
        explanation: "1 hertz (Hz) is one cycle per second.",
      },
      {
        question: "What is the unit of power?",
        options: ["Watt", "Joule", "Newton", "Pascal"],
        answer: "Watt",
        explanation: "Power is measured in watts (W); 1 W = 1 J/s.",
      },
      {
        question:
          "Which law states that for every action there is an equal and opposite reaction?",
        options: [
          "Newton's First Law",
          "Newton's Second Law",
          "Newton's Third Law",
          "Law of Conservation of Energy",
        ],
        answer: "Newton's Third Law",
        explanation:
          "Newton's Third Law states that for every action, there is an equal and opposite reaction.",
      },
      {
        question: "What is the speed of sound in air at room temperature?",
        options: ["343 m/s", "143 m/s", "543 m/s", "243 m/s"],
        answer: "343 m/s",
        explanation:
          "The speed of sound in air at room temperature (20°C) is approximately 343 m/s.",
      },
      {
        question: "What is the chemical symbol for gold?",
        options: ["Au", "Ag", "Gd", "Go"],
        answer: "Au",
        explanation: "Au comes from its Latin name, aurum.",
      },
      {
        question: "Which element has the highest electronegativity?",
        options: ["Oxygen", "Fluorine", "Chlorine", "Nitrogen"],
        answer: "Fluorine",
        explanation:
          "Fluorine is the most electronegative element on the periodic table.",
      },
      {
        question: "What is the atomic number of carbon?",
        options: ["6", "8", "12", "14"],
        answer: "6",
        explanation: "Carbon has 6 protons. 12 is its mass number.",
      },
    ],
  },
  {
    id: "chemistry",
    name: "Chemistry",
    icon: "🧪",
    questions: [
      {
        question: "What is the chemical symbol for sodium?",
        options: ["So", "Sd", "Na", "S"],
        answer: "Na",
        explanation: "Na comes from its Latin name, natrium.",
      },
      {
        question: "What is the pH of pure water at 25°C?",
        options: ["0", "1", "7", "14"],
        answer: "7",
        explanation: "Pure water is neutral, with a pH of 7.",
      },
      {
        question: "What is the atomic number of carbon?",
        options: ["6", "8", "12", "14"],
        answer: "6",
        explanation: "Carbon has 6 protons. 12 is its mass number.",
      },
      {
        question: "Which gas makes up most of Earth's atmosphere?",
        options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Argon"],
        answer: "Nitrogen",
        explanation: "Air is about 78% nitrogen and 21% oxygen.",
      },
      {
        question: "Which of these is a noble gas?",
        options: ["Nitrogen", "Chlorine", "Hydrogen", "Neon"],
        answer: "Neon",
        explanation: "Neon is in Group 0 (18), the unreactive noble gases.",
      },
      {
        question: "What is the chemical formula of table salt?",
        options: ["NaCl", "KCl", "NaOH", "HCl"],
        answer: "NaCl",
        explanation: "Table salt is sodium chloride, NaCl.",
      },
      {
        question: "A solution with a pH below 7 is…",
        options: ["Acidic", "Basic", "Neutral", "Saline"],
        answer: "Acidic",
        explanation:
          "Below 7 is acidic, 7 is neutral, above 7 is basic (alkaline).",
      },
      {
        question: "How many hydrogen atoms are in one molecule of water (H₂O)?",
        options: ["1", "2", "3", "4"],
        answer: "2",
        explanation: "H₂O has 2 hydrogen atoms and 1 oxygen atom.",
      },
      {
        question: "What is the chemical symbol for gold?",
        options: ["Au", "Ag", "Gd", "Go"],
        answer: "Au",
        explanation: "Au comes from its Latin name, aurum.",
      },
      {
        question: "Which element has the highest electronegativity?",
        options: ["Oxygen", "Fluorine", "Chlorine", "Nitrogen"],
        answer: "Fluorine",
        explanation:
          "Fluorine is the most electronegative element in the periodic table.",
      },
      {
        question: "What is the molar mass of water (H₂O)?",
        options: ["16 g/mol", "18 g/mol", "20 g/mol", "22 g/mol"],
        answer: "18 g/mol",
        explanation: "The molar mass of water is 18 g/mol.",
      },
      {
        question: "What is the chemical formula for carbon dioxide?",
        options: ["CO", "CO₂", "C₂O", "C₂O₂"],
        answer: "CO₂",
        explanation: "Carbon dioxide has the chemical formula CO₂.",
      },
      {
        question: "What is the chemical symbol for iron?",
        options: ["Fe", "Ir", "In", "I"],
        answer: "Fe",
        explanation:
          "The chemical symbol for iron is Fe, derived from its Latin name, ferrum.",
      },
      {
        question: "Which of these is a strong acid?",
        options: [
          "Hydrochloric acid",
          "Acetic acid",
          "Carbonic acid",
          "Sulfurous acid",
        ],
        answer: "Hydrochloric acid",
        explanation:
          "Hydrochloric acid is a strong acid that completely dissociates in water.",
      },
      {
        question: "What is the chemical formula for ammonia?",
        options: ["NH₃", "N₂H₄", "NH₄OH", "N₂O₃"],
        answer: "NH₃",
        explanation: "Ammonia has the chemical formula NH₃.",
      },
      {
        question: "What is the chemical symbol for potassium?",
        options: ["K", "P", "Po", "Pt"],
        answer: "K",
        explanation:
          "The chemical symbol for potassium is K, derived from its Latin name, kalium.",
      },
      {
        question: "Which of these is a base?",
        options: [
          "Sodium hydroxide",
          "Hydrochloric acid",
          "Acetic acid",
          "Carbonic acid",
        ],
        answer: "Sodium hydroxide",
        explanation: "Sodium hydroxide is a strong base.",
      },
      {
        question: "What is the chemical formula for sulfuric acid?",
        options: ["H₂SO₄", "HCl", "HNO₃", "H₂CO₃"],
        answer: "H₂SO₄",
        explanation: "Sulfuric acid has the chemical formula H₂SO₄.",
      },
    ],
  },
  {
    id: "biology",
    name: "Biology",
    icon: "🧬",
    questions: [
      {
        question: "Which part of the cell is called its 'powerhouse'?",
        options: ["Nucleus", "Mitochondrion", "Ribosome", "Golgi body"],
        answer: "Mitochondrion",
        explanation:
          "Mitochondria release energy from food through respiration.",
      },
      {
        question: "What process do plants use to make food from sunlight?",
        options: [
          "Respiration",
          "Photosynthesis",
          "Transpiration",
          "Digestion",
        ],
        answer: "Photosynthesis",
        explanation:
          "Plants use light, water and carbon dioxide to make glucose.",
      },
      {
        question: "How many chambers does the human heart have?",
        options: ["2", "3", "4", "5"],
        answer: "4",
        explanation: "Two atria and two ventricles.",
      },
      {
        question: "Which blood cells fight infection?",
        options: [
          "Red blood cells",
          "White blood cells",
          "Platelets",
          "Plasma",
        ],
        answer: "White blood cells",
        explanation:
          "White blood cells attack germs. Platelets help blood clot.",
      },
      {
        question: "What is the largest organ of the human body?",
        options: ["Liver", "Brain", "Skin", "Lungs"],
        answer: "Skin",
        explanation: "The skin is the body's largest organ.",
      },
      {
        question: "What does DNA stand for?",
        options: [
          "Deoxyribonucleic acid",
          "Dinitrogen acid",
          "Deoxyribose nitrate",
          "Dual nucleic acid",
        ],
        answer: "Deoxyribonucleic acid",
        explanation: "DNA (deoxyribonucleic acid) carries genetic information.",
      },
      {
        question: "What causes malaria?",
        options: [
          "A virus",
          "A bacterium",
          "A fungus",
          "The Plasmodium parasite",
        ],
        answer: "The Plasmodium parasite",
        explanation:
          "Plasmodium is spread by the bite of an infected female Anopheles mosquito.",
      },
      {
        question: "What is the basic unit of life?",
        options: ["Atom", "Cell", "Tissue", "Organ"],
        answer: "Cell",
        explanation: "All living things are made of one or more cells.",
      },
      {
        question:
          "Which organ is responsible for pumping blood throughout the body?",
        options: ["Lungs", "Heart", "Kidneys", "Liver"],
        answer: "Heart",
        explanation:
          "The heart is the muscular organ that pumps blood throughout the body.",
      },
      {
        question:
          "What is the process by which plants lose water through their leaves?",
        options: [
          "Photosynthesis",
          "Transpiration",
          "Respiration",
          "Evaporation",
        ],
        answer: "Transpiration",
        explanation:
          "Transpiration is the process by which plants lose water through their leaves.",
      },
      {
        question:
          "Which vitamin is produced when the skin is exposed to sunlight?",
        options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
        answer: "Vitamin D",
        explanation:
          "Vitamin D is produced in the skin when it is exposed to sunlight.",
      },
      {
        question: "What is the main function of red blood cells?",
        options: [
          "Carry oxygen",
          "Fight infection",
          "Clot blood",
          "Produce energy",
        ],
        answer: "Carry oxygen",
        explanation:
          "Red blood cells contain hemoglobin, which binds to oxygen and transports it throughout the body.",
      },
      {
        question:
          "Which organ is responsible for filtering waste from the blood?",
        options: ["Liver", "Kidneys", "Heart", "Lungs"],
        answer: "Kidneys",
        explanation: "The kidneys filter waste products from the blood.",
      },
      {
        question: "What is the largest organ inside the human body?",
        options: ["Skin", "Liver", "Heart", "Lungs"],
        answer: "Skin",
        explanation: "The skin is the largest organ in the human body.",
      },
      {
        question: "Which part of the brain controls balance and coordination?",
        options: ["Cerebrum", "Cerebellum", "Brainstem", "Hypothalamus"],
        answer: "Cerebellum",
        explanation:
          "The cerebellum is responsible for coordinating voluntary movements and maintaining balance.",
      },
      {
        question: "What is the primary function of the respiratory system?",
        options: [
          "Gas exchange",
          "Oxygen transport",
          "Carbon dioxide removal",
          "All of the above",
        ],
        answer: "All of the above",
        explanation:
          "The respiratory system facilitates gas exchange, transports oxygen, and removes carbon dioxide.",
      },
      {
        question: "Which blood type is known as the universal donor?",
        options: ["O-", "O+", "A-", "B-"],
        answer: "O-",
        explanation:
          "O- blood is considered the universal donor type because it can be safely transfused to people with any ABO blood type.",
      },
      {
        question: "What is the main function of the digestive system?",
        options: [
          "Break down food",
          "Absorb nutrients",
          "Eliminate waste",
          "All of the above",
        ],
        answer: "All of the above",
        explanation:
          "The digestive system breaks down food, absorbs nutrients, and eliminates waste.",
      },
      {
        question: "Which organ produces insulin?",
        options: ["Liver", "Pancreas", "Kidneys", "Heart"],
        answer: "Pancreas",
        explanation:
          "The pancreas produces insulin, which helps regulate blood sugar levels.",
      },
      {
        question: "What is the function of the skeletal system?",
        options: [
          "Provide structural support",
          "Protect internal organs",
          "Facilitate movement",
          "All of the above",
        ],
        answer: "All of the above",
        explanation:
          "The skeletal system provides structural support, protects internal organs, and facilitates movement.",
      },
      {
        question: "Which part of the cell contains genetic material?",
        options: [
          "Nucleus",
          "Mitochondria",
          "Ribosomes",
          "Endoplasmic reticulum",
        ],
        answer: "Nucleus",
        explanation: "The nucleus contains the cell's genetic material (DNA).",
      },
    ],
  },
  {
    id: "english",
    name: "English",
    icon: "📖",
    questions: [
      {
        question: "Which word means the same as 'happy'?",
        options: ["Joyful", "Angry", "Tired", "Bored"],
        answer: "Joyful",
        explanation: "'Joyful' is a synonym of 'happy'.",
      },
      {
        question: "Which of these is a noun?",
        options: ["Quickly", "Beautiful", "Lagos", "Run"],
        answer: "Lagos",
        explanation: "'Lagos' names a place, so it is a (proper) noun.",
      },
      {
        question: "What is the plural of 'child'?",
        options: ["Childs", "Children", "Childes", "Childrens"],
        answer: "Children",
        explanation: "'Child' has an irregular plural: 'children'.",
      },
      {
        question: "What is the opposite of 'ancient'?",
        options: ["Old", "Antique", "Modern", "Historic"],
        answer: "Modern",
        explanation: "'Ancient' means very old; 'modern' means new or recent.",
      },
      {
        question: "Which sentence is correct?",
        options: [
          "She don't like rice.",
          "She doesn't like rice.",
          "She not like rice.",
          "She do not likes rice.",
        ],
        answer: "She doesn't like rice.",
        explanation: "'She' takes 'does', so the negative is 'doesn't'.",
      },
      {
        question: "'The sun smiled on us' is an example of…",
        options: ["Simile", "Personification", "Hyperbole", "Alliteration"],
        answer: "Personification",
        explanation:
          "It gives a human action (smiling) to something non-human.",
      },
      {
        question: "What is the past tense of 'go'?",
        options: ["Goed", "Went", "Gone", "Going"],
        answer: "Went",
        explanation:
          "'Went' is the simple past. 'Gone' is the past participle.",
      },
      {
        question: "Which word is spelt correctly?",
        options: ["Acommodate", "Accomodate", "Accommodate", "Acomodate"],
        answer: "Accommodate",
        explanation: "'Accommodate' has a double 'c' and a double 'm'.",
      },
      {
        question: "What is the superlative form of 'good'?",
        options: ["Good", "Better", "Best", "Most good"],
        answer: "Best",
        explanation: "The superlative form of 'good' is 'best'.",
      },
      {
        question: "Which of these is a preposition?",
        options: ["On", "Run", "Beautiful", "Lagos"],
        answer: "On",
        explanation: "'On' is a preposition that shows location or position.",
      },
      {
        question: "What is the plural of 'mouse'?",
        options: ["Mice", "Mouses", "Micees", "Mousers"],
        answer: "Mice",
        explanation: "'Mouse' has an irregular plural: 'mice'.",
      },
      {
        question: "Which sentence is in the passive voice?",
        options: [
          "The dog chased the ball.",
          "The ball was chased by the dog.",
          "The dog is chasing the ball.",
          "The ball chases the dog.",
        ],
        answer: "The ball was chased by the dog.",
        explanation:
          "The passive voice uses 'be' + past participle and focuses on the action's recipient.",
      },
      {
        question: "What is the comparative form of 'happy'?",
        options: ["Happy", "Happier", "Happiest", "More happy"],
        answer: "Happier",
        explanation: "The comparative form of 'happy' is 'happier'.",
      },
      {
        question: "Which of these is an interjection?",
        options: ["Ouch!", "Run", "Beautiful", "Lagos"],
        answer: "Ouch!",
        explanation:
          "An interjection is a word used to express emotion or surprise.",
      },
      {
        question: "What is the past participle of 'write'?",
        options: ["Wrote", "Written", "Writing", "Writen"],
        answer: "Written",
        explanation: "The past participle of 'write' is 'written'.",
      },
      {
        question: "Which of these is a conjunction?",
        options: ["And", "Run", "Beautiful", "Lagos"],
        answer: "And",
        explanation: "A conjunction connects words, phrases, or clauses.",
      },
      {
        question: "What is the plural of 'foot'?",
        options: ["Feet", "Foots", "Foots", "Fet"],
        answer: "Feet",
        explanation: "The plural of 'foot' is 'feet'.",
      },
      {
        question: "Which of these is a pronoun?",
        options: ["He", "Run", "Beautiful", "Lagos"],
        answer: "He",
        explanation: "A pronoun replaces a noun in a sentence.",
      },
      {
        question: "What is the past tense of 'eat'?",
        options: ["Ate", "Eaten", "Eating", "Eats"],
        answer: "Ate",
        explanation: "The past tense of 'eat' is 'ate'.",
      },
    ],
  },
  {
    id: "computing",
    name: "Computer Science",
    icon: "💻",
    questions: [
      {
        question: "What does HTML stand for?",
        options: [
          "HyperText Markup Language",
          "High Tech Modern Language",
          "HyperTool Multi Language",
          "Home Text Markup Language",
        ],
        answer: "HyperText Markup Language",
        explanation: "HTML is the markup language used to structure web pages.",
      },
      {
        question:
          "Which of these is a markup language, not a programming language?",
        options: ["Python", "Java", "HTML", "C++"],
        answer: "HTML",
        explanation:
          "HTML describes structure; it has no logic like loops or conditions.",
      },
      {
        question: "What is 5 written in binary?",
        options: ["100", "101", "110", "111"],
        answer: "101",
        explanation: "101 = 1×4 + 0×2 + 1×1 = 5.",
      },
      {
        question: "What does CPU stand for?",
        options: [
          "Central Processing Unit",
          "Computer Personal Unit",
          "Central Program Utility",
          "Core Power Unit",
        ],
        answer: "Central Processing Unit",
        explanation: "The CPU carries out a program's instructions.",
      },
      {
        question: "Which data structure is First In, First Out (FIFO)?",
        options: ["Stack", "Queue", "Tree", "Graph"],
        answer: "Queue",
        explanation:
          "A queue serves items in the order they arrived. A stack is Last In, First Out.",
      },
      {
        question: "How many bits are in one byte?",
        options: ["4", "8", "16", "32"],
        answer: "8",
        explanation: "1 byte = 8 bits.",
      },
      {
        question:
          "Which JavaScript keyword declares a variable that can't be reassigned?",
        options: ["var", "let", "const", "static"],
        answer: "const",
        explanation: "A 'const' variable can't be given a new value.",
      },
      {
        question: "What is the time complexity of binary search?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
        answer: "O(log n)",
        explanation: "Binary search halves the list at each step.",
      },
      {
        question: "What does CSS stand for?",
        options: ["Cascading Style Sheets"],
        answer: "Cascading Style Sheets",
        explanation: "CSS is used to describe the appearance of HTML elements.",
      },
      {
        question: "Which of these is a programming language?",
        options: ["HTML", "CSS", "JavaScript", "SQL"],
        answer: "JavaScript",
        explanation:
          "JavaScript is a programming language used for web development.",
      },
      {
        question: "What is the main function of an operating system?",
        options: [
          "To manage computer hardware and software resources",
          "To create websites",
          "To design graphics",
          "To play games",
        ],
        answer: "To manage computer hardware and software resources",
        explanation:
          "An operating system controls and coordinates the use of hardware among various applications.",
      },
      {
        question: "What is the purpose of a database?",
        options: [
          "To store and organize data",
          "To create websites",
          "To design graphics",
          "To play games",
        ],
        answer: "To store and organize data",
        explanation:
          "A database is used to store and manage data in an organized manner.",
      },
      {
        question:
          "What is the difference between a compiler and an interpreter?",
        options: [
          "A compiler translates code into machine code before execution, while an interpreter translates it during execution.",
          "A compiler is faster than an interpreter.",
          "A compiler is used for high-level languages, while an interpreter is used for low-level languages.",
          "There is no difference between a compiler and an interpreter.",
        ],
        answer:
          "A compiler translates code into machine code before execution, while an interpreter translates it during execution.",
        explanation:
          "A compiler converts the entire program into machine code at once, while an interpreter converts each line of code as it is executed.",
      },
      {
        question: "What is the purpose of a firewall?",
        options: [
          "To prevent unauthorized access to a network",
          "To create websites",
          "To design graphics",
          "To play games",
        ],
        answer: "To prevent unauthorized access to a network",
        explanation:
          "A firewall acts as a barrier between a trusted internal network and an untrusted external network, such as the internet.",
      },
      {
        question: "What is the difference between RAM and ROM?",
        options: [
          "RAM is volatile, while ROM is non-volatile",
          "RAM is used for storage, while ROM is used for processing",
          "RAM is faster than ROM",
          "There is no difference between RAM and ROM",
        ],
        answer: "RAM is volatile, while ROM is non-volatile",
        explanation:
          "RAM (Random Access Memory) loses its data when the power is turned off, while ROM (Read-Only Memory) retains its data even when the power is off.",
      },
      {
        question: "What is the purpose of an IP address?",
        options: [
          "To identify a device on a network",
          "To create websites",
          "To design graphics",
          "To play games",
        ],
        answer: "To identify a device on a network",
        explanation:
          "An IP address is a unique identifier assigned to each device connected to a network.",
      },
    ],
  },
  {
    id: "economics",
    name: "Economics",
    icon: "📈",
    questions: [
      {
        question:
          "By the law of demand, when price rises, quantity demanded usually…",
        options: ["Rises", "Falls", "Stays the same", "Doubles"],
        answer: "Falls",
        explanation: "Higher prices usually mean people buy less.",
      },
      {
        question: "What is Nigeria's currency?",
        options: ["Cedi", "Rand", "Naira", "Shilling"],
        answer: "Naira",
        explanation: "The naira (₦) is Nigeria's currency.",
      },
      {
        question: "What is inflation?",
        options: [
          "A fall in prices",
          "A general rise in prices over time",
          "A rise in unemployment",
          "An increase in exports",
        ],
        answer: "A general rise in prices over time",
        explanation: "With inflation, the same money buys less than before.",
      },
      {
        question: "What does GDP stand for?",
        options: [
          "Gross Domestic Product",
          "General Development Plan",
          "Government Debt Payment",
          "Gross Daily Profit",
        ],
        answer: "Gross Domestic Product",
        explanation:
          "GDP is the total value of goods and services a country produces.",
      },
      {
        question: "What is opportunity cost?",
        options: [
          "The price of a product",
          "The next best alternative given up",
          "The cost of production",
          "Money saved",
        ],
        answer: "The next best alternative given up",
        explanation: "It's what you miss out on when you make a choice.",
      },
      {
        question: "What is a market with only one seller called?",
        options: ["Oligopoly", "Perfect competition", "Monopoly", "Monopsony"],
        answer: "Monopoly",
        explanation: "A monopoly has one seller. A monopsony has one buyer.",
      },
      {
        question: "In economics, scarcity means…",
        options: [
          "Unlimited resources",
          "Limited resources compared with unlimited wants",
          "No demand",
          "Too many goods",
        ],
        answer: "Limited resources compared with unlimited wants",
        explanation:
          "Scarcity is why people and countries have to make choices.",
      },
      {
        question: "What is a tax on imported goods called?",
        options: ["Subsidy", "Quota", "Tariff", "Dividend"],
        answer: "Tariff",
        explanation: "A tariff makes imports more expensive.",
      },
    ],
  },
  {
    id: "geography",
    name: "Geography",
    icon: "🌍",
    questions: [
      {
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic", "Indian", "Arctic", "Pacific"],
        answer: "Pacific",
        explanation: "The Pacific is the largest and deepest ocean.",
      },
      {
        question: "What is the capital of Nigeria?",
        options: ["Lagos", "Abuja", "Kano", "Ibadan"],
        answer: "Abuja",
        explanation: "Abuja replaced Lagos as the capital in 1991.",
      },
      {
        question: "What is the longest river in Africa?",
        options: ["Niger", "Congo", "Nile", "Zambezi"],
        answer: "Nile",
        explanation: "The Nile is about 6,650 km long.",
      },
      {
        question: "How many continents are there?",
        options: ["5", "6", "7", "8"],
        answer: "7",
        explanation:
          "Africa, Antarctica, Asia, Australia (Oceania), Europe, North America and South America.",
      },
      {
        question:
          "Which imaginary line divides Earth into northern and southern halves?",
        options: [
          "Prime Meridian",
          "Equator",
          "Tropic of Cancer",
          "International Date Line",
        ],
        answer: "Equator",
        explanation: "The Equator is at 0° latitude.",
      },
      {
        question: "What is the largest desert in Africa?",
        options: ["Kalahari", "Namib", "Sahara", "Sahel"],
        answer: "Sahara",
        explanation: "The Sahara covers much of North Africa.",
      },
      {
        question: "Which river meets the Niger at Lokoja?",
        options: ["Benue", "Kaduna", "Ogun", "Cross River"],
        answer: "Benue",
        explanation: "The Niger and Benue meet at Lokoja, Kogi State.",
      },
      {
        question: "In which country is Mount Kilimanjaro?",
        options: ["Kenya", "Uganda", "Ethiopia", "Tanzania"],
        answer: "Tanzania",
        explanation:
          "Kilimanjaro, Africa's highest mountain, is in northern Tanzania.",
      },
    ],
  },
  {
    id: "history",
    name: "History",
    icon: "🏛️",
    questions: [
      {
        question: "In what year did Nigeria gain independence?",
        options: ["1957", "1960", "1963", "1966"],
        answer: "1960",
        explanation:
          "Nigeria became independent from Britain on 1 October 1960.",
      },
      {
        question: "Who was Nigeria's first President?",
        options: [
          "Obafemi Awolowo",
          "Tafawa Balewa",
          "Nnamdi Azikiwe",
          "Ahmadu Bello",
        ],
        answer: "Nnamdi Azikiwe",
        explanation:
          "Azikiwe became President in 1963. Tafawa Balewa was Prime Minister.",
      },
      {
        question: "In what year did World War II end?",
        options: ["1918", "1939", "1945", "1950"],
        answer: "1945",
        explanation: "The war ended in 1945.",
      },
      {
        question: "Who was the first person to walk on the Moon?",
        options: [
          "Yuri Gagarin",
          "Buzz Aldrin",
          "Neil Armstrong",
          "John Glenn",
        ],
        answer: "Neil Armstrong",
        explanation:
          "Neil Armstrong stepped onto the Moon in July 1969. Gagarin was the first person in space.",
      },
      {
        question: "In which country are the Pyramids of Giza?",
        options: ["Sudan", "Egypt", "Morocco", "Ethiopia"],
        answer: "Egypt",
        explanation: "They stand near Cairo, Egypt.",
      },
      {
        question:
          "In what year did Nelson Mandela become President of South Africa?",
        options: ["1990", "1994", "1999", "2004"],
        answer: "1994",
        explanation:
          "Mandela became President after South Africa's first all-race election in 1994.",
      },
      {
        question: "In what year did Nigeria become a republic?",
        options: ["1960", "1963", "1966", "1979"],
        answer: "1963",
        explanation: "Nigeria became a republic on 1 October 1963.",
      },
      {
        question: "In what year did Britain ban the transatlantic slave trade?",
        options: ["1776", "1807", "1833", "1865"],
        answer: "1807",
        explanation:
          "The Slave Trade Act of 1807 banned the trade. Slavery itself was abolished in 1833.",
      },
    ],
  },
  {
    id: "general",
    name: "General Knowledge",
    icon: "💡",
    questions: [
      {
        question: "How many days are in a leap year?",
        options: ["364", "365", "366", "367"],
        answer: "366",
        explanation: "A leap year adds 29 February.",
      },
      {
        question: "What is the largest planet in our solar system?",
        options: ["Saturn", "Jupiter", "Neptune", "Earth"],
        answer: "Jupiter",
        explanation:
          "Jupiter is more than twice as massive as all the other planets put together.",
      },
      {
        question: "Who wrote 'Things Fall Apart'?",
        options: [
          "Wole Soyinka",
          "Chinua Achebe",
          "Chimamanda Ngozi Adichie",
          "Ngũgĩ wa Thiong'o",
        ],
        answer: "Chinua Achebe",
        explanation: "Achebe published it in 1958.",
      },
      {
        question: "How many minutes are in 2 hours?",
        options: ["100", "110", "120", "140"],
        answer: "120",
        explanation: "2 × 60 = 120 minutes.",
      },
      {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Mercury", "Jupiter"],
        answer: "Mars",
        explanation: "Iron oxide (rust) in its soil makes Mars look red.",
      },
      {
        question: "What is the hardest natural substance?",
        options: ["Gold", "Iron", "Diamond", "Quartz"],
        answer: "Diamond",
        explanation:
          "Diamond is pure carbon in a very strong crystal structure.",
      },
      {
        question: "How many sides does a hexagon have?",
        options: ["5", "6", "7", "8"],
        answer: "6",
        explanation: "'Hex' means six.",
      },
      {
        question: "Until what year was Lagos the capital of Nigeria?",
        options: ["1976", "1985", "1991", "1999"],
        answer: "1991",
        explanation: "The capital moved to Abuja in December 1991.",
      },
    ],
  },
];
