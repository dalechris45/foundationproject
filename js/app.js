console.log("hay");
(jQuery)($=>{

    // for banner
    window.addEventListener("scroll", function() {
    const title = document.getElementById("title");
    const slogan = document.getElementById("slogan");

    const scrollY = window.scrollY;

    // Parallax effect: title moves slower
    title.style.transform = `translateY(${scrollY * 0.4}px) `;

    // Slogan moves slightly faster
    slogan.style.transform = `translateY(${scrollY * 0.5}px)`;

    // for project cards

    // const projectCards=document.querySelectorAll(".projectcards div > .card");
    // // console.log(projectCards);
    // projectCards.forEach(projectCard=>{
    //     projectCard.style.transform=`translateY(${scrollY*0.2})`;
    // });
    });
    
    // for scroll window text popup effect
    $(window).scroll(function(){
        let getscrollTop = $(this).scrollTop();
        // console.log(getscrollTop);

        // for project heading and slogans
        if(getscrollTop>=107){
            $(".projectcaptions").addClass("actives");
        }else{
            $(".projectcaptions").removeClass("actives");
        }
    });

    
    

});