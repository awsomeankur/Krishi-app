// Agricultural Advisory App JavaScript - Punjab Specific

class PunjabAgriAdvisorApp {
    constructor() {
        this.currentLanguage = 'en';
        this.currentSection = 'home';
        this.isListening = false;
        this.recognition = null;
        this.synthesis = window.speechSynthesis;
        this.uploadedImage = null;
        this.priceChart = null;
        
        // Real Punjab crop data from provided JSON
        this.data = {
            punjab_crops: {
                kharif: [
                    {
                        id: "paddy",
                        name: "Paddy (Rice)",
                        soil_type: "Clayey, Alluvial",
                        soil_content: "Humus 3-5% recommended",
                        temperature: "25-32°C",
                        rainfall: "100-200mm",
                        cost_per_hectare: 40000,
                        fertilizer: "N, P, K (Urea, DAP, MOP)",
                        market_price: 2389,
                        market_price_unit: "quintal",
                        market_grade: "Grade A",
                        lifespan: "120-150 days",
                        season: "Kharif",
                        msp_2022_23: 1940,
                        msp_2023_24: 2015,
                        msp_2024_25: 2389,
                        expected_yield: 45
                    },
                    {
                        id: "jowar",
                        name: "Jowar",
                        soil_type: "Black, Red, Loamy",
                        soil_content: "Moderate humus",
                        temperature: "20-32°C",
                        rainfall: "300-1000mm",
                        cost_per_hectare: 23858,
                        fertilizer: "N, P, K + Manure",
                        market_price: 2900,
                        market_price_unit: "quintal",
                        market_grade: "Average",
                        lifespan: "90-110 days",
                        season: "Kharif",
                        msp_2022_23: 2300,
                        msp_2023_24: 2300,
                        msp_2024_25: 2300,
                        expected_yield: 30
                    },
                    {
                        id: "bajra",
                        name: "Bajra",
                        soil_type: "Light, Sandy, Loamy",
                        soil_content: "Moderate humus",
                        temperature: "25-30°C",
                        rainfall: "30-50mm",
                        cost_per_hectare: 34155,
                        fertilizer: "N, P, K, Manure",
                        market_price: 2750,
                        market_price_unit: "quintal",
                        market_grade: "Variable",
                        lifespan: "80-110 days",
                        season: "Kharif",
                        msp_2022_23: 2300,
                        msp_2023_24: 2300,
                        msp_2024_25: 2300,
                        expected_yield: 25
                    },
                    {
                        id: "maize",
                        name: "Maize",
                        soil_type: "Well-drained, Loamy",
                        soil_content: "Moderate humus",
                        temperature: "21-31°C",
                        rainfall: "500-800mm",
                        cost_per_hectare: 35000,
                        fertilizer: "N, P, K, Micronutrients",
                        market_price: 2400,
                        market_price_unit: "quintal",
                        market_grade: "MSP 2025",
                        lifespan: "90-120 days",
                        season: "Kharif",
                        msp_2022_23: 2050,
                        msp_2023_24: 2175,
                        msp_2024_25: 2400,
                        expected_yield: 50
                    },
                    {
                        id: "cotton",
                        name: "Cotton",
                        soil_type: "Black soil, Loamy",
                        soil_content: "Moderate humus",
                        temperature: "21-30°C",
                        rainfall: "600-1200mm",
                        cost_per_hectare: 80000,
                        fertilizer: "N, P, K, Micronutrients",
                        market_price: 7710,
                        market_price_unit: "quintal",
                        market_grade: "Medium staple",
                        lifespan: "150-180 days",
                        season: "Kharif",
                        msp_2022_23: 7810,
                        msp_2023_24: 7610,
                        msp_2024_25: 7710,
                        expected_yield: 20
                    },
                    {
                        id: "arhar",
                        name: "Arhar (Tur)",
                        soil_type: "Black, Red, Loamy",
                        soil_content: "Moderate humus",
                        temperature: "27-32°C",
                        rainfall: "500-750mm",
                        cost_per_hectare: 30000,
                        fertilizer: "N, P, K, Rhizobium",
                        market_price: 6500,
                        market_price_unit: "quintal",
                        market_grade: "Average",
                        lifespan: "90-120 days",
                        season: "Kharif",
                        msp_2022_23: 5900,
                        msp_2023_24: 6062,
                        msp_2024_25: 6612,
                        expected_yield: 15
                    },
                    {
                        id: "moong",
                        name: "Moong",
                        soil_type: "Black, Loamy",
                        soil_content: "Moderate humus",
                        temperature: "25-30°C",
                        rainfall: "300-400mm",
                        cost_per_hectare: 25000,
                        fertilizer: "N, P, K, Rhizobium",
                        market_price: 8768,
                        market_price_unit: "quintal",
                        market_grade: "MSP 2025",
                        lifespan: "60-75 days",
                        season: "Kharif",
                        msp_2022_23: 8600,
                        msp_2023_24: 8725,
                        msp_2024_25: 8768,
                        expected_yield: 12
                    },
                    {
                        id: "groundnut",
                        name: "Groundnut",
                        soil_type: "Sandy loam, Red",
                        soil_content: "Good humus required",
                        temperature: "25-30°C",
                        rainfall: "500-750mm",
                        cost_per_hectare: 40000,
                        fertilizer: "N, P, K, Zn",
                        market_price: 4750,
                        market_price_unit: "quintal",
                        market_grade: "Average",
                        lifespan: "110-130 days",
                        season: "Kharif",
                        msp_2022_23: 4700,
                        msp_2023_24: 4800,
                        msp_2024_25: 4850,
                        expected_yield: 25
                    },
                    {
                        id: "sunflower",
                        name: "Sunflower",
                        soil_type: "Well-drained, Loamy",
                        soil_content: "Moderate humus",
                        temperature: "20-30°C",
                        rainfall: "400-600mm",
                        cost_per_hectare: 30000,
                        fertilizer: "N, P, K",
                        market_price: 6500,
                        market_price_unit: "quintal",
                        market_grade: "Average",
                        lifespan: "90-120 days",
                        season: "Kharif",
                        msp_2022_23: 6500,
                        msp_2023_24: 6750,
                        msp_2024_25: 7000,
                        expected_yield: 18
                    },
                    {
                        id: "soybean",
                        name: "Soybean",
                        soil_type: "Loamy, Well-drained",
                        soil_content: "Moderate humus",
                        temperature: "20-30°C",
                        rainfall: "500-700mm",
                        cost_per_hectare: 35000,
                        fertilizer: "N, P, K, Inoculants",
                        market_price: 4250,
                        market_price_unit: "quintal",
                        market_grade: "Yellow",
                        lifespan: "100-120 days",
                        season: "Kharif",
                        msp_2022_23: 3700,
                        msp_2023_24: 3800,
                        msp_2024_25: 4080,
                        expected_yield: 22
                    }
                ],
                rabi: [
                    {
                        id: "wheat",
                        name: "Wheat",
                        soil_type: "Loamy, Alluvial",
                        soil_content: "Moderate to High humus",
                        temperature: "10-25°C",
                        rainfall: "350-500mm",
                        cost_per_hectare: 50000,
                        fertilizer: "N, P, K",
                        market_price: 2275,
                        market_price_unit: "quintal",
                        market_grade: "2024-25 MSP",
                        lifespan: "120-140 days",
                        season: "Rabi",
                        msp_2022_23: 2040,
                        msp_2023_24: 2150,
                        msp_2024_25: 2275,
                        expected_yield: 48
                    },
                    {
                        id: "barley",
                        name: "Barley",
                        soil_type: "Loamy, Alluvial",
                        soil_content: "Moderate humus",
                        temperature: "10-25°C",
                        rainfall: "400-600mm",
                        cost_per_hectare: 35000,
                        fertilizer: "N, P, K",
                        market_price: 1850,
                        market_price_unit: "quintal",
                        market_grade: "2024-25 MSP",
                        lifespan: "90-120 days",
                        season: "Rabi",
                        msp_2022_23: 1650,
                        msp_2023_24: 1700,
                        msp_2024_25: 1850,
                        expected_yield: 35
                    },
                    {
                        id: "gram",
                        name: "Gram (Chickpea)",
                        soil_type: "Loamy, Well-drained",
                        soil_content: "Moderate humus",
                        temperature: "10-25°C",
                        rainfall: "400-600mm",
                        cost_per_hectare: 30000,
                        fertilizer: "N, P, K, Rhizobium",
                        market_price: 5440,
                        market_price_unit: "quintal",
                        market_grade: "2024-25 MSP",
                        lifespan: "120-140 days",
                        season: "Rabi",
                        msp_2022_23: 5450,
                        msp_2023_24: 5500,
                        msp_2024_25: 5440,
                        expected_yield: 18
                    },
                    {
                        id: "mustard",
                        name: "Mustard",
                        soil_type: "Loamy, Well-drained",
                        soil_content: "Moderate humus",
                        temperature: "15-25°C",
                        rainfall: "350-600mm",
                        cost_per_hectare: 35000,
                        fertilizer: "N, P, K",
                        market_price: 5650,
                        market_price_unit: "quintal",
                        market_grade: "2024-25 MSP",
                        lifespan: "90-100 days",
                        season: "Rabi",
                        msp_2022_23: 5600,
                        msp_2023_24: 5600,
                        msp_2024_25: 5650,
                        expected_yield: 16
                    }
                ]
            },
            languages: [
                {"code": "en", "name": "English", "native": "English"},
                {"code": "hi", "name": "Hindi", "native": "हिंदी"},
                {"code": "pa", "name": "Punjabi", "native": "ਪੰਜਾਬੀ"}
            ],
            punjab_districts: [
                {"id": "amritsar", "name": "Amritsar", "major_crops": ["paddy", "wheat", "cotton"]},
                {"id": "ludhiana", "name": "Ludhiana", "major_crops": ["paddy", "wheat", "maize"]},
                {"id": "jalandhar", "name": "Jalandhar", "major_crops": ["paddy", "wheat", "cotton"]},
                {"id": "patiala", "name": "Patiala", "major_crops": ["paddy", "wheat", "cotton"]},
                {"id": "bathinda", "name": "Bathinda", "major_crops": ["cotton", "wheat", "paddy"]},
                {"id": "mohali", "name": "Mohali", "major_crops": ["wheat", "paddy", "maize"]},
                {"id": "firozpur", "name": "Firozpur", "major_crops": ["cotton", "wheat", "paddy"]},
                {"id": "gurdaspur", "name": "Gurdaspur", "major_crops": ["paddy", "wheat", "maize"]}
            ],
            soil_types: [
                {"id": "alluvial", "name": "Alluvial Soil", "characteristics": "Rich in potash, phosphoric acid and lime", "best_for": ["paddy", "wheat", "maize"]},
                {"id": "black", "name": "Black Soil", "characteristics": "High clay content, retains moisture", "best_for": ["cotton", "jowar", "arhar"]},
                {"id": "sandy_loam", "name": "Sandy Loam", "characteristics": "Good drainage, easy to work", "best_for": ["groundnut", "bajra", "sunflower"]},
                {"id": "clay_loam", "name": "Clay Loam", "characteristics": "Good water retention, fertile", "best_for": ["wheat", "barley", "gram"]}
            ],
            fertilizer_guide: {
                urea: {"npk": "46-0-0", "cost_per_kg": 7, "usage": "Primary nitrogen source"},
                dap: {"npk": "18-46-0", "cost_per_kg": 32, "usage": "Phosphorus and nitrogen source"},
                mop: {"npk": "0-0-60", "cost_per_kg": 20, "usage": "Potassium source"},
                complex: {"npk": "12-32-16", "cost_per_kg": 25, "usage": "Balanced NPK fertilizer"}
            },
            weather_punjab: {
                current: {"temperature": 24, "humidity": 65, "rainfall": 0, "wind_speed": 8, "uv_index": 4},
                forecast: [
                    {"day": "Today", "temp_max": 28, "temp_min": 18, "rain_chance": 10, "condition": "Clear Sky"},
                    {"day": "Tomorrow", "temp_max": 26, "temp_min": 16, "rain_chance": 20, "condition": "Partly Cloudy"},
                    {"day": "Day 3", "temp_max": 24, "temp_min": 14, "rain_chance": 40, "condition": "Light Rain"},
                    {"day": "Day 4", "temp_max": 22, "temp_min": 12, "rain_chance": 60, "condition": "Moderate Rain"},
                    {"day": "Day 5", "temp_max": 25, "temp_min": 15, "rain_chance": 15, "condition": "Sunny"}
                ]
            }
        };
        
        this.translations = {
            en: {
                greeting: "Hello! How can I help you with your Punjab farming today?",
                weather_advice: "Based on Punjab weather conditions, I recommend checking soil moisture before irrigation.",
                crop_advice: "Choose crops suitable for Punjab's soil and climate. Check MSP rates for better profits.",
                cost_advice: "Calculate your farming costs with real Punjab data to maximize profits."
            },
            hi: {
                greeting: "नमस्ते! आज मैं आपकी पंजाब की खेती में कैसे मदद कर सकता हूँ?",
                weather_advice: "पंजाब की मौसम स्थिति के आधार पर, मैं सिंचाई से पहले मिट्टी की नमी की जांच की सलाह देता हूं।",
                crop_advice: "पंजाब की मिट्टी और जलवायु के लिए उपयुक्त फसलें चुनें। बेहतर मुनाफे के लिए एमएसपी दरों की जांच करें।",
                cost_advice: "अधिकतम लाभ के लिए वास्तविक पंजाब डेटा के साथ अपनी खेती की लागत की गणना करें।"
            },
            pa: {
                greeting: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਅੱਜ ਮੈਂ ਤੁਹਾਡੀ ਪੰਜਾਬ ਦੀ ਖੇਤੀ ਵਿੱਚ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?",
                weather_advice: "ਪੰਜਾਬ ਦੇ ਮੌਸਮ ਦੀ ਸਥਿਤੀ ਦੇ ਆਧਾਰ 'ਤੇ, ਮੈਂ ਸਿੰਚਾਈ ਤੋਂ ਪਹਿਲਾਂ ਮਿੱਟੀ ਦੀ ਨਮੀ ਦੀ ਜਾਂਚ ਦੀ ਸਲਾਹ ਦਿੰਦਾ ਹਾਂ।",
                crop_advice: "ਪੰਜਾਬ ਦੀ ਮਿੱਟੀ ਅਤੇ ਜਲਵਾਯੂ ਲਈ ਢੁਕਵੀਂ ਫਸਲਾਂ ਚੁਣੋ। ਬਿਹਤਰ ਮੁਨਾਫੇ ਲਈ MSP ਦਰਾਂ ਦੀ ਜਾਂਚ ਕਰੋ।",
                cost_advice: "ਵੱਧ ਤੋਂ ਵੱਧ ਮੁਨਾਫੇ ਲਈ ਅਸਲ ਪੰਜਾਬ ਡੇਟਾ ਨਾਲ ਆਪਣੀ ਖੇਤੀ ਦੀ ਲਾਗਤ ਦੀ ਗਿਣਤੀ ਕਰੋ।"
            }
        };
        
        this.init();
    }
    
    init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.setupApplication();
            });
        } else {
            this.setupApplication();
        }
    }
    
    setupApplication() {
        this.setupEventListeners();
        this.showLanguageModal();
        this.initializeWeather();
        this.initializeVoiceRecognition();
        this.displayMarketPrices();
        this.displayWeatherForecast();
        this.populateCropSelectors();
    }
    
    setupEventListeners() {
        document.body.addEventListener('click', (e) => {
            this.handleClick(e);
        });
        
        const cropForm = document.getElementById('cropAdvisoryForm');
        if (cropForm) {
            cropForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.generateCropAdvisory();
            });
        }
        
        const costForm = document.getElementById('costCalculatorForm');
        if (costForm) {
            costForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.calculateCosts();
            });
        }
        
        const seasonSelect = document.getElementById('seasonSelect');
        if (seasonSelect) {
            seasonSelect.addEventListener('change', () => {
                this.updateCropOptions();
            });
        }
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.hideLanguageModal();
                this.stopVoiceAssistant();
            }
        });
    }
    
    handleClick(e) {
        const target = e.target;
        
        if (target.closest('.language-btn')) {
            e.preventDefault();
            const langCode = target.closest('.language-btn').dataset.lang;
            this.setLanguage(langCode);
            return;
        }
        
        if (target.closest('#languageToggle')) {
            e.preventDefault();
            this.showLanguageModal();
            return;
        }
        
        const navElement = target.closest('[data-section]');
        if (navElement) {
            e.preventDefault();
            const section = navElement.dataset.section;
            this.navigateToSection(section);
            return;
        }
        
        if (target.closest('.back-btn')) {
            e.preventDefault();
            this.navigateToSection('home');
            return;
        }
        
        if (target.closest('#voiceBtn')) {
            e.preventDefault();
            this.toggleVoiceAssistant();
            return;
        }
        
        if (target.closest('#stopVoice')) {
            e.preventDefault();
            this.stopVoiceAssistant();
            return;
        }
        
        if (target.classList.contains('modal')) {
            e.preventDefault();
            this.hideLanguageModal();
            return;
        }
        
        if (target.closest('.logo')) {
            e.preventDefault();
            this.navigateToSection('home');
            return;
        }
    }
    
    showLanguageModal() {
        const modal = document.getElementById('languageModal');
        if (modal) {
            modal.classList.remove('hidden');
        }
    }
    
    hideLanguageModal() {
        const modal = document.getElementById('languageModal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }
    
    setLanguage(langCode) {
        this.currentLanguage = langCode;
        const language = this.data.languages.find(l => l.code === langCode);
        if (language) {
            const displayElement = document.getElementById('currentLangDisplay');
            if (displayElement) {
                displayElement.textContent = language.native;
            }
        }
        this.hideLanguageModal();
        localStorage.setItem('selectedLanguage', this.currentLanguage);
    }
    
    navigateToSection(sectionId) {
        const sections = document.querySelectorAll('.section');
        sections.forEach(section => {
            section.classList.remove('active');
        });
        
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
        }
        
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.classList.remove('active');
        });
        
        const activeNavItem = document.querySelector(`.nav-item[data-section="${sectionId}"]`);
        if (activeNavItem) {
            activeNavItem.classList.add('active');
        }
        
        this.currentSection = sectionId;
        
        // Initialize section-specific content when navigating
        if (sectionId === 'weather') {
            this.displayWeatherForecast();
        } else if (sectionId === 'market-prices') {
            this.displayMarketPrices();
            setTimeout(() => {
                this.renderPriceChart();
            }, 100);
        } else if (sectionId === 'crop-advisory') {
            // Ensure crop options are available when entering advisory section
            this.initializeAdvisorySection();
        }
    }
    
    initializeAdvisorySection() {
        // Populate crop selector even without season selection initially with all crops
        const cropSelect = document.getElementById('cropSelect');
        if (cropSelect && cropSelect.options.length <= 1) {
            const allCrops = [...this.data.punjab_crops.kharif, ...this.data.punjab_crops.rabi];
            cropSelect.innerHTML = '<option value="">Choose your crop</option>';
            allCrops.forEach(crop => {
                const option = document.createElement('option');
                option.value = crop.id;
                option.textContent = `${crop.name} (${crop.season})`;
                cropSelect.appendChild(option);
            });
        }
    }
    
    populateCropSelectors() {
        const calcCropSelect = document.getElementById('calcCropSelect');
        
        // Get all crops for the cost calculator
        const allCrops = [...this.data.punjab_crops.kharif, ...this.data.punjab_crops.rabi];
        
        if (calcCropSelect) {
            calcCropSelect.innerHTML = '<option value="">Choose crop</option>';
            allCrops.forEach(crop => {
                const option = document.createElement('option');
                option.value = crop.id;
                option.textContent = `${crop.name} (${crop.season})`;
                calcCropSelect.appendChild(option);
            });
        }
        
        // Also initialize the advisory crop selector
        this.initializeAdvisorySection();
    }
    
    updateCropOptions() {
        const seasonSelect = document.getElementById('seasonSelect');
        const cropSelect = document.getElementById('cropSelect');
        
        if (!seasonSelect || !cropSelect) return;
        
        const selectedSeason = seasonSelect.value;
        cropSelect.innerHTML = '<option value="">Choose your crop</option>';
        
        if (selectedSeason) {
            const crops = this.data.punjab_crops[selectedSeason] || [];
            crops.forEach(crop => {
                const option = document.createElement('option');
                option.value = crop.id;
                option.textContent = crop.name;
                cropSelect.appendChild(option);
            });
        } else {
            // If no season selected, show all crops with season labels
            const allCrops = [...this.data.punjab_crops.kharif, ...this.data.punjab_crops.rabi];
            allCrops.forEach(crop => {
                const option = document.createElement('option');
                option.value = crop.id;
                option.textContent = `${crop.name} (${crop.season})`;
                cropSelect.appendChild(option);
            });
        }
    }
    
    initializeWeather() {
        this.updateWeatherDisplay();
    }
    
    updateWeatherDisplay() {
        const weather = this.data.weather_punjab.current;
        const tempElement = document.getElementById('currentTemp');
        const humidityElement = document.getElementById('humidity');
        const windElement = document.getElementById('windSpeed');
        const uvElement = document.getElementById('uvIndex');
        
        if (tempElement) tempElement.textContent = `${weather.temperature}°C`;
        if (humidityElement) humidityElement.textContent = `${weather.humidity}%`;
        if (windElement) windElement.textContent = `${weather.wind_speed} km/h`;
        if (uvElement) uvElement.textContent = weather.uv_index;
    }
    
    displayWeatherForecast() {
        const forecastGrid = document.getElementById('forecastGrid');
        if (!forecastGrid) return;
        
        forecastGrid.innerHTML = '';
        
        this.data.weather_punjab.forecast.forEach(day => {
            const forecastCard = document.createElement('div');
            forecastCard.className = 'forecast-card';
            
            const icon = this.getWeatherIcon(day.condition);
            
            forecastCard.innerHTML = `
                <div class="forecast-day">${day.day}</div>
                <div class="forecast-icon">
                    <i class="${icon}"></i>
                </div>
                <div class="forecast-temps">
                    <span class="temp-max">${day.temp_max}°</span>
                    <span class="temp-min">${day.temp_min}°</span>
                </div>
                <div class="rain-chance">${day.rain_chance}% rain</div>
                <div class="condition">${day.condition}</div>
            `;
            
            forecastGrid.appendChild(forecastCard);
        });
        
        // Update weather alerts
        const alertsContainer = document.getElementById('weatherAlerts');
        if (alertsContainer) {
            alertsContainer.innerHTML = `
                <div class="alert-item">
                    <span class="alert-icon"><i class="fas fa-cloud-rain"></i></span>
                    <div class="alert-content">
                        <h5>Weather Advisory</h5>
                        <p>Light to moderate rain expected in next 2-3 days. Plan irrigation accordingly and postpone pesticide application if possible.</p>
                    </div>
                </div>
            `;
        }
    }
    
    getWeatherIcon(condition) {
        const icons = {
            'Partly Cloudy': 'fas fa-cloud-sun',
            'Light Rain': 'fas fa-cloud-rain',
            'Moderate Rain': 'fas fa-cloud-showers-heavy',
            'Sunny': 'fas fa-sun',
            'Clear Sky': 'fas fa-sun'
        };
        return icons[condition] || 'fas fa-cloud';
    }
    
    displayMarketPrices() {
        const priceGrid = document.getElementById('priceGrid');
        if (!priceGrid) return;
        
        priceGrid.innerHTML = '';
        
        // Display top 6 crops with highest market prices
        const allCrops = [...this.data.punjab_crops.kharif, ...this.data.punjab_crops.rabi];
        const topCrops = allCrops.sort((a, b) => b.market_price - a.market_price).slice(0, 6);
        
        topCrops.forEach(crop => {
            const priceCard = document.createElement('div');
            priceCard.className = 'price-card';
            
            // Calculate MSP change
            const mspChange = crop.msp_2024_25 - crop.msp_2023_24;
            const changeClass = mspChange >= 0 ? 'positive' : 'negative';
            const changeSymbol = mspChange >= 0 ? '+' : '';
            
            priceCard.innerHTML = `
                <div class="price-header">
                    <span class="crop-name">${crop.name}</span>
                    <span class="price-change ${changeClass}">${changeSymbol}₹${mspChange}</span>
                </div>
                <div class="price-value">₹${crop.market_price}</div>
                <div class="price-unit">per ${crop.market_price_unit}</div>
                <div class="price-market">${crop.market_grade}</div>
                <div class="msp-info">
                    <div class="msp-label">MSP 2024-25:</div>
                    <div class="msp-value">₹${crop.msp_2024_25}/quintal</div>
                </div>
            `;
            
            priceGrid.appendChild(priceCard);
        });
    }
    
    renderPriceChart() {
        const chartCanvas = document.getElementById('priceChart');
        if (!chartCanvas || !window.Chart) return;
        
        const ctx = chartCanvas.getContext('2d');
        
        if (this.priceChart) {
            this.priceChart.destroy();
        }
        
        // Get MSP data for trending crops
        const trendingCrops = ['paddy', 'wheat', 'cotton', 'maize'];
        const allCrops = [...this.data.punjab_crops.kharif, ...this.data.punjab_crops.rabi];
        
        const datasets = trendingCrops.map((cropId, index) => {
            const crop = allCrops.find(c => c.id === cropId);
            if (!crop) return null;
            
            const colors = ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F'];
            
            return {
                label: crop.name,
                data: [crop.msp_2022_23, crop.msp_2023_24, crop.msp_2024_25],
                borderColor: colors[index],
                backgroundColor: colors[index] + '20',
                tension: 0.4
            };
        }).filter(Boolean);
        
        this.priceChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['2022-23', '2023-24', '2024-25'],
                datasets: datasets
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'MSP Trends - Punjab Major Crops (₹ per quintal)'
                    },
                    legend: {
                        display: true,
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        title: {
                            display: true,
                            text: 'MSP (₹)'
                        }
                    },
                    x: {
                        title: {
                            display: true,
                            text: 'Year'
                        }
                    }
                }
            }
        });
    }
    
    generateCropAdvisory() {
        const formData = {
            season: document.getElementById('seasonSelect').value,
            crop: document.getElementById('cropSelect').value,
            district: document.getElementById('districtSelect').value,
            soil: document.getElementById('soilSelect').value,
            landArea: document.getElementById('landArea').value
        };
        
        if (!formData.crop || !formData.district || !formData.soil) {
            alert('Please select crop, district, and soil type');
            return;
        }
        
        const recommendations = this.generatePunjabRecommendations(formData);
        this.displayAdvisoryResults(recommendations);
        
        const resultsElement = document.getElementById('advisoryResults');
        if (resultsElement) {
            resultsElement.classList.remove('hidden');
        }
    }
    
    generatePunjabRecommendations(formData) {
        const allCrops = [...this.data.punjab_crops.kharif, ...this.data.punjab_crops.rabi];
        const cropData = allCrops.find(c => c.id === formData.crop);
        
        if (!cropData) return null;
        
        const district = this.data.punjab_districts.find(d => d.id === formData.district);
        const soilType = this.data.soil_types.find(s => s.id === formData.soil);
        const landArea = parseFloat(formData.landArea) || 1;
        
        return {
            planting: {
                title: `Planting Schedule for ${cropData.name}`,
                content: `<strong>Optimal Growing Conditions:</strong><br/>
                • Temperature Range: ${cropData.temperature}<br/>
                • Rainfall Requirement: ${cropData.rainfall}<br/>
                • Growth Period: ${cropData.lifespan}<br/>
                • Soil Type: ${cropData.soil_type}<br/>
                • Best Planting Time: ${cropData.season === 'Kharif' ? 'June-July' : 'November-December'}`
            },
            fertilizer: {
                title: "Fertilizer Recommendations",
                content: `<strong>Recommended Fertilizers:</strong><br/>
                • Primary: ${cropData.fertilizer}<br/>
                • Soil Content: ${cropData.soil_content}<br/>
                <strong>Application Schedule:</strong><br/>
                • Basal dose at sowing time<br/>
                • Top dressing at 30-45 days after sowing<br/>
                • Final application during flowering stage`
            },
            cost: {
                title: `Cost Analysis for ${landArea} hectare(s)`,
                content: `<strong>Investment Breakdown:</strong><br/>
                • Total Cultivation Cost: ₹${(cropData.cost_per_hectare * landArea).toLocaleString()}<br/>
                • Expected Yield: ${(cropData.expected_yield * landArea).toFixed(1)} quintals<br/>
                • Revenue at MSP: ₹${((cropData.expected_yield * landArea) * cropData.msp_2024_25).toLocaleString()}<br/>
                • Estimated Profit: ₹${(((cropData.expected_yield * landArea) * cropData.msp_2024_25) - (cropData.cost_per_hectare * landArea)).toLocaleString()}`
            },
            msp: {
                title: "MSP & Market Information",
                content: `<strong>Price Information:</strong><br/>
                • Current MSP (2024-25): ₹${cropData.msp_2024_25}/quintal<br/>
                • Previous Year MSP: ₹${cropData.msp_2023_24}/quintal<br/>
                • Market Price: ₹${cropData.market_price}/quintal<br/>
                • Grade: ${cropData.market_grade}<br/>
                <strong>Recommendation:</strong> ${cropData.market_price > cropData.msp_2024_25 ? 'Good market rates available' : 'MSP provides assured price'}`
            }
        };
    }
    
    displayAdvisoryResults(recommendations) {
        const elements = {
            plantingSchedule: document.getElementById('plantingSchedule'),
            fertilizerPlan: document.getElementById('fertilizerPlan'),
            costAnalysis: document.getElementById('costAnalysis'),
            mspInfo: document.getElementById('mspInfo')
        };
        
        if (elements.plantingSchedule) elements.plantingSchedule.innerHTML = recommendations.planting.content;
        if (elements.fertilizerPlan) elements.fertilizerPlan.innerHTML = recommendations.fertilizer.content;
        if (elements.costAnalysis) elements.costAnalysis.innerHTML = recommendations.cost.content;
        if (elements.mspInfo) elements.mspInfo.innerHTML = recommendations.msp.content;
    }
    
    calculateCosts() {
        const cropId = document.getElementById('calcCropSelect').value;
        const landArea = parseFloat(document.getElementById('calcLandArea').value);
        
        if (!cropId || !landArea) {
            alert('Please select crop and enter land area');
            return;
        }
        
        const allCrops = [...this.data.punjab_crops.kharif, ...this.data.punjab_crops.rabi];
        const crop = allCrops.find(c => c.id === cropId);
        
        if (!crop) return;
        
        const calculations = this.performCostCalculations(crop, landArea);
        this.displayCalculatorResults(calculations);
        
        const resultsElement = document.getElementById('calculatorResults');
        if (resultsElement) {
            resultsElement.classList.remove('hidden');
        }
    }
    
    performCostCalculations(crop, landArea) {
        const totalCost = crop.cost_per_hectare * landArea;
        const expectedYield = crop.expected_yield * landArea;
        const revenueAtMSP = expectedYield * crop.msp_2024_25;
        const revenueAtMarket = expectedYield * crop.market_price;
        const netProfitMSP = revenueAtMSP - totalCost;
        const netProfitMarket = revenueAtMarket - totalCost;
        const roiMSP = ((netProfitMSP / totalCost) * 100);
        const roiMarket = ((netProfitMarket / totalCost) * 100);
        
        return {
            crop: crop,
            landArea: landArea,
            totalCost: totalCost,
            expectedYield: expectedYield,
            revenueAtMSP: revenueAtMSP,
            revenueAtMarket: revenueAtMarket,
            netProfitMSP: netProfitMSP,
            netProfitMarket: netProfitMarket,
            roiMSP: roiMSP,
            roiMarket: roiMarket,
            bestOption: revenueAtMarket > revenueAtMSP ? 'market' : 'msp'
        };
    }
    
    displayCalculatorResults(calc) {
        // Update summary cards
        document.getElementById('totalCost').textContent = `₹${calc.totalCost.toLocaleString()}`;
        document.getElementById('expectedRevenue').textContent = `₹${Math.max(calc.revenueAtMSP, calc.revenueAtMarket).toLocaleString()}`;
        document.getElementById('netProfit').textContent = `₹${Math.max(calc.netProfitMSP, calc.netProfitMarket).toLocaleString()}`;
        document.getElementById('roi').textContent = `${Math.max(calc.roiMSP, calc.roiMarket).toFixed(1)}%`;
        
        // Detailed breakdown
        const breakdownContainer = document.getElementById('detailedBreakdown');
        if (breakdownContainer) {
            breakdownContainer.innerHTML = `
                <div class="result-card card">
                    <h4><i class="fas fa-seedling"></i> Crop Details</h4>
                    <div class="result-content">
                        <strong>Crop:</strong> ${calc.crop.name}<br/>
                        <strong>Land Area:</strong> ${calc.landArea} hectare(s)<br/>
                        <strong>Expected Yield:</strong> ${calc.expectedYield.toFixed(1)} quintals<br/>
                        <strong>Growth Period:</strong> ${calc.crop.lifespan}
                    </div>
                </div>
                <div class="result-card card">
                    <h4><i class="fas fa-rupee-sign"></i> MSP vs Market Price</h4>
                    <div class="result-content">
                        <strong>MSP 2024-25:</strong> ₹${calc.crop.msp_2024_25}/quintal<br/>
                        <strong>Current Market:</strong> ₹${calc.crop.market_price}/quintal<br/>
                        <strong>Revenue at MSP:</strong> ₹${calc.revenueAtMSP.toLocaleString()}<br/>
                        <strong>Revenue at Market:</strong> ₹${calc.revenueAtMarket.toLocaleString()}<br/>
                        <strong style="color: #2E7D32;">Recommended:</strong> ${calc.bestOption === 'market' ? 'Sell at Market Price' : 'Sell at MSP (Assured)'}
                    </div>
                </div>
                <div class="result-card card">
                    <h4><i class="fas fa-chart-line"></i> Profitability Analysis</h4>
                    <div class="result-content">
                        <strong>Break-even Yield:</strong> ${(calc.totalCost / Math.max(calc.crop.msp_2024_25, calc.crop.market_price)).toFixed(1)} quintals<br/>
                        <strong>ROI at MSP:</strong> ${calc.roiMSP.toFixed(1)}%<br/>
                        <strong>ROI at Market:</strong> ${calc.roiMarket.toFixed(1)}%<br/>
                        <strong>Risk Level:</strong> ${calc.roiMSP > 20 ? 'Low Risk' : calc.roiMSP > 10 ? 'Medium Risk' : 'High Risk'}
                    </div>
                </div>
                <div class="result-card card">
                    <h4><i class="fas fa-lightbulb"></i> Recommendations</h4>
                    <div class="result-content">
                        ${this.generateFarmingRecommendations(calc)}
                    </div>
                </div>
            `;
        }
    }
    
    generateFarmingRecommendations(calc) {
        let recommendations = [];
        
        if (calc.roiMSP > 25) {
            recommendations.push("• Excellent crop choice with high profitability");
        } else if (calc.roiMSP > 15) {
            recommendations.push("• Good crop choice with decent returns");
        } else {
            recommendations.push("• Consider alternative crops for better returns");
        }
        
        if (calc.revenueAtMarket > calc.revenueAtMSP) {
            recommendations.push("• Market price is favorable, consider direct market sales");
        } else {
            recommendations.push("• MSP provides assured returns, recommended for risk-averse farmers");
        }
        
        recommendations.push(`• Focus on ${calc.crop.fertilizer.toLowerCase()} for optimal yield`);
        recommendations.push(`• Monitor soil health as crop prefers ${calc.crop.soil_type.toLowerCase()}`);
        
        return recommendations.join('<br/>');
    }
    
    initializeVoiceRecognition() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
            this.recognition.lang = this.getLanguageCode();
            
            this.recognition.onstart = () => {
                this.isListening = true;
                const voiceFeedback = document.getElementById('voiceFeedback');
                const voiceStatus = document.getElementById('voiceStatus');
                if (voiceFeedback) voiceFeedback.classList.remove('hidden');
                if (voiceStatus) voiceStatus.textContent = 'Listening...';
            };
            
            this.recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                this.processVoiceCommand(transcript);
            };
            
            this.recognition.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                this.stopVoiceAssistant();
            };
            
            this.recognition.onend = () => {
                this.isListening = false;
                const voiceFeedback = document.getElementById('voiceFeedback');
                if (voiceFeedback) voiceFeedback.classList.add('hidden');
            };
        }
    }
    
    getLanguageCode() {
        const langMap = {
            'en': 'en-US',
            'hi': 'hi-IN',
            'pa': 'pa-IN'
        };
        return langMap[this.currentLanguage] || 'en-US';
    }
    
    toggleVoiceAssistant() {
        if (!this.recognition) {
            alert('Voice recognition not supported in this browser');
            return;
        }
        
        if (this.isListening) {
            this.stopVoiceAssistant();
        } else {
            try {
                this.recognition.lang = this.getLanguageCode();
                this.recognition.start();
            } catch (error) {
                console.error('Error starting voice recognition:', error);
                alert('Voice recognition failed to start. Please try again.');
            }
        }
    }
    
    stopVoiceAssistant() {
        if (this.recognition && this.isListening) {
            this.recognition.stop();
        }
        this.isListening = false;
        const voiceFeedback = document.getElementById('voiceFeedback');
        if (voiceFeedback) voiceFeedback.classList.add('hidden');
    }
    
    processVoiceCommand(command) {
        const voiceStatus = document.getElementById('voiceStatus');
        if (voiceStatus) {
            voiceStatus.textContent = `Processing: "${command}"`;
        }
        
        const lowerCommand = command.toLowerCase();
        let response = '';
        
        if (lowerCommand.includes('weather') || lowerCommand.includes('मौसम') || lowerCommand.includes('ਮੌਸਮ')) {
            response = this.getWeatherResponse();
            this.navigateToSection('weather');
        } else if (lowerCommand.includes('price') || lowerCommand.includes('कीमत') || lowerCommand.includes('ਕੀਮਤ') || lowerCommand.includes('msp')) {
            response = this.getPriceResponse();
            this.navigateToSection('market-prices');
        } else if (lowerCommand.includes('cost') || lowerCommand.includes('calculate') || lowerCommand.includes('लागत') || lowerCommand.includes('ਲਾਗਤ')) {
            response = this.translations[this.currentLanguage]?.cost_advice || this.translations.en.cost_advice;
            this.navigateToSection('cost-calculator');
        } else if (lowerCommand.includes('crop') || lowerCommand.includes('फसल') || lowerCommand.includes('ਫਸਲ')) {
            response = this.translations[this.currentLanguage]?.crop_advice || this.translations.en.crop_advice;
            this.navigateToSection('crop-advisory');
        } else {
            response = this.translations[this.currentLanguage]?.greeting || this.translations.en.greeting;
        }
        
        this.speakResponse(response);
    }
    
    getWeatherResponse() {
        const weather = this.data.weather_punjab.current;
        return `Current temperature in Punjab is ${weather.temperature} degrees celsius with ${weather.humidity} percent humidity. UV index is ${weather.uv_index}. ${this.translations[this.currentLanguage]?.weather_advice || this.translations.en.weather_advice}`;
    }
    
    getPriceResponse() {
        const topCrops = [...this.data.punjab_crops.kharif, ...this.data.punjab_crops.rabi]
            .sort((a, b) => b.market_price - a.market_price)
            .slice(0, 3);
        
        let response = "Current Punjab crop prices: ";
        topCrops.forEach(crop => {
            response += `${crop.name} MSP is ${crop.msp_2024_25} rupees per quintal. `;
        });
        return response;
    }
    
    speakResponse(text) {
        if (this.synthesis && this.synthesis.speak) {
            this.synthesis.cancel();
            
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = this.getLanguageCode();
            utterance.rate = 0.9;
            utterance.pitch = 1;
            
            const voiceStatus = document.getElementById('voiceStatus');
            utterance.onstart = () => {
                if (voiceStatus) voiceStatus.textContent = 'Speaking...';
            };
            
            utterance.onend = () => {
                setTimeout(() => {
                    const voiceFeedback = document.getElementById('voiceFeedback');
                    if (voiceFeedback) voiceFeedback.classList.add('hidden');
                }, 1000);
            };
            
            this.synthesis.speak(utterance);
        }
    }
}

// Initialize the Punjab AgriAdvisor application
document.addEventListener('DOMContentLoaded', () => {
    const app = new PunjabAgriAdvisorApp();
    window.PunjabAgriApp = app;
});

// Service Worker Registration for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Utility functions for localStorage
const AppStorage = {
    save: (key, data) => {
        try {
            localStorage.setItem(key, JSON.stringify(data));
        } catch (error) {
            console.error('Error saving to localStorage:', error);
        }
    },
    
    load: (key, defaultValue = null) => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error('Error loading from localStorage:', error);
            return defaultValue;
        }
    },
    
    remove: (key) => {
        try {
            localStorage.removeItem(key);
        } catch (error) {
            console.error('Error removing from localStorage:', error);
        }
    }
};