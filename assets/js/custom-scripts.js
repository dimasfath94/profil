(function($) {
  "use strict";
  
    $.fn.andSelf = function() {
      return this.addBack.apply(this, arguments);
    }
  
      /* Loader Code Start */
      $(window).on("load", function() { 
          $(".section-loader").fadeOut("slow");
          
          var $container = $('.portfolioContainer');
          $container.isotope({
              filter: '*',
              animationOptions: {
                  queue: true
              }
          });
       
          $('.portfolio-nav li').click(function(){
              $('.portfolio-nav .current').removeClass('current');
              $(this).addClass('current');
       
              var selector = $(this).attr('data-filter');
              $container.isotope({
                  filter: selector,
                  animationOptions: {
                      queue: true
                  }
               });
               return false;
          });
        });
      /* Loader Code End */
  
   
    /*
    |====================
    | Mobile NAv trigger
    |=====================
    */
    
    var navToggle = document.querySelector('.navbar-toggler');
    var navOverlay = document.querySelector('#mh-header .overlay');
    var navMenu = document.querySelector('#navbarSupportedContent');
    var header = document.querySelector('#mh-header');
    var navLinks = navMenu ? Array.prototype.slice.call(navMenu.querySelectorAll('a[href^="#"]')) : [];
    var mobileNav = window.matchMedia('(max-width: 991px)');
    var navUpdateScheduled = false;

    function setMobileNavOpen(isOpen) {
      if (!navToggle || !navMenu || !navOverlay) return;

      navToggle.classList.toggle('active', isOpen);
      navMenu.classList.toggle('active', isOpen);
      navOverlay.classList.toggle('active', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
      document.body.classList.toggle('menu-open', isOpen);
    }

    function setCurrentNavLink(currentLink) {
      navLinks.forEach(function (link) {
        var isCurrent = link === currentLink;
        link.parentElement.classList.toggle('active', isCurrent);
        if (isCurrent) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    function updateCurrentNavLink() {
      if (!navLinks.length) return;

      var marker = window.scrollY + (header ? header.offsetHeight : 0) + Math.min(window.innerHeight * 0.25, 180);
      var currentLink = navLinks[0];

      navLinks.forEach(function (link) {
        var target = document.getElementById(link.getAttribute('href').slice(1));
        if (target && target.offsetTop <= marker) currentLink = link;
      });

      setCurrentNavLink(currentLink);
    }

    function scheduleNavUpdate() {
      if (navUpdateScheduled) return;

      navUpdateScheduled = true;
      window.requestAnimationFrame(function () {
        navUpdateScheduled = false;
        updateCurrentNavLink();
      });
    }

    if (navToggle && navMenu && navOverlay) {
      navToggle.addEventListener('click', function () {
        setMobileNavOpen(!navMenu.classList.contains('active'));
      });

      navOverlay.addEventListener('click', function () {
        setMobileNavOpen(false);
      });

      navMenu.addEventListener('click', function (event) {
        var link = event.target.closest('a');
        if (!link) return;

        if (mobileNav.matches) setMobileNavOpen(false);

        var href = link.getAttribute('href');
        if (!href || href.charAt(0) !== '#') return;

        var target = document.getElementById(href.slice(1));
        if (!target) return;

        event.preventDefault();
        var headerOffset = header ? header.offsetHeight : 0;
        var targetTop = target.getBoundingClientRect().top + window.scrollY - headerOffset - 8;
        window.scrollTo({ top: Math.max(0, targetTop), behavior: 'auto' });

        target.classList.remove('nav-arrive');
        void target.offsetWidth;
        target.classList.add('nav-arrive');
        window.setTimeout(function () {
          target.classList.remove('nav-arrive');
        }, 500);
        setCurrentNavLink(link);
      });

      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && navMenu.classList.contains('active')) {
          setMobileNavOpen(false);
          navToggle.focus();
        }
      });

      window.addEventListener('resize', function () {
        if (!mobileNav.matches) setMobileNavOpen(false);
        updateCurrentNavLink();
      });

      window.addEventListener('scroll', scheduleNavUpdate, { passive: true });
      updateCurrentNavLink();
    }
    
    /*
    |=================
    | fancybox
    |================
    */
 
      $("[data-fancybox]").fancybox({});
      
      
    /*
    |===============
    | WOW ANIMATION
    |==================
    */
    	var wow = new WOW({
          mobile: false  // trigger animations on mobile devices (default is true)
      });
      wow.init();
      
      
    /*
    |=================
    | AOS
    |================
    */      
      
      //AOS.init();
  
    /*
    | ==========================
    | NAV FIXED ON SCROLL
    | ==========================
    */
    $(window).on('scroll', function() {
        var scroll = $(window).scrollTop();
        if (scroll >= 50) {
            $(".nav-scroll").addClass("nav-strict");
        } else {
            $(".nav-scroll").removeClass("nav-strict");
        }
    });
    

    /*
    |=================
    | Progress bar
    |================
    */   
    $(".determinate").each(function(){
      var width = $(this).text();
      $(this).css("width", width)
        .empty()
        .append('<i class="fa fa-circle"></i>');                
    });
    
    /*
    |=================
    | Portfolio mixin
    |================
    */   
    $('#portfolio-item').mixItUp();
    
    /*
    |=================
    | Client review
    |================
    */   
     $('#mh-client-review').owlCarousel({
        loop: false,
        responsiveClass: true,
        nav: true,
        autoplay: false,
        smartSpeed: 450,
        stopOnHover : true,
        animateIn: 'slideInRight',
        animateOut: 'slideOutLeft',
        autoplayHoverPause: true,
        responsive: {
          0: {
            items: 1,
          },
          768: {
            items: 2,
          },
          1170: {
            items: 3,
          }
        }
    });  
    
    /*
    |=================
    | Project review slide
    |================
    */   
    $('.mh-project-testimonial').owlCarousel({
        loop: true,
        responsiveClass: true,
        nav: false,
        dots: false,
        autoplay: true,
        smartSpeed: 450,
        stopOnHover : true,
        animateIn: 'slideInRight',
        animateOut: 'slideOutLeft',
        autoplayHoverPause: true,
        pagination: false,
        responsive: {
          0: {
            items: 1,
          },
          768: {
            items: 1,
          },
          1170: {
            items: 1,
          }
        }
    });     
    
    /*
    |=================
    | Single Project review
    |================
    */   
    $('#single-project').owlCarousel({
        loop: false,
        responsiveClass: true,
        nav: false,
        dots: true,
        autoplay: false,
        smartSpeed: 450,
        stopOnHover : true,
        animateIn: 'slideInRight',
        animateOut: 'slideOutLeft',
        autoplayHoverPause: true,
        pagination: false,
        responsive: {
          0: {
            items: 1,
          },
          768: {
            items: 1,
          },
          1170: {
            items: 1,
          }
        }
    });    
    
    /*
    |=================
    | Project review slide
    |================
    */   
    $('.mh-single-project-slide-by-side').owlCarousel({
        loop: false,
        responsiveClass: true,
        nav: true,
        navText: ["<i class='fa fa-angle-left'></i>", "<i class='fa fa-angle-right'></i>"],
        dots: false,
        autoplay: false,
        smartSpeed: 450,
        stopOnHover : true,
        animateIn: 'slideInRight',
        animateOut: 'slideOutLeft',
        autoplayHoverPause: true,
        pagination: false,
        responsive: {
          0: {
            items: 1,
          },
          768: {
            items: 1,
          },
          1170: {
            items: 1,
          }
        }
    });     
    
    /*
    |=================
    | Single client review
    |================
    */   
    $('#mh-single-client-review').owlCarousel({
        loop: false,
        responsiveClass: true,
        nav: true,
        autoplay: false,
        smartSpeed: 450,
        stopOnHover : true,
        animateIn: 'slideInRight',
        animateOut: 'slideOutLeft',
        autoplayHoverPause: true,
        responsive: {
          0: {
            items: 1,
          },
          768: {
            items: 1,
          },
          1170: {
            items: 1,
          }
        }
    });   
    
    /*
    |=================
    | Clint review slide
    |================
    */   
    $('#mh-2-client-review').owlCarousel({
        loop: false,
        responsiveClass: true,
        nav: true,
        autoplay: false,
        smartSpeed: 450,
        stopOnHover : true,
        animateIn: 'slideInRight',
        animateOut: 'slideOutLeft',
        autoplayHoverPause: true,
        responsive: {
          0: {
            items: 1,
          },
          768: {
            items: 2,
          },
          1170: {
            items: 2,
          }
        }
    });
    
    
    // Smooth Scroll
        // $(function() {
        //   $('a[href*=#]:not([href=#])').click(function() {
        //     if (location.pathname.replace(/^\//,'') == this.pathname.replace(/^\//,'') && location.hostname == this.hostname) {
        //       var target = $(this.hash);
        //       target = target.length ? target : $('[name=' + this.hash.slice(1) +']');
        //       if (target.length) {
        //         $('html,body').animate({
        //           scrollTop: target.offset().top
        //         }, 600);
        //         return false;
        //       }
        //     }
        //   });
        // });
        
        
        
    /*
    |=================
    | CONTACT FORM
    |=================
    */
        
      $("#contactForm").validator().on("submit", function (event) {
          if (event.isDefaultPrevented()) {
            // handle the invalid form...
            formError();
            submitMSG(false, "Did you fill in the form properly?");
          } else {
            // everything looks good!
            event.preventDefault();
            submitForm();
          }
       });
    
        function submitForm(){
          var name = $("#name").val();
          var email = $("#email").val();
          var message = $("#message").val();
          $.ajax({
              type: "POST",
              url: "process.php",
              data: "name=" + name + "&email=" + email + "&message=" + message,
              success : function(text){
                  if (text == "success"){
                      formSuccess();
                    } else {
                      formError();
                      submitMSG(false,text);
                    }
                }
            });
        }
        function formSuccess(){
            $("#contactForm")[0].reset();
            submitMSG(true, "Message Sent!")
        }
    	  function formError(){   
    	    $("#contactForm").removeClass().addClass('shake animated').one('webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend', function(){
    	        $(this).removeClass();
    	    });
    	  }
        function submitMSG(valid, msg){
          if(valid){
            var msgClasses = "h3 text-center fadeInUp animated text-success";
          } else {
            var msgClasses = "h3 text-center shake animated text-danger";
          }
          $("#msgSubmit").removeClass().addClass(msgClasses).text(msg);
        }
    

    
}(jQuery));
