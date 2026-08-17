function add(x,y){
    return x+y;
}
console.log("results:",add(3,2));
if(typeof module!=='undefined'){
    module.exports=add;
}
function greet(name,name1){
    return "Hello "  + name + " " + name1;
}
console.log("results:", greet("Dani", "Sri"));
if(typeof module!=="undefined"){  
    module.exports=greet;
}