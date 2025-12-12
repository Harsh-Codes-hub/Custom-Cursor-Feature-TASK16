const mainEl = document.querySelector("main");
const cursor = document.querySelector(".cursor");

mainEl.addEventListener('mousemove', function (e) {
    Object.assign(cursor.style, {
        opacity: 1,
        left: `${e.x - 25}px`,
        top : `${e.y - 25}px`,
    })
})