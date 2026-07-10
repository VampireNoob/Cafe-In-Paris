// navbar
function openNav() {
    document.querySelector("#myNav").style.width = "100%";
}
function closeNav() {
    document.querySelector("#myNav").style.width = "0%";
}

function myFunction() {
    let x = document.querySelector("#myLinks");
    if (x.style.display === "block") {
        x.style.display = "none";
    }
    else {
        x.style.display = "block";
    }
}

function myFunctionMobile() {
    let xx = document.querySelector("#myLinks");
    if (xx.style.display === "block" && window.innerWidth <= 800) {
        xx.style.display = "none";
    }
    else {
        xx.style.display = "block";
    }
}

// bewegung der bilder und textes
AOS.init({
    disable: false,
    startEvent: 'DOMContentLoaded',
    initClassName: 'aos-init',
    animatedClassName: 'aos-animate',
    useClassNames: false,
    disableMutationObserver: false,
    debounceDelay: 50,
    throttleDelay: 99,

    offset: 100,
    delay: 0.5,
    duration: 2000,
    easing: 'ease',
    once: false,
    mirror: false,
    anchorPlacement: 'top-bottom',
});

// buchungs knopf
let colors = ['#6e773d'];
gsap.to('#btn-table', {duration: 3, repeat: -1, yoyo: true, backgroundColor: function(i) {
    return colors[i%1]
}})

// unser sortiment
const wrapper = document.querySelector('.assortment-wrapper');
const prev = document.querySelector('#prev-btn');
const next = document.querySelector('#next-btn');
const categories = document.querySelectorAll('.category');
const dots = document.querySelectorAll('.dot');

function showCategory() {
    if (document.documentElement.clientWidth > 900) {
        dots[1].classList.add('active');
        dots[2].classList.add('active');

        let position = 0;
        let categoriesToShow = 3;
        let categoriesToScroll = 1;

        const categoriesCount = categories.length;
        let categoryWidth = wrapper.clientWidth / categoriesToShow;
        let movePosition = categoriesToScroll * categoryWidth;

        categories.forEach(item => {
            item.style.minWidth = `${categoryWidth}px`;
            item.style.maxWidth = `${categoryWidth}px`;
        })

        prev.addEventListener('click', showPrevCategory);
        next.addEventListener('click', showNextCategory);

    function showNextCategory() {
        let categoryLeft = categoriesCount - (Math.abs(position) + categoriesToShow * categoryWidth) / categoryWidth;

        position -= categoryLeft >= categoriesToScroll ? movePosition : categoryLeft * categoryWidth;

        setPosition();
        showNextNumOfCategory();
    };

    function showPrevCategory() {
        let categoryLeft = Math.abs(position) / categoryWidth;

        position += categoryLeft >= categoriesToScroll ? movePosition : categoryLeft * categoryWidth;

        setPosition();
        showPrevNumOfCategory();
    };

    function setPosition() {
        wrapper.style.transform = `translateX(${position}px)`;
        wrapper.style.transition = `transform 1s`;
    };

    let i = 2;

    function showNextNumOfCategory() {
        i++;
        if (i === 2 || i === 3 || i === 4 || i === 5) dots[i].classList.add('active');
        if (i >= 6) i = 5;
    };

    function showPrevNumOfCategory() {
        i--;
        if (i === 6) dots[i-1].classList.remove('active');
        if (i === 2 || i === 3 || i === 4 || i === 5) dots[i+1].classList.remove('active');
        if (i <= 1) i = 2;
    };
    };

    if (document.documentElement.clientWidth <= 900 && document.documentElement.clientWidth > 600) {
        dots[1].classList.add('active');

        let position = 0;
        let categoriesToShow = 2;
        let categoriesToScroll = 1;

        const categoriesCount = categories.length;
        let categoryWidth = wrapper.clientWidth / categoriesToShow;
        let movePosition = categoriesToScroll * categoryWidth;

        categories.forEach(item => {
            item.style.minWidth = `${categoryWidth}px`;
            item.style.maxWidth = `${categoryWidth}px`;
        })

        prev.addEventListener('click', showPrevCategory);
        next.addEventListener('click', showNextCategory);

    function showNextCategory() {
        let categoryLeft = categoriesCount - (Math.abs(position) + categoriesToShow * categoryWidth) / categoryWidth;

        position -= categoryLeft >= categoriesToScroll ? movePosition : categoryLeft * categoryWidth;

        setPosition();
        showNextNumOfCategory();
    };

    function showPrevCategory() {
        let categoryLeft = Math.abs(position) / categoryWidth;

        position += categoryLeft >= categoriesToScroll ? movePosition : categoryLeft * categoryWidth;

        setPosition();
        showPrevNumOfCategory();
    };

    function setPosition() {
        wrapper.style.transform = `translateX(${position}px)`;
        wrapper.style.transition = `transform 1s`;
    };

    let i = 1;

    function showNextNumOfCategory() {
        i++;
        if (i === 1 || i === 2 || i === 3 || i === 4 || i === 5) dots[i].classList.add('active');
        if (i >= 6) i = 5;
    };

    function showPrevNumOfCategory() {
        i--;
        if (i === 6) dots[i-1].classList.remove('active');
        if (i === 1 || i === 2 || i === 3 || i === 4 || i === 5) dots[i+1].classList.remove('active');
        if (i <= 0) i = 1;
    };
    };

    if (document.documentElement.clientWidth <= 600) {

        let position = 0;
        let categoriesToShow = 1;
        let categoriesToScroll = 1;

        const categoriesCount = categories.length;
        let categoryWidth = wrapper.clientWidth / categoriesToShow;
        let movePosition = categoriesToScroll * categoryWidth;

        categories.forEach(item => {
            item.style.minWidth = `${categoryWidth}px`;
            item.style.maxWidth = `${categoryWidth}px`;
        })

        prev.addEventListener('click', showPrevCategory);
        next.addEventListener('click', showNextCategory);

    function showNextCategory() {
        let categoryLeft = categoriesCount - (Math.abs(position) + categoriesToShow * categoryWidth) / categoryWidth;
        position -= categoryLeft >= categoriesToScroll ? movePosition : categoryLeft * categoryWidth;
        setPosition();
        showNextNumOfCategory();
    };

    function showPrevCategory() {
        let categoryLeft = Math.abs(position) / categoryWidth;
        position += categoryLeft >= categoriesToScroll ? movePosition : categoryLeft * categoryWidth;
        setPosition();
        showPrevNumOfCategory();
    };

    function setPosition() {
        wrapper.style.transform = `translateX(${position}px)`;
        wrapper.style.transition = `transform 1s`;
    };

    let i = 0;

    function showNextNumOfCategory() {
        i++;
        if (i === 0 || i === 1 || i === 2 || i === 3 || i === 4 || i === 5) dots[i].classList.add('active');
        if (i >= 6) i = 5;
    };

    function showPrevNumOfCategory() {
        i--;
        if (i === 6) dots[i-1].classList.remove('active');
        if (i === 0 || i === 1 || i === 2 || i === 3 || i === 4 || i === 5) dots[i+1].classList.remove('active');
        if (i < 0) i = 0;
    };
    };
}
showCategory();

// tisch reservierung
const bookButton = document.querySelector('#btn-table');
const bookingMessage = document.querySelector('#booking-message');

bookButton.addEventListener('click', () => {
    const persons = document.querySelector('#persons').value;
    const date = document.querySelector('#booking-date').value;
    const time = document.querySelector('#booking-time').value;

    if (!persons || !date || !time) {
        bookingMessage.textContent = 'Bitte alle Felder ausfüllen.';
        bookingMessage.style.color = '#a83232';
        return;
    }

    const formattedDate = new Date(date).toLocaleDateString('de-DE');
    bookingMessage.textContent = `Vielen Dank! Ihr Tisch für ${persons} Person${persons > 1 ? 'en' : ''} am ${formattedDate} um ${time} Uhr wurde reserviert.`;
    bookingMessage.style.color = '#6e773d';

    document.querySelector('#persons').value = '';
    document.querySelector('#booking-date').value = '';
    document.querySelector('#booking-time').value = '';
});