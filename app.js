const button = document.getElementById('colorBtn');

button.addEventListener('click', function() {
    // Array of colors to cycle through
    const colors = ['red', 'blue', 'green', 'purple', 'orange', '#FF6347', '#FFD700','#4169E1','#7F00FF','#FF6F61','#3EB489','#FF7F50','#FFD700','#40E0D0','#E6E6FA'];
    
    // Get current color
    const currentColor = document.body.style.color;
    
    // Find next color in array
    let nextColorIndex = colors.indexOf(currentColor) + 1;
    
    // Reset to first color if at end of array
    if (nextColorIndex >= colors.length) {
        nextColorIndex = 0;
    }
    
    // Apply new font color
    document.body.style.color = colors[nextColorIndex];
});