    $(document).ready(function(){
      $('.slider').slick({
        dots: true,          // navigation dots
        infinite: true,      // infinite loop
        speed: 500,          // transition speed
        slidesToShow: 1,     // one image at a time
        autoplay: true,      // auto play
        autoplaySpeed: 2000, // 2 sec interval
        arrows: true         // prev/next arrows
      });
    });