        $(document).ready(function(){
            // Click events
            $("#showBtn").click(function(){
                $("#box").show();
            });

            $("#hideBtn").click(function(){
                $("#box").hide();
            });

            // Hover event
            $("#hoverText").hover(
                function(){
                    $(this).text("You're hovering!");
                },
                function(){
                    $(this).text("Hover over this text");
                }
            );
        });
