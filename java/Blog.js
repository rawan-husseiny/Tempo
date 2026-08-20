window.addEventListener('scroll', function () {

    var arrow = document.getElementById('arrow');
    var nav = document.getElementById('navbar');
    if (window.scrollY > 100) {
        nav.classList.add('navscroll');
        nav.classList.remove('navOrig');
        arrow.classList.add('opacity');
        arrow.classList.remove('non-opacity');

    }
    

    else {
        nav.classList.remove('navscroll');
        nav.classList.add('navOrig');
        arrow.classList.remove('opacity');
        arrow.classList.add('non-opacity');

    }
})
