    $(function(){
      // Datepicker with customization
      $("#myDatepicker").datepicker({
        dateFormat: "dd-mm-yy",
        minDate: 0, // cannot select past dates
        showAnim: "slideDown" // animation effect
      }).addClass("custom-datepicker");

      // Autocomplete data
      var availableTags = [
        "Apple", "Banana", "Cherry", "Mango", "Orange", 
        "Pineapple", "Strawberry", "Watermelon"
      ];

      // Autocomplete with customization
      $("#myAutocomplete").autocomplete({
        source: availableTags,
        minLength: 1
      }).addClass("custom-autocomplete");
    });
