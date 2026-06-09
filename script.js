// Function that pulls a random selection out of the designated 3-color pool
function getRandomColor() {
    const colorPool = ['green', 'blue', 'red'];
    const randomIndex = Math.floor(Math.random() * colorPool.length);
    return colorPool[randomIndex];
}

// Wait until the DOM content is entirely processed by the browser
document.addEventListener('DOMContentLoaded', () => {
    
    // Select all h5 tags on the webpage
    const h5Tags = document.querySelectorAll('h5');

    // Loop through each found element and assign a click event listener
    h5Tags.forEach(tag => {
        tag.addEventListener('click', function() {
            // Pick a random color from our function
            const newColor = getRandomColor();
            
            // Apply it directly to the clicked element's inline style
            this.style.color = newColor;
        });
    });
    
});
