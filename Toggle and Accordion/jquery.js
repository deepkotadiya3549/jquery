    $(document).ready(function(){
      $(".accordion-header").click(function(){
        // Close all other contents
        $(".accordion-content").slideUp();

        // Toggle the clicked one
        $(this).next(".accordion-content").stop(true, true).slideToggle();
      });
    });
