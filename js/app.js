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
    });



















});