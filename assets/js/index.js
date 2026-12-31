//  Write your JavaScript code here

// Theme Toggle Button  

var theme = document.querySelector('html')
var toggle = document.getElementById('theme-toggle-button')

toggle.addEventListener( 'click' , function () {
    theme.classList.toggle('dark')
})


// Scroll to Top Button

var toTop = document.getElementById('scroll-to-top')

window.addEventListener('scroll', function (){
    
    if (window.scrollY  > 100 ){
        toTop.classList.remove('invisible')
        toTop.classList.remove('opacity-0') 

      

    }else{
        toTop.classList.add('invisible')
        toTop.classList.add('opacity-0')
    }
    
})

toTop.addEventListener("click" , function(){
            window.scroll({
            top: 0,
            behavior: 'smooth'
            })
})

// Active link tracking

var sections = document.querySelectorAll('section')
var navbarLinks = document.querySelectorAll('.nav-links a')

window.addEventListener('scroll' , function(e){
    
var myPosition = window.scrollY + 88;

for  (var i = 0 ; i < navbarLinks.length ; i ++ ){
    var navbarLink = navbarLinks[i];
    var section = document.getElementById(navbarLink.getAttribute('href').replace('#',''));
    var sectionStart = section.offsetTop;
    var sectionEnd = sectionStart + section.offsetHeight;

    if (myPosition >= sectionStart && myPosition < sectionEnd) {
        if(`#${section.id}`== navbarLink.getAttribute('href')){
             navbarLink.classList.add('active');
        }
    } else {
        navbarLink.classList.remove('active');
    }
}  
})



//  Portfolio: Navs & Tabs

var taps = document.getElementById('portfolio-filters')
var tapsLinks = document.querySelectorAll('.portfolio-filter')
var portfolioItems = document.querySelectorAll('.portfolio-item')


taps.addEventListener('click', function (e) {

    if (!e.target.classList.contains('portfolio-filter')) {
        return
    }

    var dataFilter = e.target.getAttribute('data-filter')

    for (var i = 0; i < portfolioItems.length; i++) {
        var portfolioItem = portfolioItems[i]
        var categoryFilter = portfolioItem.getAttribute('data-category')

        if (dataFilter == 'all') {
            portfolioItem.classList.remove('hidden')
        } else if (dataFilter == categoryFilter) {
            portfolioItem.classList.remove('hidden')
        } else {
            portfolioItem.classList.add('hidden')
        }
    }

    for (var j = 0; j < tapsLinks.length; j++) {
        tapsLinks[j].setAttribute('aria-pressed', 'false')
        tapsLinks[j].classList.remove('active')
    }

    e.target.setAttribute('aria-pressed', 'true')
    e.target.classList.add('active')

})

// Testimonials Card

var carousel = document.getElementById('testimonials-carousel')
var cards = document.querySelectorAll('.testimonial-card')
var nextBtn = document.getElementById('next-testimonial')
var prevBtn = document.getElementById('prev-testimonial')
var indicator = document.querySelectorAll('.carousel-indicator')
var index = 0
var cNumb = cards.length


function visibleCards() {
    if (window.innerWidth <= 637) {
        return 1
    } else if (window.innerWidth <= 1024) {
        return 2
    } else {
        return 3
    }
}


function getLastIndex() {
    return cNumb - visibleCards()
}


function moveCarousel() {
    var cardWidth = cards[0].offsetWidth
    var moveX = cardWidth * index

   carousel.style.transform = `translateX(${moveX}px)`


   indicatorUpdate()
}


nextBtn.addEventListener('click', function () {
    var lastIndex = getLastIndex() 
    index += 1
    if (index > lastIndex) {
        index = 0 
    }
    moveCarousel()
})



prevBtn.addEventListener('click', function () {
    var lastIndex = getLastIndex() 
    index -= 1
    if (index < 0) {
        index = lastIndex 
    }
    moveCarousel()
})


window.addEventListener('resize', function () {
    var lastIndex = getLastIndex()
    if (index > lastIndex) {
        index = lastIndex 
    }
    moveCarousel() 
})

for (var i = 0; i < indicator.length; i++) {
    indicator[i].addEventListener('click', function () {
        index = Number(this.dataset.index)
        moveCarousel()
    })
} 

function indicatorUpdate(){
    for (var i = 0; i < indicator.length; i++) {
    if (i === index) {
        indicator[i].classList.add('bg-accent', 'scale-125')
        indicator[i].classList.remove('bg-slate-400', 'dark:bg-slate-600')
        indicator[i].setAttribute('aria-selected', 'true')
    } else {
        indicator[i].classList.remove('bg-accent', 'scale-125')
        indicator[i].classList.add('bg-slate-400', 'dark:bg-slate-600')
        indicator[i].setAttribute('aria-selected', 'false')
    }
}
}
    

//Settings Toggle Button

var settingsBtn = document.getElementById('settings-toggle')
var sideBar= document.getElementById('settings-sidebar')
var sideClose = document.getElementById('close-settings')

settingsBtn.addEventListener('click' , function(){
    sideBar.setAttribute('aria-hidden', 'false')
    sideBar.classList.remove('translate-x-full')
})
sideClose.addEventListener('click' , function(){
    sideBar.setAttribute('aria-hidden', 'true')
    sideBar.classList.add('translate-x-full')
})

// Settings Sidebar


var themes = [
    { name: 'Purple Blue',  primary: '#6366f1', secondary: '#8b5cf6', accent: '#a855f7' },
    { name: 'Pink Orange',  primary: '#ec4899', secondary: '#f97316', accent: '#fb923c' },
    { name: 'Green Emerald',primary: '#10b981', secondary: '#059669', accent: '#34d399' },
    { name: 'Blue Cyan',    primary: '#3b82f6', secondary: '#06b6d4', accent: '#22d3ee' },
    { name: 'Red Rose',     primary: '#ef4444', secondary: '#f43f5e', accent: '#fb7185' },
    { name: 'Amber Orange', primary: '#f59e0b', secondary: '#ea580c', accent: '#fbbf24' }
]

var grid = document.getElementById('theme-colors-grid')

for (var i = 0; i < themes.length; i++) {
    var btn = document.createElement('button')

    btn.classList.add('w-10', 'h-10', 'rounded-full', 'cursor-pointer', 'transition-all', 'duration-300', 'hover:scale-125')
    btn.style.backgroundColor = themes[i].primary
    btn.setAttribute('data-primary', themes[i].primary)
    btn.setAttribute('data-secondary', themes[i].secondary)
    btn.setAttribute('data-accent', themes[i].accent)
    btn.setAttribute('aria-label', themes[i].name)

    btn.addEventListener('click', function () {

        var prev = document.querySelector('#theme-colors-grid .selected')
        if (prev) {
            prev.classList.remove('selected')
            prev.style.outline = 'none'
        }

        this.classList.add('selected')
        this.style.outline = '2px solid ' + this.dataset.primary
        this.style.outlineOffset = '3px'

        var root = document.documentElement.style
        root.setProperty('--color-primary', this.dataset.primary)
        root.setProperty('--color-secondary', this.dataset.secondary)
        root.setProperty('--color-accent', this.dataset.accent)
    })

    grid.appendChild(btn)
}

grid.children[0].classList.add('selected')
grid.children[0].style.outline = '2px solid ' + themes[0].primary
grid.children[0].style.outlineOffset = '3px'

// fonts 

var fontsOpt = document.querySelectorAll('.font-option ')


for (var i = 0; i < fontsOpt.length; i++) {
    fontsOpt[i].addEventListener('click', function () {
        var current = document.querySelector('.font-option.active')
        if (current) {
            current.classList.remove('active')
        }
        this.classList.add('active')
        document.body.style.fontFamily = this.dataset.font + ', sans-serif'
    })
}

function applyDefaults() {
    var defFont = document.querySelector('.font-option[aria-checked="true"]')
    var defColor = themes[0]

    var allFonts = document.querySelectorAll('.font-option')
    for (var i = 0; i < allFonts.length; i++) {
        allFonts[i].classList.remove('active')
    }
    defFont.classList.add('active')
    document.body.style.fontFamily = defFont.dataset.font + ', sans-serif'

    var root = document.documentElement.style
    root.setProperty('--color-primary', defColor.primary)
    root.setProperty('--color-secondary', defColor.secondary)
    root.setProperty('--color-accent', defColor.accent)

    var buttons = document.querySelectorAll('#theme-colors-grid button')
    for (var j = 0; j < buttons.length; j++) {
        buttons[j].classList.remove('selected')
        buttons[j].style.outline = 'none'
    }

    var firstBtn = buttons[0]
    firstBtn.classList.add('selected')
    firstBtn.style.outline = '2px solid ' + defColor.primary
    firstBtn.style.outlineOffset = '3px'
}




var resetBtn = document.getElementById('reset-settings')

resetBtn.addEventListener('click', function () {
    applyDefaults()
})






applyDefaults()




