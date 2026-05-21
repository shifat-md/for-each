let counter = document.querySelectorAll(".counter")

let speed = 100;
counter.forEach((counters)=>{
    let up = ()=>{
        let number = parseInt(+counters.getAttribute("data-number"));
        let count = parseInt(+counters.innerHTML);
        let increase = Math.trunc(number/speed);
        if (count<number) {
            counters.innerHTML = count+increase;
            setTimeout(up,1)
        }
    } ;
    up()
},)