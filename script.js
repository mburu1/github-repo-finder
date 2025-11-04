// DOM Elements
const languageSelect = document.getElementById('language-select');
const searchBtn = document.getElementById('search-btn');
const refreshBtn = document.getElementById('refresh-btn');
const retryBtn = document.getElementById('retry-btn');

// State containers
const loadingState = document.getElementById('loading-state');
const emptyState = document.getElementById('empty-state');
const errorState = document.getElementById('error-state');
const repoDisplay = document.getElementById('repo-display');

// Repository elements
const repoName = document.getElementById('repo-name');
const repoLink = document.getElementById('repo-link');
const repoDescription = document.getElementById('repo-description');
const repoStars = document.getElementById('repo-stars');
const repoForks = document.getElementById('repo-forks');
const repoIssues = document.getElementById('repo-issues');
const repoLanguage = document.getElementById('repo-language');
const repoUpdated = document.getElementById('repo-updated');
const errorMessage = document.getElementById('error-message');

// State management
let currentLanguage = '';
let languages = [];

// API Configuration
const GITHUB_API_BASE = 'https://api.github.com';
const LANGUAGES_URL = 'https://raw.githubusercontent.com/kamranahmedse/githunt/master/src/components/filters/language-filter/languages.json';

/**
 * Initialize the application
 */
async function init() {
    try {
        await loadLanguages();
        setupEventListeners();
    } catch (error) {
        showError('Failed to load programming languages. Please refresh the page.');
    }
}

/**
 * Load programming languages from the external JSON file
 */
async function loadLanguages() {
    try {
        const response = await fetch(LANGUAGES_URL);
        if (!response.ok) {
            throw new Error('Failed to fetch languages');
        }
        
        languages = await response.json();
        populateLanguageDropdown();
    } catch (error) {
        console.error('Error loading languages:', error);
        throw error;
    }
}

/**
 * Populate the language dropdown with options
 */
function populateLanguageDropdown() {
    // Clear existing options except the first one
    languageSelect.innerHTML = '<option value="">-- Choose a language --</option>';
    
    // Add language options
    languages.forEach(lang => {
        const option = document.createElement('option');
        option.value = lang.value;
        option.textContent = lang.title;
        languageSelect.appendChild(option);
    });
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
    languageSelect.addEventListener('change', handleLanguageChange);
    searchBtn.addEventListener('click', handleSearch);
    refreshBtn.addEventListener('click', handleSearch);
    retryBtn.addEventListener('click', handleRetry);
}

/**
 * Handle language selection change
 */
function handleLanguageChange(e) {
    currentLanguage = e.target.value;
    searchBtn.disabled = !currentLanguage;
}

/**
 * Handle search button click
 */
async function handleSearch() {
    if (!currentLanguage) return;
    
    showLoading();
    
    try {
        const repository = await fetchRandomRepository(currentLanguage);
        displayRepository(repository);
    } catch (error) {
        console.error('Error fetching repository:', error);
        showError(error.message);
    }
}

/**
 * Handle retry button click
 */
function handleRetry() {
    hideAllStates();
    showState(emptyState);
}

/**
 * Fetch a random repository for the selected language
 */
async function fetchRandomRepository(language) {
    try {
        // Generate a random page number (1-10) to get varied results
        const randomPage = Math.floor(Math.random() * 10) + 1;
        
        // Build the search query
        const query = `language:${language}`;
        const sort = 'stars'; // Sort by stars to get quality repositories
        const order = 'desc';
        const perPage = 100; // Get 100 results to have more variety
        
        const url = `${GITHUB_API_BASE}/search/repositories?q=${encodeURIComponent(query)}&sort=${sort}&order=${order}&per_page=${perPage}&page=${randomPage}`;
        
        const response = await fetch(url);
        
        // Handle rate limiting
        if (response.status === 403) {
            const resetTime = response.headers.get('X-RateLimit-Reset');
            const resetDate = new Date(resetTime * 1000);
            throw new Error(`GitHub API rate limit exceeded. Try again after ${resetDate.toLocaleTimeString()}`);
        }
        
        if (!response.ok) {
            throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
        }
        
        const data = await response.json();
        
        // Check if any repositories were found
        if (!data.items || data.items.length === 0) {
            throw new Error(`No repositories found for ${language}. Try another language.`);
        }
        
        // Select a random repository from the results
        const randomIndex = Math.floor(Math.random() * data.items.length);
        return data.items[randomIndex];
        
    } catch (error) {
        console.error('Fetch error:', error);
        throw error;
    }
}

/**
 * Display repository information
 */
function displayRepository(repo) {
    // Set repository name and link
    repoName.textContent = repo.full_name;
    repoLink.href = repo.html_url;
    
    // Set description or default message
    repoDescription.textContent = repo.description || 'No description available for this repository.';
    
    // Set statistics
    repoStars.textContent = formatNumber(repo.stargazers_count);
    repoForks.textContent = formatNumber(repo.forks_count);
    repoIssues.textContent = formatNumber(repo.open_issues_count);
    
    // Set language
    repoLanguage.textContent = repo.language || 'Unknown';
    
    // Set last updated date
    const updatedDate = new Date(repo.updated_at);
    repoUpdated.textContent = `Updated: ${formatDate(updatedDate)}`;
    
    // Show the repository display
    hideAllStates();
    showState(repoDisplay);
}

/**
 * Format large numbers with commas
 */
function formatNumber(num) {
    return num.toLocaleString();
}

/**
 * Format date to readable string
 */
function formatDate(date) {
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
        return 'Today';
    } else if (diffDays === 1) {
        return 'Yesterday';
    } else if (diffDays < 7) {
        return `${diffDays} days ago`;
    } else if (diffDays < 30) {
        const weeks = Math.floor(diffDays / 7);
        return `${weeks} ${weeks === 1 ? 'week' : 'weeks'} ago`;
    } else if (diffDays < 365) {
        const months = Math.floor(diffDays / 30);
        return `${months} ${months === 1 ? 'month' : 'months'} ago`;
    } else {
        return date.toLocaleDateString();
    }
}

/**
 * Show loading state
 */
function showLoading() {
    hideAllStates();
    showState(loadingState);
}

/**
 * Show error state
 */
function showError(message) {
    errorMessage.textContent = message;
    hideAllStates();
    showState(errorState);
}

/**
 * Hide all state containers
 */
function hideAllStates() {
    loadingState.classList.add('hidden');
    emptyState.classList.add('hidden');
    errorState.classList.add('hidden');
    repoDisplay.classList.add('hidden');
}

/**
 * Show a specific state container
 */
function showState(stateElement) {
    stateElement.classList.remove('hidden');
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);

