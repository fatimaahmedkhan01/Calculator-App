var cal = document.getElementById('search');


function char(character){
    var lastChar = cal.value.slice(-1);

    var stop = character + lastChar;
    console.log(stop);
    if(stop == "++" || stop == "--" || stop == "**" || stop == "//" || stop == "+-" || stop == "-+" || stop == "+*" || stop == "*+" || stop == "+/" || stop == "/+" || stop == "-*" || stop == "*-" || stop == "-/" || stop == "/-" || stop == "*/" || stop == "/*"){
        cal.value = cal.value.slice(0,1) + character;
        return;
    }
    if(cal.value == "Math Error"){
        cal.value = "";
    }
    else{
        cal.value+=character;
    }
}

function deleteChar(){
    cal.value = cal.value.slice(0,-1);
}

function clearAll(){
    cal.value = "";
}


function square(){
    if(cal.value == "Math Error"){
        return;
    }
    cal.value = cal.value * cal.value;
}

function equalTo(){
    // var verify = true;

    if(cal.value == "Math Error") return;

    //     for(var i =0; i < cal.value.length; i++){
    //         var check = cal.value.slice(i,i+2);
    //         if(check == "++" || check == "--" || check == "**" || check == "//" || check == "+-" || check == "-+" || check == "+*" || check == "*+" || check == "+/" || check == "/+" || check == "-*" || check == "*-" || check == "-/" || check == "/-" || check == "*/" || check == "/*"){
    //         verify = false; 
    //         break;
    //         }
        // }
    !(1)
        
    if(!(cal.value.slice(-1) == "+" || cal.value.slice(-1) == "-" || cal.value.slice(-1) == "*" || cal.value.slice(-1) == "/")){
        cal.value = eval(cal.value);
    }else{
        cal.value = "Math Error";
    }    
}