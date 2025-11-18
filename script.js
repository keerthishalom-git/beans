// Tab Switching Functionality
function switchTab(tabName) {
    // Update tab buttons
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Update feed content
    const feeds = document.querySelectorAll('.feed-content');
    feeds.forEach(feed => {
        feed.classList.remove('active');
    });
    document.getElementById(tabName + '-feed').classList.add('active');
}

// Post Actions
document.addEventListener('DOMContentLoaded', function() {
    // Handle post action clicks
    const postActions = document.querySelectorAll('.post-action');
    postActions.forEach(action => {
        action.addEventListener('click', function() {
            console.log('Action clicked:', this.textContent);
            // Add your action handling logic here
        });
    });
    
    // Handle apply button clicks
    const applyButtons = document.querySelectorAll('.apply-btn');
    applyButtons.forEach(button => {
        button.addEventListener('click', function() {
            console.log('Apply button clicked');
            // Add your application logic here
            alert('Application feature coming soon!');
        });
    });
    
    // Handle spill beans button
    const spillBtn = document.querySelector('.spill-btn');
    if (spillBtn) {
        spillBtn.addEventListener('click', function() {
            const textarea = document.querySelector('.composer-input');
            const content = textarea.value.trim();
            
            if (content) {
                console.log('Posting:', content);
                // Add your post creation logic here
                alert('Your beans have been spilled! (Feature coming soon)');
                textarea.value = '';
            } else {
                alert('Please write something before spilling your beans!');
            }
        });
    }
    
    // Handle quick action buttons
    const actionButtons = document.querySelectorAll('.action-btn');
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const actionText = this.textContent.trim();
            console.log('Quick action clicked:', actionText);
            
            // Focus on composer for "Spill Your Beans"
            if (actionText === 'Spill Your Beans') {
                document.querySelector('.composer-input').focus();
            }
        });
    });
    
    // Handle icon buttons in composer
    const iconButtons = document.querySelectorAll('.icon-btn');
    iconButtons.forEach(button => {
        button.addEventListener('click', function() {
            console.log('Icon button clicked:', this.title);
            alert(this.title + ' feature coming soon!');
        });
    });
});

// Optional: Auto-resize textarea
const textarea = document.querySelector('.composer-input');
if (textarea) {
    textarea.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
    });
}