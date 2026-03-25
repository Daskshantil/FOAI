/**
 * Public API Playground - Main Logic
 * Integrated 4 APIs using fetch/async-await
 */

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements - Dog Finder
    const dogImg = document.getElementById('dog-img');
    const dogBreed = document.getElementById('dog-breed');
    const getDogBtn = document.getElementById('get-dog-btn');
    const copyDogUrlBtn = document.getElementById('copy-dog-url-btn');

    // DOM Elements - Joke Generator
    const jokeSetup = document.getElementById('joke-setup');
    const jokePunchline = document.getElementById('joke-punchline');
    const getJokeBtn = document.getElementById('get-joke-btn');
    const nextJokeBtn = document.getElementById('next-joke-btn');

    // DOM Elements - User Profile
    const userImg = document.getElementById('user-img');
    const userName = document.getElementById('user-name');
    const userEmail = document.getElementById('user-email');
    const userCountry = document.getElementById('user-country');
    const userDetails = document.getElementById('user-details');
    const getUserBtn = document.getElementById('get-user-btn');

    // DOM Elements - JSONPlaceholder
    const getPostsBtn = document.getElementById('get-posts-btn');
    const postsList = document.getElementById('posts-list');

    // Loading State
    const loader = document.getElementById('loading-overlay');

    const toggleLoader = (show) => {
        loader.classList.toggle('hidden', !show);
    };

    /**
     * 1. Dog Image API
     */
    const fetchDog = async () => {
        toggleLoader(true);
        try {
            const response = await fetch('https://dog.ceo/api/breeds/image/random');
            const data = await response.json();
            
            if (data.status === 'success') {
                const imageUrl = data.message;
                dogImg.src = imageUrl;
                dogImg.classList.remove('hidden');
                
                // Parse breed from URL: https://images.dog.ceo/breeds/hound-english/n02089973_1132.jpg
                const breedPart = imageUrl.split('/breeds/')[1].split('/')[0];
                const breedFormatted = breedPart.replace('-', ' ');
                dogBreed.textContent = `Breed: ${breedFormatted}`;
                
                copyDogUrlBtn.classList.remove('hidden');
                copyDogUrlBtn.onclick = () => {
                    navigator.clipboard.writeText(imageUrl);
                    const originalText = copyDogUrlBtn.textContent;
                    copyDogUrlBtn.textContent = 'Copied!';
                    setTimeout(() => copyDogUrlBtn.textContent = originalText, 2000);
                };
            }
        } catch (error) {
            console.error('Error fetching dog:', error);
            dogBreed.textContent = 'Error loading dog image.';
        } finally {
            toggleLoader(false);
        }
    };

    /**
     * 2. Random Joke API
     */
    const fetchJoke = async () => {
        toggleLoader(true);
        try {
            const response = await fetch('https://official-joke-api.appspot.com/random_joke');
            const data = await response.json();
            
            jokeSetup.textContent = data.setup;
            jokePunchline.textContent = data.punchline;
            jokePunchline.classList.remove('hidden');
            nextJokeBtn.classList.remove('hidden');
        } catch (error) {
            console.error('Error fetching joke:', error);
            jokeSetup.textContent = 'Error loading joke.';
        } finally {
            toggleLoader(false);
        }
    };

    /**
     * 3. Random User API
     */
    const fetchUser = async () => {
        toggleLoader(true);
        try {
            const response = await fetch('https://randomuser.me/api/');
            const data = await response.json();
            const user = data.results[0];
            
            userImg.src = user.picture.large;
            userImg.classList.remove('hidden');
            userName.textContent = `${user.name.first} ${user.name.last}`;
            userEmail.textContent = user.email;
            userCountry.textContent = `📍 ${user.location.country}`;
            userDetails.textContent = `Age: ${user.dob.age} | Phone: ${user.phone}`;
        } catch (error) {
            console.error('Error fetching user:', error);
            userName.textContent = 'Error loading user.';
        } finally {
            toggleLoader(false);
        }
    };

    /**
     * 4. JSONPlaceholder API (Posts)
     */
    const fetchPosts = async () => {
        toggleLoader(true);
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
            const data = await response.json();
            
            postsList.innerHTML = '';
            data.forEach(post => {
                const item = document.createElement('div');
                item.className = 'post-item';
                item.innerHTML = `
                    <h4>${post.title}</h4>
                    <p>${post.body.substring(0, 80)}...</p>
                `;
                postsList.appendChild(item);
            });
        } catch (error) {
            console.error('Error fetching posts:', error);
            postsList.innerHTML = '<p>Error loading posts.</p>';
        } finally {
            toggleLoader(false);
        }
    };

    // Event Listeners
    getDogBtn.addEventListener('click', fetchDog);
    getJokeBtn.addEventListener('click', fetchJoke);
    nextJokeBtn.addEventListener('click', fetchJoke);
    getUserBtn.addEventListener('click', fetchUser);
    getPostsBtn.addEventListener('click', fetchPosts);

    // Initial load
    fetchPosts();
});
