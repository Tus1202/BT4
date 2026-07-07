function changeColor(){

    const boxes = document.querySelectorAll(".box");

    boxes.forEach(function(box, index){

        // index bắt đầu từ 0 nên +1 để thành vị trí thật
        if((index + 1) % 2 == 0){
            box.style.backgroundColor = "red";
            box.style.color = "white";
        }else{
            box.style.backgroundColor = "green";
            box.style.color = "white";
        }

    });

}