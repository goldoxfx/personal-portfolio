/* 
   =========================================
   JUVAN SAN PORTFOLIO - LOGIC & INTERACTIONS
   =========================================
*/

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. CUSTOM CURSOR
       ========================================== */
    const cursor = document.querySelector('.custom-cursor');
    const follower = document.querySelector('.custom-cursor-follower');
    
    // Check if device is desktop / supports touch
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (isTouchDevice) {
        if (cursor) cursor.style.display = 'none';
        if (follower) follower.style.display = 'none';
    } else {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            // Slightly delayed follower
            setTimeout(() => {
                follower.style.left = e.clientX + 'px';
                follower.style.top = e.clientY + 'px';
            }, 50);
        });

        // Hover expansions
        const hoverables = document.querySelectorAll('a, button, .timeline-clip, .beat-pad, .option-btn, .filter-btn, .cover-interactive-tag');
        hoverables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
                cursor.style.backgroundColor = '#e5a93b';
                follower.style.transform = 'translate(-50%, -50%) scale(1.2)';
                follower.style.borderColor = 'rgba(255, 94, 54, 0.8)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                cursor.style.backgroundColor = '#ff5e36';
                follower.style.transform = 'translate(-50%, -50%) scale(1)';
                follower.style.borderColor = 'rgba(255, 255, 255, 0.2)';
            });
        });
    }

    /* ==========================================
       2. SCROLL PROGRESS BAR & ACTIVE NAV
       ========================================== */
    const progressBar = document.getElementById('progressBar');
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Progress Bar
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        if (progressBar) progressBar.style.width = scrolled + '%';

        // Active Section Navigation Links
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
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================
       3. 3D PARALLAX MAGAZINE TILT EFFECT
       ========================================== */
    const magazineCard = document.getElementById('magazineCover');
    const glare = document.querySelector('.magazine-glare');

    if (magazineCard) {
        magazineCard.addEventListener('mousemove', (e) => {
            const rect = magazineCard.getBoundingClientRect();
            const x = e.clientX - rect.left; // x coordinate inside element
            const y = e.clientY - rect.top;  // y coordinate inside element
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate rotation angles (max 15 deg)
            const rotateX = ((centerY - y) / centerY) * 15;
            const rotateY = ((x - centerX) / centerX) * 15;
            
            // Calculate glare angle
            const glareAngle = Math.atan2(y - centerY, x - centerX) * (180 / Math.PI);
            const glareOpacity = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2)) / (rect.width * 0.8);
            
            magazineCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
            if (glare) {
                glare.style.background = `linear-gradient(${glareAngle - 45}deg, rgba(255,255,255,${glareOpacity * 0.25}) 0%, rgba(255,255,255,0) 60%, rgba(0,0,0,0.5) 100%)`;
            }
        });

        magazineCard.addEventListener('mouseleave', () => {
            magazineCard.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
            if (glare) {
                glare.style.background = `linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 50%, rgba(0,0,0,0.5) 100%)`;
            }
        });
    }

    /* ==========================================
       4. HERO COVER FILTER CONTROLS
       ========================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const magazineImage = document.getElementById('magazineImage');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            
            // Remove previous filter classes
            magazineImage.className = 'magazine-img';
            
            if (filter !== 'normal') {
                magazineImage.classList.add(`filter-${filter}`);
            }
        });
    });

    /* ==========================================
       5. EDUCATION / TALENTS INTERACTIVE WIDGETS
       ========================================== */
    
    // -- ART SLIDER --
    const sketchSlides = document.querySelectorAll('.sketch-slide');
    const prevBtn = document.querySelector('.sketch-nav-btn.prev');
    const nextBtn = document.querySelector('.sketch-nav-btn.next');
    const counterDisplay = document.querySelector('.sketch-counter');
    let currentSlide = 0;

    function updateSlides() {
        sketchSlides.forEach((slide, index) => {
            slide.classList.remove('active');
            if (index === currentSlide) {
                slide.classList.add('active');
            }
        });
        if (counterDisplay) {
            counterDisplay.textContent = `${currentSlide + 1} / ${sketchSlides.length}`;
        }
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            currentSlide = (currentSlide === 0) ? sketchSlides.length - 1 : currentSlide - 1;
            updateSlides();
        });

        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            currentSlide = (currentSlide === sketchSlides.length - 1) ? 0 : currentSlide + 1;
            updateSlides();
        });
    }

    // -- EDITING WIDGET --
    const playTimelineBtn = document.getElementById('playTimelineBtn');
    const monitorScreen = document.getElementById('monitorScreen');
    const currentClipLabel = document.getElementById('currentClipLabel');
    const timelineTimeDisplay = document.getElementById('timelineTime');
    const timelineClips = document.querySelectorAll('.timeline-clip');
    let timelineInterval = null;
    let isTimelinePlaying = false;
    let timelineSeconds = 0;

    const clipTimeline = [
        { label: 'Establishing Shot', start: 0, end: 4, class: 'clip-1' },
        { label: 'The Chase Sequence', start: 4, end: 8, class: 'clip-2' },
        { label: 'Plot Reveal Close-up', start: 8, end: 11, class: 'clip-3' }
    ];

    function updateTimelineMonitor(seconds) {
        // Find corresponding clip
        const activeClip = clipTimeline.find(clip => seconds >= clip.start && seconds < clip.end) || clipTimeline[clipTimeline.length - 1];
        
        // Update label
        if (currentClipLabel) currentClipLabel.textContent = `${activeClip.label} (${seconds}s)`;
        
        // Highlight corresponding timeline visual clip
        timelineClips.forEach(clip => {
            clip.classList.remove('active');
            if (clip.getAttribute('data-clip') === activeClip.label) {
                clip.classList.add('active');
            }
        });

        // Time string update
        const formatTime = (sec) => `0:${sec < 10 ? '0' + sec : sec}`;
        if (timelineTimeDisplay) timelineTimeDisplay.textContent = formatTime(seconds);
    }

    if (playTimelineBtn) {
        playTimelineBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (isTimelinePlaying) {
                // Pause Playback
                clearInterval(timelineInterval);
                playTimelineBtn.innerHTML = '<i class="fas fa-play"></i> Play Timeline';
                isTimelinePlaying = false;
            } else {
                // Start Playback
                playTimelineBtn.innerHTML = '<i class="fas fa-pause"></i> Pause Playback';
                isTimelinePlaying = true;
                
                // If it reached end, reset
                if (timelineSeconds >= 11) {
                    timelineSeconds = 0;
                }

                timelineInterval = setInterval(() => {
                    timelineSeconds++;
                    if (timelineSeconds > 11) {
                        clearInterval(timelineInterval);
                        playTimelineBtn.innerHTML = '<i class="fas fa-play"></i> Play Timeline';
                        isTimelinePlaying = false;
                        timelineSeconds = 11;
                    }
                    updateTimelineMonitor(timelineSeconds);
                }, 1000);
            }
        });
    }

    // Allow clicking clips to jump to their starting times
    timelineClips.forEach(clip => {
        clip.addEventListener('click', (e) => {
            e.stopPropagation();
            const timeStr = clip.getAttribute('data-time');
            const seconds = parseInt(timeStr.split(':')[1]);
            timelineSeconds = seconds;
            updateTimelineMonitor(timelineSeconds);
        });
    });

    // -- DANCE BEAT WIDGET --
    const beatPads = document.querySelectorAll('.beat-pad');
    const danceVisualizer = document.getElementById('danceVisualizer');
    const visualizerBars = document.querySelectorAll('.dance-visualizer .bar');
    let danceInterval = null;

    beatPads.forEach(pad => {
        pad.addEventListener('click', (e) => {
            e.stopPropagation();
            
            // Add visual beat pad active class
            pad.classList.add('active-beat');
            setTimeout(() => pad.classList.remove('active-beat'), 250);
            
            // Trigger visualizer bars high-energy motion
            if (danceVisualizer) danceVisualizer.classList.add('playing');
            
            // Randomize bar heights
            visualizerBars.forEach(bar => {
                const heightPercentage = Math.floor(Math.random() * 80) + 20; // 20% to 100%
                bar.style.height = `${heightPercentage}%`;
            });

            // Keep visualizer pulsing for 1 second
            clearTimeout(danceInterval);
            danceInterval = setTimeout(() => {
                if (danceVisualizer) danceVisualizer.classList.remove('playing');
                visualizerBars.forEach(bar => {
                    bar.style.height = '10%';
                });
            }, 1000);
        });
    });


    /* ==========================================
       6. CINEMA QUEST (INDIAN MOVIE PUZZLES)
       ========================================== */
    const puzzleTabs = document.querySelectorAll('.console-tab');
    const puzzleContents = document.querySelectorAll('.puzzle-content');
    const gameScoreDisplay = document.getElementById('gameScore');
    const victoryScreen = document.getElementById('victoryScreen');
    const finalScoreDisplay = document.getElementById('finalScore');
    const btnUnlockAmbition = document.getElementById('btn-unlock-ambition');
    const btnResetPuzzle = document.getElementById('btn-reset-puzzle');

    // Puzzle data structures
    const p1Questions = [
        { emoji: '🦁👑🔥', answer: ['baahubali', 'bahubali'], hint: 'Epic action drama directed by S. S. Rajamouli starring Prabhas.' },
        { emoji: '3️⃣🤡📚', answer: ['3 idiots', 'three idiots', '3idiots'], hint: 'Aamir Khan stars in this story about engineering college life.' },
        { emoji: '🏆🏏🇬🇧', answer: ['lagaan', 'lagan'], hint: 'Revolves around villagers playing cricket against British officers.' }
    ];

    const p2Questions = [
        { scrambled: 'AJAMLUROI', answer: ['rajamouli', 's.s. rajamouli', 'ss rajamouli'], hint: 'He directed the Baahubali franchise, Eega, and RRR.' },
        { scrambled: 'MTINAAMRN', answer: ['mani ratnam', 'maniratnam'], hint: 'Director of classic films Roja, Bombay, and Ponniyin Selvan.' },
        { scrambled: 'JITSRAAYTA', answer: ['satyajit ray', 'satyajitray'], hint: 'Oscar recipient and master director behind the Apu Trilogy.' }
    ];

    const p3Questions = [
        { 
            dialogue: '"Mogambo khush hua!"', 
            options: ['Sholay', 'Mr. India', 'Don', 'Deewaar'], 
            correct: 'Mr. India', 
            hint: 'Features Anil Kapoor as an invisible hero and Amrish Puri as Mogambo.' 
        },
        { 
            dialogue: '"Rishte mein toh hum tumhare baap lagte hain, naam hai Shahenshah."', 
            options: ['Coolie', 'Zanjeer', 'Shahenshah', 'Sholay'], 
            correct: 'Shahenshah', 
            hint: 'Starring Amitabh Bachchan in an iconic metal-sleeved jacket.' 
        },
        { 
            dialogue: '"Senorita, bade bade deshon mein aisi chhoti chhoti baatein hoti rehti hain."', 
            options: ['Kuch Kuch Hota Hai', 'Dilwale Dulhania Le Jayenge', 'Kal Ho Naa Ho', 'Mohabbatein'], 
            correct: 'Dilwale Dulhania Le Jayenge', 
            hint: 'The legendary 90s romance starring Shah Rukh Khan and Kajol.' 
        }
    ];

    // Game state tracking
    let gameState = {
        score: 0,
        p1Index: 0,
        p2Index: 0,
        p3Index: 0,
        p1Solved: false,
        p2Solved: false,
        p3Solved: false,
        completedPuzzlesCount: 0
    };

    // Initialize Puzzle 1 display
    function setupPuzzle1() {
        const q = p1Questions[gameState.p1Index];
        const emojiDisplay = document.getElementById('emojiContainer');
        const hintText = document.getElementById('p1-hint-text');
        const input = document.getElementById('p1-input');
        const feedback = document.getElementById('p1-feedback');
        const progress = document.getElementById('p1-progress');

        if (emojiDisplay) emojiDisplay.textContent = q.emoji;
        if (hintText) {
            hintText.textContent = q.hint;
            hintText.style.display = 'none';
        }
        if (input) {
            input.value = '';
            input.disabled = false;
        }
        if (feedback) feedback.textContent = '';
        if (progress) {
            const currentPct = ((gameState.p1Index + 1) / p1Questions.length) * 100;
            progress.style.width = `${currentPct}%`;
            progress.textContent = `Question ${gameState.p1Index + 1} of ${p1Questions.length}`;
        }
    }

    // Initialize Puzzle 2 display
    function setupPuzzle2() {
        const q = p2Questions[gameState.p2Index];
        const letterContainer = document.getElementById('anagramLetterContainer');
        const scrambledText = document.getElementById('anagramScrambledText');
        const hintText = document.getElementById('p2-hint-text');
        const input = document.getElementById('p2-input');
        const feedback = document.getElementById('p2-feedback');
        const progress = document.getElementById('p2-progress');

        if (scrambledText) scrambledText.textContent = `Scrambled: "${q.scrambled}"`;
        if (letterContainer) {
            letterContainer.innerHTML = '';
            q.scrambled.split('').forEach(char => {
                const span = document.createElement('span');
                span.className = 'letter';
                span.textContent = char;
                letterContainer.appendChild(span);
            });
        }
        if (hintText) {
            hintText.textContent = q.hint;
            hintText.style.display = 'none';
        }
        if (input) {
            input.value = '';
            input.disabled = false;
        }
        if (feedback) feedback.textContent = '';
        if (progress) {
            const currentPct = ((gameState.p2Index + 1) / p2Questions.length) * 100;
            progress.style.width = `${currentPct}%`;
            progress.textContent = `Question ${gameState.p2Index + 1} of ${p2Questions.length}`;
        }
    }

    // Initialize Puzzle 3 display
    function setupPuzzle3() {
        const q = p3Questions[gameState.p3Index];
        const dialogueText = document.getElementById('dialogueText');
        const optionsContainer = document.getElementById('dialogueOptionsContainer');
        const hintText = document.getElementById('p3-hint-text');
        const feedback = document.getElementById('p3-feedback');
        const progress = document.getElementById('p3-progress');

        if (dialogueText) dialogueText.textContent = q.dialogue;
        if (hintText) {
            hintText.textContent = q.hint;
            hintText.style.display = 'none';
        }
        if (feedback) feedback.textContent = '';
        
        if (optionsContainer) {
            optionsContainer.innerHTML = '';
            q.options.forEach(opt => {
                const btn = document.createElement('button');
                btn.className = 'option-btn';
                btn.textContent = opt;
                btn.setAttribute('data-option', opt);
                btn.addEventListener('click', () => handleDialogueSelect(opt, btn));
                optionsContainer.appendChild(btn);
            });
        }

        if (progress) {
            const currentPct = ((gameState.p3Index + 1) / p3Questions.length) * 100;
            progress.style.width = `${currentPct}%`;
            progress.textContent = `Question ${gameState.p3Index + 1} of ${p3Questions.length}`;
        }
    }

    // Tab switcher
    puzzleTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            puzzleTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const pNum = tab.getAttribute('data-puzzle');
            puzzleContents.forEach(c => c.classList.remove('active'));
            document.getElementById(`puzzle-content-${pNum}`).classList.add('active');
        });
    });

    // Hint buttons click events
    document.getElementById('p1-hint-btn')?.addEventListener('click', () => {
        const h = document.getElementById('p1-hint-text');
        if (h) h.style.display = h.style.display === 'block' ? 'none' : 'block';
    });

    document.getElementById('p2-hint-btn')?.addEventListener('click', () => {
        const h = document.getElementById('p2-hint-text');
        if (h) h.style.display = h.style.display === 'block' ? 'none' : 'block';
    });

    document.getElementById('p3-hint-btn')?.addEventListener('click', () => {
        const h = document.getElementById('p3-hint-text');
        if (h) h.style.display = h.style.display === 'block' ? 'none' : 'block';
    });

    // Scoring & Score updating
    function addScore(points) {
        gameState.score += points;
        if (gameScoreDisplay) gameScoreDisplay.textContent = gameState.score;
    }

    // Submit handler for Puzzle 1 (Emojis)
    const p1SubmitBtn = document.getElementById('p1-submit-btn');
    const p1Input = document.getElementById('p1-input');
    const p1Feedback = document.getElementById('p1-feedback');

    function checkPuzzle1() {
        if (gameState.p1Solved) return;
        const q = p1Questions[gameState.p1Index];
        const val = p1Input.value.trim().toLowerCase();

        if (val === '') return;

        // Compare logic (includes multiple correct spellings)
        const isCorrect = q.answer.some(ans => val === ans);

        if (isCorrect) {
            p1Feedback.className = 'feedback-msg correct';
            p1Feedback.textContent = 'CORRECT! +15 Points';
            p1Input.disabled = true;
            addScore(15);
            
            setTimeout(() => {
                gameState.p1Index++;
                if (gameState.p1Index < p1Questions.length) {
                    setupPuzzle1();
                } else {
                    // Completed Puzzle 1
                    gameState.p1Solved = true;
                    p1Feedback.textContent = 'PUZZLE COMPLETE! Try the next tab.';
                    p1Input.disabled = true;
                    checkGameCompletion();
                }
            }, 1500);
        } else {
            p1Feedback.className = 'feedback-msg incorrect';
            p1Feedback.textContent = 'INCORRECT. Try again!';
            setTimeout(() => {
                p1Feedback.textContent = '';
            }, 1500);
        }
    }

    p1SubmitBtn?.addEventListener('click', checkPuzzle1);
    p1Input?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkPuzzle1();
    });

    // Submit handler for Puzzle 2 (Anagrams)
    const p2SubmitBtn = document.getElementById('p2-submit-btn');
    const p2Input = document.getElementById('p2-input');
    const p2Feedback = document.getElementById('p2-feedback');

    function checkPuzzle2() {
        if (gameState.p2Solved) return;
        const q = p2Questions[gameState.p2Index];
        const val = p2Input.value.trim().toLowerCase();

        if (val === '') return;

        const isCorrect = q.answer.some(ans => val === ans);

        if (isCorrect) {
            p2Feedback.className = 'feedback-msg correct';
            p2Feedback.textContent = 'CORRECT! +15 Points';
            p2Input.disabled = true;
            addScore(15);
            
            setTimeout(() => {
                gameState.p2Index++;
                if (gameState.p2Index < p2Questions.length) {
                    setupPuzzle2();
                } else {
                    // Completed Puzzle 2
                    gameState.p2Solved = true;
                    p2Feedback.textContent = 'PUZZLE COMPLETE! Try the next tab.';
                    p2Input.disabled = true;
                    checkGameCompletion();
                }
            }, 1500);
        } else {
            p2Feedback.className = 'feedback-msg incorrect';
            p2Feedback.textContent = 'INCORRECT. Try again!';
            setTimeout(() => {
                p2Feedback.textContent = '';
            }, 1500);
        }
    }

    p2SubmitBtn?.addEventListener('click', checkPuzzle2);
    p2Input?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkPuzzle2();
    });

    // Option selected for Puzzle 3 (Dialogue)
    function handleDialogueSelect(selectedOption, clickedBtn) {
        if (gameState.p3Solved) return;
        const q = p3Questions[gameState.p3Index];
        const optionsContainer = document.getElementById('dialogueOptionsContainer');
        const feedback = document.getElementById('p3-feedback');
        
        // Disable all option buttons
        const optionBtns = optionsContainer.querySelectorAll('.option-btn');
        optionBtns.forEach(btn => btn.disabled = true);

        const isCorrect = selectedOption === q.correct;

        if (isCorrect) {
            clickedBtn.classList.add('selected-correct');
            feedback.className = 'feedback-msg correct';
            feedback.textContent = 'CORRECT! +20 Points';
            addScore(20);
            
            setTimeout(() => {
                gameState.p3Index++;
                if (gameState.p3Index < p3Questions.length) {
                    setupPuzzle3();
                } else {
                    // Completed Puzzle 3
                    gameState.p3Solved = true;
                    feedback.textContent = 'PUZZLE COMPLETE!';
                    checkGameCompletion();
                }
            }, 1500);
        } else {
            clickedBtn.classList.add('selected-incorrect');
            feedback.className = 'feedback-msg incorrect';
            feedback.textContent = `INCORRECT. Correct answer: ${q.correct}`;
            
            // Highlight the correct one
            optionBtns.forEach(btn => {
                if (btn.getAttribute('data-option') === q.correct) {
                    btn.classList.add('selected-correct');
                }
            });

            setTimeout(() => {
                gameState.p3Index++;
                if (gameState.p3Index < p3Questions.length) {
                    setupPuzzle3();
                } else {
                    gameState.p3Solved = true;
                    feedback.textContent = 'PUZZLE COMPLETE!';
                    checkGameCompletion();
                }
            }, 2500);
        }
    }

    // Check overall game completion
    function checkGameCompletion() {
        if (gameState.p1Solved && gameState.p2Solved && gameState.p3Solved) {
            // Trigger victory
            setTimeout(() => {
                if (finalScoreDisplay) finalScoreDisplay.textContent = gameState.score;
                if (victoryScreen) victoryScreen.classList.add('active');
                
                // Fire fireworks confetti!
                const duration = 4 * 1000;
                const end = Date.now() + duration;

                (function frame() {
                    confetti({
                        particleCount: 5,
                        angle: 60,
                        spread: 55,
                        origin: { x: 0 },
                        colors: ['#ff5e36', '#e5a93b', '#ffffff']
                    });
                    confetti({
                        particleCount: 5,
                        angle: 120,
                        spread: 55,
                        origin: { x: 1 },
                        colors: ['#ff5e36', '#e5a93b', '#ffffff']
                    });

                    if (Date.now() < end) {
                        requestAnimationFrame(frame);
                    }
                }());
            }, 1000);
        }
    }

    // Unlock Director's Cut button redirects
    btnUnlockAmbition?.addEventListener('click', () => {
        window.location.hash = '#ambition';
        if (victoryScreen) victoryScreen.classList.remove('active');
    });

    // Reset game logic
    function resetGame() {
        gameState = {
            score: 0,
            p1Index: 0,
            p2Index: 0,
            p3Index: 0,
            p1Solved: false,
            p2Solved: false,
            p3Solved: false,
            completedPuzzlesCount: 0
        };
        
        if (gameScoreDisplay) gameScoreDisplay.textContent = 0;
        if (victoryScreen) victoryScreen.classList.remove('active');

        // Reset tabs
        puzzleTabs.forEach(t => t.classList.remove('active'));
        puzzleTabs[0].classList.add('active');
        puzzleContents.forEach(c => c.classList.remove('active'));
        puzzleContents[0].classList.add('active');

        setupPuzzle1();
        setupPuzzle2();
        setupPuzzle3();
    }

    btnResetPuzzle?.addEventListener('click', resetGame);

    // Initial game setups
    setupPuzzle1();
    setupPuzzle2();
    setupPuzzle3();


    /* ==========================================
       7. AMBITION SCREENPLAY & STORY TYPEWRITER
       ========================================== */
    const manuscriptTabs = document.querySelectorAll('.manuscript-tab');
    const typewriterTextDisplay = document.getElementById('typewriterText');
    let typewriterInterval = null;

    const stories = {
        thriller: `**THE RED CORRIDOR**
Written by Juvan San
Genre: Psychological Thriller

SCENE SUMMARY:
A young detective follows a leaking water pipe deep into a subterranean basement corridor that seems to stretch infinitely. Crimson neon signs hum overhead, buzzing with high-voltage frequency. 

He turns a sharp corner. The floorboards are damp, and shadows begin to elongate, stretching toward him. He hears a heavy clock ticking, but there are no clocks in sight. 

Suddenly, a telephone booth in the middle of the hallway rings. He picks up the receiver. A voice on the other end whispers:

"You have been down this corridor before, Inspector. In fact, you never left..."

TO BE CONTINUED...`,
        
        fantasy: `**THE GATES OF ELDRIA**
Written by Juvan San
Genre: Epic Fantasy / Adventure

SCENE SUMMARY:
High above the floating islands of Eldria, where rivers flow upwards into the violet clouds, stands a massive skygate forged of glowing mythril. 

Kaelen, a young scribe who has spent his entire life deciphering ancient runes, inserts a crystal-infused key into the central keyhole. 

The gate groans. A pulse of emerald energy surges through the key, lighting up the runes along the gate post. The skies crackle with stardust. 

From the gate's emerging portal, the shadow of a colossal wingspan begins to cast across the landscape. The dragon-lords are returning...

TO BE CONTINUED...`
    };

    function startTypewriter(text) {
        // Clear previous interval & content
        clearInterval(typewriterInterval);
        if (typewriterTextDisplay) typewriterTextDisplay.textContent = '';
        
        let charIndex = 0;
        
        typewriterInterval = setInterval(() => {
            if (charIndex < text.length) {
                typewriterTextDisplay.textContent += text.charAt(charIndex);
                charIndex++;
            } else {
                clearInterval(typewriterInterval);
            }
        }, 15); // Adjust typing speed here (ms per character)
    }

    manuscriptTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.stopPropagation();
            manuscriptTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const genre = tab.getAttribute('data-genre');
            startTypewriter(stories[genre]);
        });
    });

    // Start with Thriller story by default when section becomes visible
    // We use IntersectionObserver to start typewriter when user reaches ambition section
    const ambitionSection = document.getElementById('ambition');
    let observerTriggered = false;

    if (ambitionSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !observerTriggered) {
                    startTypewriter(stories.thriller);
                    observerTriggered = true; // Only trigger typewriter automatically once
                }
            });
        }, { threshold: 0.15 });

        observer.observe(ambitionSection);
    }
});
