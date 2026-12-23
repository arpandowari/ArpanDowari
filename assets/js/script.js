$(function () {    
// Navigation 
    $('.site-navigation').affix({
      offset: {
        top: $('.hero').height()
            }
    });

    var $window = $(window);
    function checkWidth() {
        var windowsize = $window.width();
        if (windowsize < 768) {
            $('.nav a').on('click', function(){
                $('.navbar-toggle').click() //bootstrap 3.x by Richard
            });
        }
    }
    // Execute on load
    checkWidth();
    // Bind event listener
    $(window).resize(checkWidth);

// Highlight the top nav as scrolling occurs
    $('body').scrollspy({
        target: '.site-header',
        offset: 10
    });

//jQuery for page scrolling feature - requires jQuery Easing plugin
    $(document).on('click', '.page-scroll a', function(event) {
        var $anchor = $(this);
        $('html, body').stop().animate({
            scrollTop: $($anchor.attr('href')).offset().top
        }, 1000, 'easeInOutExpo');
        event.preventDefault();
    });

//Counters 
    if ($(".counter-start").length>0) {
        $(".counter-start").each(function() {
            var stat_item = $(this),
            offset = stat_item.offset().top;
            $(window).scroll(function() {
                if($(window).scrollTop() > (offset - 1000) && !(stat_item.hasClass('counting'))) {
                    stat_item.addClass('counting');
                    stat_item.countTo();
                }
            });
        });
    };


// Progress bar 
    var $section = $('.section-skills');
    function loadDaBars() {
        $('.progress .progress-bar').progressbar({
            transition_delay: 500,
            display_text: 'center'
        });
    }
    
    $(document).bind('scroll', function(ev) {
        var scrollOffset = $(document).scrollTop();
        var containerOffset = $section.offset().top - window.innerHeight;
        if (scrollOffset > containerOffset) {
            loadDaBars();
            // unbind event not to load scrolsl again
            $(document).unbind('scroll');
        }
    });

//Team Carousel
    $('#services-carousel').carousel({ interval: false });

    // Carousel touch support
    if($(".carousel-inner").length) {
        $(".carousel-inner").swipe({
            //Generic swipe handler for all directions
            swipeLeft: function (event, direction, distance, duration, fingerCount) {
                $(this).parent().carousel('next');
            },
            swipeRight: function () {
                $(this).parent().carousel('prev');
            },
            //Default is 75px, set to 0 for demo so any distance triggers swipe
            threshold: 50
        });
    }

// Slick.js   
    $('.review-carousel').slick({
        nextArrow: '<button class="slick rectangle slick-next"><i class="fa fa-angle-right" aria-hidden="true"></button>',
        prevArrow: '<button class="slick rectangle slick-prev"><i class="fa fa-angle-left" aria-hidden="true"></button>'
    });

    $('.clients-carousel').slick({
        arrows: false,
        slidesToShow: 5,
        responsive: [ {
            breakpoint : 992,
            settings: {
                slidesToShow: 2
            }
        },
        {
            breakpoint : 480,
            settings: {
                slidesToShow: 1
            }
      }]
    });

// Project gallery: native layout and accessible category filters.
    var projectGrid = document.querySelector('#grid.project-grid');
    if (projectGrid) {
      var projectFilters = document.querySelectorAll('#works .project-filter');
      var projectCards = projectGrid.querySelectorAll('.project-card');
      var projectStatus = document.getElementById('project-filter-status');
      function filterProjects(group) {
        var count = 0;
        projectCards.forEach(function(card) {
          var visible = group === 'all' || card.getAttribute('data-group') === group;
          card.hidden = !visible;
          if (visible) count++;
        });
        projectFilters.forEach(function(button) {
          var active = button.getAttribute('data-group') === group;
          button.classList.toggle('active', active);
          button.setAttribute('aria-pressed', String(active));
        });
        if (projectStatus) projectStatus.textContent = count + (count === 1 ? ' project shown' : ' projects shown');
      }
      projectFilters.forEach(function(button) {
        button.addEventListener('click', function() {
          filterProjects(button.getAttribute('data-group'));
        });
      });
      filterProjects('all');
    }
}());


var typed = new Typed(".typing", {
    strings: ["Web Developer", "Web Developer at InfoSky Solutions", "PHP & Laravel Developer", "Backend & API Engineer", "MySQL Database Specialist"],
    typeSpeed: 60,
    BackSpeed: 60,
    loop: true
});
var typed= new Typed(".wp_typing",{
    strings:["WhatsappMe","WhatsappMe","WhatsappMe","WhatsappMe","WhatsappMe"],
    typeSpeed:120,
    BackSpeed:100,
    loop:true
    
     
})
let timeout;
const wp = document.querySelector('.hiden');

window.addEventListener('scroll', () => {
    wp.style.opacity = '0'; // Hide on scroll

    clearTimeout(timeout);
    timeout = setTimeout(() => {
        wp.style.opacity = '1'; // Show after scroll stops
    }, 1000); // Adjust delay as needed
});

document.addEventListener("contextmenu", function(event) {
    event.preventDefault();
    alert("Right-click is disabled on this page!");
});