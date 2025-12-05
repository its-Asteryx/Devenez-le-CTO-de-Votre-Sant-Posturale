// 🏋️ Module Santé Posturale
class PostureHealth {
    constructor() {
        this.userProfile = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadProfile();
    }

    generateProfile() {
        const sportLevel = document.getElementById('sportLevel').value;
        const frequency = document.getElementById('frequency').value;
        const goals = document.getElementById('goals').value;
        
        // Sports sélectionnés
        const sportsCheckboxes = document.querySelectorAll('input[name="sports"]:checked');
        const selectedSports = Array.from(sportsCheckboxes).map(cb => cb.value);
        
        // Zones de douleur
        const painCheckboxes = document.querySelectorAll('input[name="pain"]:checked');
        const painZones = Array.from(painCheckboxes).map(cb => cb.value);

        if (!sportLevel || !frequency || !goals || selectedSports.length === 0) {
            alert('Veuillez remplir tous les champs obligatoires');
            return;
        }

        this.userProfile = {
            sportLevel,
            frequency,
            goals,
            selectedSports,
            painZones,
            createdAt: new Date().toISOString()
        };

        this.displayProfileResults();
        this.saveProfile();
    }

    displayProfileResults() {
        const resultsDiv = document.getElementById('profileResults');
        const summaryDiv = document.getElementById('profileSummary');
        const prioritiesDiv = document.getElementById('actionPriorities');

        const levelLabels = {
            'beginner': 'Débutant',
            'intermediate': 'Intermédiaire',
            'advanced': 'Avancé',
            'pro': 'Compétiteur'
        };

        const goalLabels = {
            'health': 'Santé générale',
            'performance': 'Performance',
            'recovery': 'Récupération',
            'weight': 'Perte de poids',
            'muscle': 'Prise musculaire',
            'posture': 'Correction posture'
        };

        // Résumé
        summaryDiv.innerHTML = `
            <h3 style="color: var(--primary); margin-bottom: 1rem;">📋 Votre Profil</h3>
            <p><strong>🏆 Niveau:</strong> ${levelLabels[this.userProfile.sportLevel]}</p>
            <p><strong>📅 Fréquence:</strong> ${this.userProfile.frequency} fois/semaine</p>
            <p><strong>🎯 Objectif:</strong> ${goalLabels[this.userProfile.goals]}</p>
            <p><strong>🎯 Sports:</strong> ${this.userProfile.selectedSports.map(s => this.translateSport(s)).join(', ')}</p>
            ${this.userProfile.painZones.length > 0 ? 
                `<p><strong>⚠️ Zones sensibles:</strong> ${this.userProfile.painZones.map(z => this.translatePainZone(z)).join(', ')}</p>` : 
                '<p><strong>✅ Aucune douleur signalée</strong></p>'
            }
        `;

        // Priorités
        const priorities = this.generatePriorities();
        prioritiesDiv.innerHTML = '';
        priorities.forEach(priority => {
            const li = document.createElement('li');
            li.innerHTML = `<strong style="color: var(--primary);">${priority.icon} ${priority.title}:</strong> ${priority.description}`;
            prioritiesDiv.appendChild(li);
        });

        resultsDiv.style.display = 'block';
        resultsDiv.scrollIntoView({ behavior: 'smooth' });
    }

    translateSport(sport) {
        const translations = {
            'running': 'Course', 'fitness': 'Fitness', 'yoga': 'Yoga',
            'cycling': 'Cyclisme', 'swimming': 'Natation', 'team': 'Sports collectifs',
            'martial': 'Arts martiaux', 'other': 'Autre'
        };
        return translations[sport] || sport;
    }

    translatePainZone(zone) {
        const translations = {
            'neck': 'Cou', 'shoulders': 'Épaules', 'back': 'Dos',
            'knees': 'Genoux', 'ankles': 'Chevilles', 'wrists': 'Poignets'
        };
        return translations[zone] || zone;
    }

    generatePriorities() {
        const priorities = [];
        
        if (this.userProfile.sportLevel === 'beginner') {
            priorities.push({
                icon: '📚',
                title: 'Apprentissage technique',
                description: 'Maîtrisez les mouvements de base avant d\'augmenter l\'intensité'
            });
        }

        if (this.userProfile.goals === 'posture' || this.userProfile.painZones.includes('back')) {
            priorities.push({
                icon: '🧘',
                title: 'Renforcement du dos',
                description: 'Exercices de gainage et étirements quotidiens'
            });
        }

        if (this.userProfile.selectedSports.includes('running')) {
            priorities.push({
                icon: '👟',
                title: 'Protection articulaire',
                description: 'Échauffement minutieux avant chaque course'
            });
        }

        priorities.push({
            icon: '💧',
            title: 'Hydratation',
            description: 'Boire 2L d\'eau par jour minimum'
        });

        return priorities;
    }

    saveProfile() {
        localStorage.setItem('ecopulse_posture_profile', JSON.stringify(this.userProfile));
    }

    loadProfile() {
        const saved = localStorage.getItem('ecopulse_posture_profile');
        if (saved) {
            this.userProfile = JSON.parse(saved);
            this.displayProfileResults();
        }
    }

    showExerciseDetail(exerciseId) {
        const exercises = {
            'squat': {
                title: 'Squat - Analyse Posturale Complète',
                content: `
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
                        <div>
                            <h4 style="color: var(--primary); margin-bottom: 1rem;">✅ Position Correcte</h4>
                            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); height: 200px; border-radius: var(--radius); display: flex; align-items: center; justify-content: center; margin-bottom: 1rem;">
                                <div style="font-size: 4rem;">🏋️</div>
                            </div>
                            <ul>
                                <li>Dos droit, colonne neutre</li>
                                <li>Poids sur talons</li>
                                <li>Genoux vers l'extérieur</li>
                                <li>Regard vers l'avant</li>
                            </ul>
                        </div>
                        <div>
                            <h4 style="color: var(--danger); margin-bottom: 1rem;">❌ Erreurs Courantes</h4>
                            <div style="background: linear-gradient(135deg, #f5576c 0%, #f093fb 100%); height: 200px; border-radius: var(--radius); display: flex; align-items: center; justify-content: center; margin-bottom: 1rem;">
                                <div style="font-size: 4rem;">⚠️</div>
                            </div>
                            <ul>
                                <li>Dos arrondi (danger)</li>
                                <li>Genoux qui rentrent</li>
                                <li>Talons qui décollent</li>
                                <li>Trop de charge</li>
                            </ul>
                        </div>
                    </div>
                `
            },
            'pushup': {
                title: 'Pompes - Technique Militaire',
                content: `
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
                        <div>
                            <h4 style="color: var(--primary); margin-bottom: 1rem;">✅ Position Parfaite</h4>
                            <div style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); height: 200px; border-radius: var(--radius); display: flex; align-items: center; justify-content: center; margin-bottom: 1rem;">
                                <div style="font-size: 4rem;">💪</div>
                            </div>
                            <ul>
                                <li>Corps en ligne droite</li>
                                <li>Gainage abdominal actif</li>
                                <li>Épaules stables</li>
                                <li>Amplitude complète</li>
                            </ul>
                        </div>
                        <div>
                            <h4 style="color: var(--danger); margin-bottom: 1rem;">❌ Formes à éviter</h4>
                            <div style="background: linear-gradient(135deg, #ff5858 0%, #f09819 100%); height: 200px; border-radius: var(--radius); display: flex; align-items: center; justify-content: center; margin-bottom: 1rem;">
                                <div style="font-size: 4rem;">🚫</div>
                            </div>
                            <ul>
                                <li>Fesses trop hautes</li>
                                <li>Dos creusé</li>
                                <li>Tête tombante</li>
                                <li>Épaules vers oreilles</li>
                            </ul>
                        </div>
                    </div>
                `
            },
            'yoga': {
                title: 'Posture du Chien Tête en Bas - Yoga Thérapeutique',
                content: `
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
                        <div>
                            <h4 style="color: var(--primary); margin-bottom: 1rem;">✅ Alignement Optimal</h4>
                            <div style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); height: 200px; border-radius: var(--radius); display: flex; align-items: center; justify-content: center; margin-bottom: 1rem;">
                                <div style="font-size: 4rem;">🧘</div>
                            </div>
                            <ul>
                                <li>Triangle parfait main-hanches-pieds</li>
                                <li>Colonne allongée</li>
                                <li>Épaules éloignées des oreilles</li>
                                <li>Talons vers le sol</li>
                            </ul>
                        </div>
                        <div>
                            <h4 style="color: var(--danger); margin-bottom: 1rem;">❌ Compensation fréquentes</h4>
                            <div style="background: linear-gradient(135deg, #fa709a 0%, #fee140 100%); height: 200px; border-radius: var(--radius); display: flex; align-items: center; justify-content: center; margin-bottom: 1rem;">
                                <div style="font-size: 4rem;">⚠️</div>
                            </div>
                            <ul>
                                <li>Dos arrondi</li>
                                <li>Poids sur les poignets</li>
                                <li>Genoux trop tendus</li>
                                <li>Respiration bloquée</li>
                            </ul>
                        </div>
                    </div>
                `
            }
        };

        const exercise = exercises[exerciseId];
        if (!exercise) return;

        document.getElementById('modalTitle').textContent = exercise.title;
        document.getElementById('modalContent').innerHTML = exercise.content;
        document.getElementById('exerciseModal').style.display = 'flex';
    }

    closeExerciseDetail() {
        document.getElementById('exerciseModal').style.display = 'none';
    }

    generateProgram() {
        if (!this.userProfile) {
            alert('Veuillez d\'abord créer votre profil sportif');
            return;
        }

        const program = {
            warmup: [
                'Rotation des articulations (5 min)',
                'Étirements dynamiques (5 min)',
                'Activation musculaire (5 min)'
            ],
            mainExercises: this.getMainExercises(),
            coolDown: [
                'Étirements statiques (10 min)',
                'Respiration profonde (5 min)',
                'Hydratation immédiate'
            ],
            frequency: this.userProfile.frequency,
            duration: '30-45 minutes'
        };

        this.displayProgram(program);
    }

    getMainExercises() {
        const exercises = [];
        
        if (this.userProfile.goals === 'posture') {
            exercises.push('Planche • 3x30 secondes');
            exercises.push('Superman • 3x15 répétitions');
            exercises.push('Pont • 3x12 répétitions');
        }

        if (this.userProfile.goals === 'performance') {
            exercises.push('Squat • 4x8-12 répétitions');
            exercises.push('Pompes • 4x10-15 répétitions');
            exercises.push('Fentes • 3x10 chaque jambe');
        }

        if (this.userProfile.selectedSports.includes('running')) {
            exercises.push('Gainage latéral • 3x30 secondes chaque côté');
            exercises.push('Élévation de bassin • 3x15 répétitions');
        }

        return exercises;
    }

    displayProgram(program) {
        const modalContent = `
            <div style="padding: 2rem;">
                <h3 style="color: var(--primary); margin-bottom: 1.5rem;">🏋️ Votre Programme Personnalisé</h3>
                
                <div style="background: var(--gray-50); padding: 1.5rem; border-radius: var(--radius); margin-bottom: 1.5rem;">
                    <h4 style="color: var(--success); margin-bottom: 1rem;">📅 Fréquence: ${program.frequency} fois/semaine</h4>
                    <p>Durée estimée: ${program.duration}</p>
                </div>
                
                <div style="margin-bottom: 1.5rem;">
                    <h4 style="color: var(--primary); margin-bottom: 1rem;">🔥 Échauffement</h4>
                    <ul>${program.warmup.map(item => `<li>${item}</li>`).join('')}</ul>
                </div>
                
                <div style="margin-bottom: 1.5rem;">
                    <h4 style="color: var(--primary); margin-bottom: 1rem;">💪 Exercices Principaux</h4>
                    <ul>${program.mainExercises.map(item => `<li>${item}</li>`).join('')}</ul>
                </div>
                
                <div style="margin-bottom: 1.5rem;">
                    <h4 style="color: var(--primary); margin-bottom: 1rem;">🧘 Retour au calme</h4>
                    <ul>${program.coolDown.map(item => `<li>${item}</li>`).join('')}</ul>
                </div>
                
                <button onclick="window.print()" class="btn btn-primary" style="width: 100%; justify-content: center; margin-top: 1rem;">
                    🖨️ Imprimer ce programme
                </button>
            </div>
        `;

        document.getElementById('modalTitle').textContent = 'Votre Programme Sportif';
        document.getElementById('modalContent').innerHTML = modalContent;
        document.getElementById('exerciseModal').style.display = 'flex';
    }

    setupEventListeners() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closeExerciseDetail();
        });

        document.getElementById('exerciseModal').addEventListener('click', (e) => {
            if (e.target.id === 'exerciseModal') this.closeExerciseDetail();
        });
    }
}

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    window.postureHealth = new PostureHealth();
});

// Fonctions globales
window.generateProfile = () => window.postureHealth?.generateProfile();
window.showExerciseDetail = (id) => window.postureHealth?.showExerciseDetail(id);
window.closeExerciseDetail = () => window.postureHealth?.closeExerciseDetail();
window.generateProgram = () => window.postureHealth?.generateProgram();