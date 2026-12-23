/* Testimonial carousel: native scroll-snap, independent of legacy plugins. */
(function () {
    function initFeedback() {
        var section = document.getElementById('reviews');
        if (!section) return;
        var track = section.querySelector('.feedback-track');
        var controls = section.querySelector('.feedback-controls');
        if (!track || !controls) return;
        var cards = Array.from(track.querySelectorAll('.testimonial-card'));
        var prev = controls.querySelector('[data-feedback-prev]');
        var next = controls.querySelector('[data-feedback-next]');
        var toggle = controls.querySelector('[data-feedback-toggle]');
        var toggleText = toggle.querySelector('[data-feedback-toggle-text]');
        var count = section.querySelector('[data-feedback-count]');
        if (cards.length < 2) return;
        var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
        var paused = motion.matches;
        var hovering = false;
        var timer;
        function updateToggle() {
            toggle.dataset.paused = String(paused);
            toggle.setAttribute('aria-label', paused ? 'Play automatic scrolling' : 'Pause automatic scrolling');
            toggleText.textContent = paused ? 'Play' : 'Pause';
        }
        function visibleCards() {
            var bounds = track.getBoundingClientRect();
            return cards.map(function(card, i) {
                var r = card.getBoundingClientRect();
                var overlap = Math.min(r.right, bounds.right) - Math.max(r.left, bounds.left);
                return overlap >= r.width * 0.5 ? i + 1 : 0;
            }).filter(Boolean);
        }
        function updateCount() {
            var shown = visibleCards();
            if (!shown.length) return;
            count.textContent = shown[0] + (shown.length > 1 ? '–' + shown[shown.length-1] : '') + ' of ' + cards.length;
        }
        function scrollByCard(direction) {
            var limit = track.scrollWidth - track.clientWidth;
            if (limit <= 1) return;
            var style = getComputedStyle(track);
            var step = cards[0].getBoundingClientRect().width + (parseFloat(style.columnGap) || 0);
            var pos = track.scrollLeft;
            var target = direction > 0 && pos >= limit - 2 ? 0 : direction < 0 && pos <= 2 ? limit : Math.max(0, Math.min(limit, pos + direction * step));
            track.scrollTo({left: target, behavior: motion.matches ? 'auto' : 'smooth'});
        }
        function restart() {
            clearInterval(timer);
            if (!paused) timer = setInterval(function () {
                var bounds = section.getBoundingClientRect();
                if (!document.hidden && !hovering && !section.contains(document.activeElement) &&
                    bounds.bottom > 0 && bounds.top < window.innerHeight) scrollByCard(1);
            }, 6500);
        }
        function stop() { paused = true; updateToggle(); restart(); }
        prev.addEventListener('click', function(){ stop(); scrollByCard(-1); });
        next.addEventListener('click', function(){ stop(); scrollByCard(1); });
        toggle.addEventListener('click', function(){ paused = !paused; updateToggle(); restart(); });
        track.addEventListener('keydown', function(event) {
            if(event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); stop(); scrollByCard(event.key === 'ArrowLeft' ? -1 : 1); }
        });
        track.addEventListener('pointerdown', stop, {passive:true});
        track.addEventListener('scroll', updateCount, {passive:true});
        section.addEventListener('mouseenter', function(){ hovering = true; });
        section.addEventListener('mouseleave', function(){ hovering = false; });
        window.addEventListener('resize', updateCount);
        if (motion.addEventListener) motion.addEventListener('change', function(event){ if(event.matches) stop(); });
        controls.hidden = false;
        count.hidden = false;
        updateToggle(); updateCount(); restart();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initFeedback);
    else initFeedback();
}());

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