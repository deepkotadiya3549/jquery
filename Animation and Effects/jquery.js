    $(document).ready(function () {
      $("#fadeInBtn").click(function () {
        $("#box").fadeIn();
      });

      $("#fadeOutBtn").click(function () {
        $("#box").fadeOut();
      });

      $("#slideDownBtn").click(function () {
        $("#box").slideDown();
      });

      $("#slideUpBtn").click(function () {
        $("#box").slideUp();
      });

      $("#animateBtn").click(function () {
        $("#box").animate({
          left: '250px',
          height: '200px',
          width: '200px'
        }, 1000); 
      });
    });
