// V-Bucks Clicker Game Logic
class VBucksClicker {
    constructor() {
        this.vbucks = 0;
        this.vbucksPerClick = 1;
        this.vbucksPerSecond = 0;
        this.clickMultiplier = 1;
        this.autoClickerActive = false;
        
        this.shopItems = this.generateShopItems();
        this.purchases = {};
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadGame();
        this.startAutoClicker();
        this.renderShop();
        this.updateDisplay();
    }

    bindEvents() {
        const vbuckImage = document.getElementById('vbuck-image');
        vbuckImage.addEventListener('click', (e) => this.clickVBuck(e));
        vbuckImage.addEventListener('animationend', () => {
            vbuckImage.classList.remove('clicked');
        });
    }

    clickVBuck(event) {
        const vbuckImage = event.target;
        
        // Add click animation
        vbuckImage.classList.add('clicked');
        
        // Add V-Bucks
        const earnedVBucks = this.vbucksPerClick * this.clickMultiplier;
        this.vbucks += earnedVBucks;
        
        // Create click particle effect
        this.createClickParticle(event, earnedVBucks);
        
        // Update display
        this.updateDisplay();
        this.updateShopAffordability();
        this.saveGame();
    }

    createClickParticle(event, amount) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = `+${this.formatNumber(amount)}`;
        
        const rect = event.target.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        
        document.getElementById('click-particles').appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }

    startAutoClicker() {
        setInterval(() => {
            if (this.vbucksPerSecond > 0) {
                this.vbucks += this.vbucksPerSecond;
                this.updateDisplay();
                this.updateShopAffordability();
                
                // Show auto clicker hand if not already visible
                if (!this.autoClickerActive) {
                    this.autoClickerActive = true;
                    document.getElementById('auto-hand').classList.add('active');
                }
            } else if (this.autoClickerActive) {
                this.autoClickerActive = false;
                document.getElementById('auto-hand').classList.remove('active');
            }
            
            this.saveGame();
        }, 1000);
    }

    updateDisplay() {
        document.getElementById('vbucks-count').textContent = this.formatNumber(this.vbucks);
        document.getElementById('vbucks-per-second').textContent = this.formatNumber(this.vbucksPerSecond);
        document.getElementById('vbucks-per-click').textContent = this.formatNumber(this.vbucksPerClick * this.clickMultiplier);
    }

    formatNumber(num) {
        if (num >= 1e12) return (num / 1e12).toFixed(2) + 'T';
        if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B';
        if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M';
        if (num >= 1e3) return (num / 1e3).toFixed(2) + 'K';
        return Math.floor(num).toString();
    }

    generateShopItems() {
        return [
            // Basic Upgrades (1-10)
            { id: 1, name: "Default Pickaxe", description: "Basic harvesting tool from spawn island", baseCost: 15, effect: 1, type: "click", maxLevel: 50 },
            { id: 2, name: "Bush Camper", description: "Hides and generates V-Bucks slowly", baseCost: 100, effect: 1, type: "auto", maxLevel: 25 },
            { id: 3, name: "Chest Finder", description: "Locate treasure chests for bonus V-Bucks", baseCost: 200, effect: 2, type: "click", maxLevel: 30 },
            { id: 4, name: "Storm Scout", description: "Predicts storm movement, generates steady income", baseCost: 500, effect: 3, type: "auto", maxLevel: 20 },
            { id: 5, name: "Llama Summoner", description: "Calls supply llamas for massive click bonuses", baseCost: 800, effect: 5, type: "click", maxLevel: 15 },
            { id: 6, name: "Victory Royale Bot", description: "Automated wins generate constant V-Bucks", baseCost: 1200, effect: 8, type: "auto", maxLevel: 10 },
            { id: 7, name: "Battle Bus Driver", description: "Drops more players, more V-Bucks per click", baseCost: 2000, effect: 12, type: "click", maxLevel: 12 },
            { id: 8, name: "Tilted Towers Manager", description: "Manages the chaos, steady V-Buck generation", baseCost: 3500, effect: 20, type: "auto", maxLevel: 8 },
            { id: 9, name: "Golden Scar Crafter", description: "Crafts legendary weapons for click multipliers", baseCost: 5000, effect: 25, type: "click", maxLevel: 10 },
            { id: 10, name: "Mythic Boss Slayer", description: "Defeats bosses automatically for huge rewards", baseCost: 8000, effect: 40, type: "auto", maxLevel: 5 },

            // Rare Upgrades (11-25)
            { id: 11, name: "Rift Generator", description: "Creates rifts that generate V-Bucks from other dimensions", baseCost: 12000, effect: 60, type: "auto", maxLevel: 8 },
            { id: 12, name: "Infinity Blade Wielder", description: "Wields the mythic blade for massive click damage", baseCost: 15000, effect: 80, type: "click", maxLevel: 6 },
            { id: 13, name: "Storm King Tamer", description: "Controls the Storm King for epic V-Buck generation", baseCost: 20000, effect: 120, type: "auto", maxLevel: 4 },
            { id: 14, name: "Zero Point Manipulator", description: "Harnesses Zero Point energy for reality-bending clicks", baseCost: 30000, effect: 200, type: "click", maxLevel: 5 },
            { id: 15, name: "Midas Touch", description: "Everything turned to gold generates massive wealth", baseCost: 45000, effect: 300, type: "auto", maxLevel: 3 },
            { id: 16, name: "Galactus Negotiator", description: "Strikes deals with cosmic entities", baseCost: 60000, effect: 500, type: "auto", maxLevel: 3 },
            { id: 17, name: "Foundation's Hammer", description: "The Seven's leader grants powerful click bonuses", baseCost: 80000, effect: 800, type: "click", maxLevel: 4 },
            { id: 18, name: "Cube Queen's Crown", description: "Rules over the cubes for dimensional V-Bucks", baseCost: 120000, effect: 1200, type: "auto", maxLevel: 2 },
            { id: 19, name: "IO Guard Captain", description: "Commands the entire IO force", baseCost: 180000, effect: 2000, type: "auto", maxLevel: 2 },
            { id: 20, name: "Paradigm's Mech", description: "Pilots the ultimate mech suit", baseCost: 250000, effect: 3500, type: "click", maxLevel: 3 },
            { id: 21, name: "Reality Tree Farmer", description: "Harvests reality seeds for infinite growth", baseCost: 350000, effect: 5000, type: "auto", maxLevel: 2 },
            { id: 22, name: "Chrome Infection", description: "Spreads chrome corruption for automated V-Bucks", baseCost: 500000, effect: 8000, type: "auto", maxLevel: 2 },
            { id: 23, name: "Kinetic Blade Master", description: "Masters the blade for devastating click combos", baseCost: 750000, effect: 15000, type: "click", maxLevel: 2 },
            { id: 24, name: "Fracture Controller", description: "Controls reality fractures across the multiverse", baseCost: 1000000, effect: 25000, type: "auto", maxLevel: 1 },
            { id: 25, name: "Omni-Sword Bearer", description: "Wields the sword that cuts through realities", baseCost: 1500000, effect: 50000, type: "click", maxLevel: 1 },

            // Epic Upgrades (26-50)
            { id: 26, name: "Fortnite Creator", description: "You ARE the game, ultimate control", baseCost: 2000000, effect: 100000, type: "auto", maxLevel: 1 },
            { id: 27, name: "Battle Pass Architect", description: "Designs endless Battle Passes", baseCost: 2500000, effect: 150000, type: "auto", maxLevel: 1 },
            { id: 28, name: "Vault Keeper", description: "Guards all vaulted items and their power", baseCost: 3000000, effect: 200000, type: "click", maxLevel: 1 },
            { id: 29, name: "Loop Master", description: "Controls the endless time loop of the island", baseCost: 4000000, effect: 300000, type: "auto", maxLevel: 1 },
            { id: 30, name: "Multiverse Hopper", description: "Travels between all Fortnite realities", baseCost: 5000000, effect: 500000, type: "auto", maxLevel: 1 },

            // Skin & Cosmetic Upgrades (31-60)
            { id: 31, name: "Peely Plantation", description: "Infinite banana people generate V-Bucks", baseCost: 25000, effect: 400, type: "auto", maxLevel: 5 },
            { id: 32, name: "Fishstick School", description: "Teaches fish to click for you", baseCost: 35000, effect: 600, type: "click", maxLevel: 4 },
            { id: 33, name: "Meowscles Gym", description: "Buff cat provides muscle-powered generation", baseCost: 50000, effect: 800, type: "auto", maxLevel: 3 },
            { id: 34, name: "Jonesy Multiverse", description: "All Jonesy variants click simultaneously", baseCost: 75000, effect: 1500, type: "click", maxLevel: 3 },
            { id: 35, name: "Raven's Dark Arts", description: "Summons dark energy for V-Buck generation", baseCost: 100000, effect: 2000, type: "auto", maxLevel: 2 },
            { id: 36, name: "Drift's Rift Energy", description: "Channels interdimensional click power", baseCost: 140000, effect: 3000, type: "click", maxLevel: 2 },
            { id: 37, name: "Lynx Tech Suit", description: "Advanced cybernetics automate V-Buck farming", baseCost: 200000, effect: 4500, type: "auto", maxLevel: 2 },
            { id: 38, name: "Ice King's Frozen Realm", description: "Eternal winter preserves V-Bucks forever", baseCost: 300000, effect: 7000, type: "auto", maxLevel: 1 },
            { id: 39, name: "Blackheart's Pirate Fleet", description: "Raids the seven seas for treasure", baseCost: 450000, effect: 12000, type: "click", maxLevel: 1 },
            { id: 40, name: "Ultima Knight's Honor", description: "Legendary knight's code multiplies all gains", baseCost: 600000, effect: 20000, type: "auto", maxLevel: 1 },

            // Weapon & Item Upgrades (41-70)
            { id: 41, name: "Boogie Bomb Factory", description: "Forces everyone to dance and drop V-Bucks", baseCost: 5000, effect: 15, type: "click", maxLevel: 8 },
            { id: 42, name: "Shockwave Grenade Plant", description: "Explosive growth of V-Buck generation", baseCost: 8500, effect: 25, type: "auto", maxLevel: 6 },
            { id: 43, name: "Grappler Assembly Line", description: "Mass produces grapplers for efficiency", baseCost: 15000, effect: 45, type: "auto", maxLevel: 5 },
            { id: 44, name: "Rocket Launcher Depot", description: "Explosive clicking power", baseCost: 25000, effect: 80, type: "click", maxLevel: 4 },
            { id: 45, name: "Chug Jug Brewery", description: "Infinite healing creates infinite wealth", baseCost: 40000, effect: 150, type: "auto", maxLevel: 3 },
            { id: 46, name: "Launch Pad Network", description: "Global transportation system generates fees", baseCost: 70000, effect: 300, type: "auto", maxLevel: 3 },
            { id: 47, name: "Port-a-Fort Empire", description: "Instant buildings create instant profits", baseCost: 120000, effect: 600, type: "click", maxLevel: 2 },
            { id: 48, name: "Rift-to-Go Monopoly", description: "Controls all dimensional travel", baseCost: 200000, effect: 1200, type: "auto", maxLevel: 2 },
            { id: 49, name: "Shadow Stone Mine", description: "Extracts ghostly power for ethereal clicks", baseCost: 350000, effect: 2500, type: "click", maxLevel: 1 },
            { id: 50, name: "Infinity Stone Collection", description: "Harnesses the power of infinity", baseCost: 600000, effect: 5000, type: "auto", maxLevel: 1 },

            // Location-Based Upgrades (51-80)
            { id: 51, name: "Tilted Towers Landlord", description: "Owns the most popular drop location", baseCost: 10000, effect: 30, type: "auto", maxLevel: 10 },
            { id: 52, name: "Retail Row Manager", description: "Manages the shopping district profits", baseCost: 18000, effect: 50, type: "auto", maxLevel: 8 },
            { id: 53, name: "Pleasant Park Mayor", description: "Suburban leadership generates steady income", baseCost: 30000, effect: 80, type: "auto", maxLevel: 6 },
            { id: 54, name: "Salty Springs Monopoly", description: "Controls the salt trade empire", baseCost: 50000, effect: 140, type: "auto", maxLevel: 5 },
            { id: 55, name: "Lazy Lake Resort Owner", description: "Luxury vacation destination profits", baseCost: 85000, effect: 250, type: "auto", maxLevel: 4 },
            { id: 56, name: "Misty Meadows Farmer", description: "Agricultural empire spans the meadows", baseCost: 150000, effect: 450, type: "auto", maxLevel: 3 },
            { id: 57, name: "Catty Corner Boss", description: "Controls the gas station empire", baseCost: 250000, effect: 800, type: "auto", maxLevel: 2 },
            { id: 58, name: "The Authority Director", description: "Commands the central intelligence", baseCost: 400000, effect: 1500, type: "auto", maxLevel: 2 },
            { id: 59, name: "Stark Industries CEO", description: "Runs Tony Stark's tech empire", baseCost: 700000, effect: 3000, type: "auto", maxLevel: 1 },
            { id: 60, name: "Apollo Island God", description: "Divine control over the entire island", baseCost: 1200000, effect: 6000, type: "auto", maxLevel: 1 },

            // Vehicle & Transportation (61-85)
            { id: 61, name: "Shopping Cart Empire", description: "The humble beginning of vehicle mastery", baseCost: 3000, effect: 8, type: "click", maxLevel: 15 },
            { id: 62, name: "ATK Racing League", description: "All-terrain kart racing generates profits", baseCost: 6000, effect: 15, type: "auto", maxLevel: 10 },
            { id: 63, name: "Quadcrasher Fleet", description: "Destructive vehicles create chaos profits", baseCost: 12000, effect: 30, type: "click", maxLevel: 8 },
            { id: 64, name: "Biplane Air Force", description: "Sky dominance through aerial superiority", baseCost: 25000, effect: 60, type: "auto", maxLevel: 6 },
            { id: 65, name: "Motorboat Navy", description: "Naval fleet controls the waterways", baseCost: 45000, effect: 120, type: "auto", maxLevel: 5 },
            { id: 66, name: "Helicopter Squadron", description: "Airborne transportation monopoly", baseCost: 80000, effect: 250, type: "click", maxLevel: 4 },
            { id: 67, name: "UFO Invasion Fleet", description: "Alien technology generates otherworldly V-Bucks", baseCost: 150000, effect: 500, type: "auto", maxLevel: 3 },
            { id: 68, name: "Mech Manufacturing", description: "Giant robots patrol and protect", baseCost: 300000, effect: 1000, type: "auto", maxLevel: 2 },
            { id: 69, name: "Battle Bus Airlines", description: "The ultimate transportation empire", baseCost: 600000, effect: 2500, type: "click", maxLevel: 1 },
            { id: 70, name: "Reality Transport Hub", description: "Controls all movement across realities", baseCost: 1000000, effect: 5000, type: "auto", maxLevel: 1 },

            // Seasonal & Event Upgrades (71-90)
            { id: 71, name: "Halloween Candy Factory", description: "Fortnitemares generates spooky profits", baseCost: 20000, effect: 50, type: "auto", maxLevel: 5 },
            { id: 72, name: "Christmas Present Workshop", description: "Winterfest joy creates V-Buck presents", baseCost: 35000, effect: 90, type: "click", maxLevel: 4 },
            { id: 73, name: "Summer Splash Park", description: "Beach party vibes generate sunny income", baseCost: 60000, effect: 180, type: "auto", maxLevel: 3 },
            { id: 74, name: "Love & War Cupid", description: "Valentine's romance multiplies everything", baseCost: 100000, effect: 350, type: "click", maxLevel: 2 },
            { id: 75, name: "Birthday Cake Empire", description: "Eternal celebration of Fortnite's birthday", baseCost: 180000, effect: 700, type: "auto", maxLevel: 2 },
            { id: 76, name: "Travis Scott Concert", description: "Astronomical music event draws infinite crowds", baseCost: 350000, effect: 1500, type: "auto", maxLevel: 1 },
            { id: 77, name: "Ariana Grande Rift Tour", description: "Musical dimensions generate harmonic V-Bucks", baseCost: 500000, effect: 2500, type: "click", maxLevel: 1 },
            { id: 78, name: "Marvel Nexus War", description: "Superhero conflicts create comic book profits", baseCost: 750000, effect: 4000, type: "auto", maxLevel: 1 },
            { id: 79, name: "Star Wars Galactic Empire", description: "The Force generates V-Bucks across galaxies", baseCost: 1200000, effect: 7500, type: "auto", maxLevel: 1 },
            { id: 80, name: "Dragon Ball Tournament", description: "Saiyan power levels generate infinite energy", baseCost: 2000000, effect: 15000, type: "click", maxLevel: 1 },

            // Meta & Game Mechanics (81-100)
            { id: 81, name: "Building Simulator", description: "Infinite materials create construction empire", baseCost: 15000, effect: 40, type: "auto", maxLevel: 6 },
            { id: 82, name: "Edit Course Master", description: "Perfect edits generate style points", baseCost: 30000, effect: 75, type: "click", maxLevel: 5 },
            { id: 83, name: "Zone Controller", description: "Manipulates storm circles for strategic advantage", baseCost: 60000, effect: 150, type: "auto", maxLevel: 4 },
            { id: 84, name: "Emote Dance Studio", description: "Choreographs viral dances for royalties", baseCost: 120000, effect: 300, type: "click", maxLevel: 3 },
            { id: 85, name: "Creative Mode God", description: "Infinite creation power generates endless content", baseCost: 250000, effect: 700, type: "auto", maxLevel: 2 },
            { id: 86, name: "Tournament Organizer", description: "Hosts global competitions for massive profits", baseCost: 500000, effect: 1500, type: "auto", maxLevel: 2 },
            { id: 87, name: "Streamer Influencer", description: "Millions of viewers generate ad revenue", baseCost: 1000000, effect: 4000, type: "click", maxLevel: 1 },
            { id: 88, name: "Esports League Owner", description: "Professional gaming empire spans the globe", baseCost: 2000000, effect: 8000, type: "auto", maxLevel: 1 },
            { id: 89, name: "Game Engine Hacker", description: "Manipulates the source code itself", baseCost: 4000000, effect: 20000, type: "click", maxLevel: 1 },
            { id: 90, name: "Metaverse Architect", description: "Designs the future of virtual worlds", baseCost: 8000000, effect: 50000, type: "auto", maxLevel: 1 },

            // Ultimate Godlike Upgrades (91-100)
            { id: 91, name: "Epic Games Founder", description: "You literally created Fortnite", baseCost: 10000000, effect: 100000, type: "auto", maxLevel: 1 },
            { id: 92, name: "Unreal Engine Master", description: "Controls the very engine that powers reality", baseCost: 20000000, effect: 250000, type: "auto", maxLevel: 1 },
            { id: 93, name: "Digital Universe Creator", description: "Codes entire universes into existence", baseCost: 50000000, effect: 500000, type: "click", maxLevel: 1 },
            { id: 94, name: "Quantum Reality Manipulator", description: "Exists in all possible Fortnite timelines", baseCost: 100000000, effect: 1000000, type: "auto", maxLevel: 1 },
            { id: 95, name: "Infinity Loop Breaker", description: "Transcends the endless battle royale cycle", baseCost: 250000000, effect: 2500000, type: "auto", maxLevel: 1 },
            { id: 96, name: "Conceptual V-Buck", description: "You ARE the concept of V-Bucks", baseCost: 500000000, effect: 5000000, type: "click", maxLevel: 1 },
            { id: 97, name: "Player Consciousness", description: "Merges with all player minds simultaneously", baseCost: 1000000000, effect: 10000000, type: "auto", maxLevel: 1 },
            { id: 98, name: "Gaming Singularity", description: "Becomes the ultimate convergence of all games", baseCost: 2500000000, effect: 25000000, type: "auto", maxLevel: 1 },
            { id: 99, name: "Reality.exe Administrator", description: "Has admin privileges over existence itself", baseCost: 5000000000, effect: 50000000, type: "click", maxLevel: 1 },
            { id: 100, name: "∞ V-BUCK TRANSCENDENCE ∞", description: "Transcends mathematics, logic, and comprehension", baseCost: 10000000000, effect: 100000000, type: "auto", maxLevel: 1 }
        ];
    }

    renderShop() {
        const shopContent = document.getElementById('shop-content');
        shopContent.innerHTML = '';

        this.shopItems.forEach(item => {
            const level = this.purchases[item.id] || 0;
            const cost = this.calculateCost(item.baseCost, level);
            const isMaxed = level >= item.maxLevel;
            const canAfford = this.vbucks >= cost && !isMaxed;

            const shopItem = document.createElement('div');
            shopItem.className = `shop-item ${canAfford ? 'affordable' : ''} ${isMaxed ? 'maxed' : ''}`;
            
            const effectText = item.type === 'click' ? 
                `+${this.formatNumber(item.effect * (level + 1))} per click` : 
                `+${this.formatNumber(item.effect * (level + 1))} per second`;

            shopItem.innerHTML = `
                <div class="item-header">
                    <span class="item-name">${item.name}</span>
                    <span class="item-level">Level ${level}${isMaxed ? ' (MAX)' : ''}</span>
                </div>
                <div class="item-description">${item.description}</div>
                <div class="item-stats">
                    <span class="item-cost">${isMaxed ? 'MAXED' : this.formatNumber(cost) + ' V-Bucks'}</span>
                    <span class="item-effect">${effectText}</span>
                </div>
            `;

            if (!isMaxed) {
                shopItem.addEventListener('click', (event) => this.purchaseItem(item, event));
            }

            shopContent.appendChild(shopItem);
        });
    }

    calculateCost(baseCost, level) {
        return Math.floor(baseCost * Math.pow(1.15, level));
    }

    purchaseItem(item, event) {
        const level = this.purchases[item.id] || 0;
        const cost = this.calculateCost(item.baseCost, level);

        if (this.vbucks >= cost && level < item.maxLevel) {
            this.vbucks -= cost;
            this.purchases[item.id] = level + 1;

            // Apply the effect
            if (item.type === 'click') {
                this.vbucksPerClick += item.effect;
            } else {
                this.vbucksPerSecond += item.effect;
            }

            // Visual feedback
            const shopItem = event.target.closest('.shop-item');
            if (shopItem) {
                shopItem.classList.add('purchased');
            }

            this.updateDisplay();
            this.renderShop();
            this.saveGame();
        }
    }

    updateShopAffordability() {
        const shopItems = document.querySelectorAll('.shop-item');
        shopItems.forEach((element, index) => {
            const item = this.shopItems[index];
            const level = this.purchases[item.id] || 0;
            const cost = this.calculateCost(item.baseCost, level);
            const isMaxed = level >= item.maxLevel;
            const canAfford = this.vbucks >= cost && !isMaxed;

            element.className = `shop-item ${canAfford ? 'affordable' : ''} ${isMaxed ? 'maxed' : ''}`;
        });
    }

    saveGame() {
        const gameData = {
            vbucks: this.vbucks,
            vbucksPerClick: this.vbucksPerClick,
            vbucksPerSecond: this.vbucksPerSecond,
            clickMultiplier: this.clickMultiplier,
            purchases: this.purchases
        };
        localStorage.setItem('vbucksClickerSave', JSON.stringify(gameData));
    }

    loadGame() {
        const savedData = localStorage.getItem('vbucksClickerSave');
        if (savedData) {
            const gameData = JSON.parse(savedData);
            this.vbucks = gameData.vbucks || 0;
            this.vbucksPerClick = gameData.vbucksPerClick || 1;
            this.vbucksPerSecond = gameData.vbucksPerSecond || 0;
            this.clickMultiplier = gameData.clickMultiplier || 1;
            this.purchases = gameData.purchases || {};
        }
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new VBucksClicker();
});