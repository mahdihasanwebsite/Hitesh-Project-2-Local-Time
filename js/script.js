let main = document.querySelector('.main')



setInterval(()=> {
    let date = new Date()
    main.innerHTML = date.toLocaleTimeString()

},50)