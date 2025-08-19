// Hamburger Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Task Flow Tabs
const tabButtons = document.querySelectorAll('.tab-button');
const flowTabs = document.querySelectorAll('.flow-tab');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const tabId = button.getAttribute('data-tab');

        tabButtons.forEach(btn => btn.classList.remove('active'));
        flowTabs.forEach(tab => tab.classList.remove('active'));

        button.classList.add('active');
        document.getElementById(tabId).classList.add('active');
    });
});

// Wireframe Tabs
const wireframeTabs = document.querySelectorAll('.wireframe-tab');
const wireframeScreens = document.querySelectorAll('.wireframe-screen');

wireframeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const screenId = tab.getAttribute('data-screen');

        wireframeTabs.forEach(t => t.classList.remove('active'));
        wireframeScreens.forEach(screen => screen.classList.remove('active'));

        tab.classList.add('active');
        document.getElementById(`${screenId}-screen`).classList.add('active');
    });
});