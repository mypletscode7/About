const words = document.querySelectorAll("#animatedText span");


words.forEach((word, index) => {


    setTimeout(() => {


        word.classList.add("show");


    }, index * 120);


});
