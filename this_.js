/*

node js ka global object hai and
in broswer window hai use globalthis to check of any runtime-enviorment



*/
// console.log(globalThis);

/*
now js ki do types hai common js and modern js
common js maine this modlule.exports ko point krta hai 
modern js main this undefined ko 
hm genrelly common js use krte hai

*/
// console.log(this); this is refercing to module.exports

// function sayhi()
// {
//     console.log(this);
// }
// sayhi();
/*
YA DEKHO NORMAL FUNCTION MAINE THIS KO USE KROGE WO BOLEGA KIS OBJECT NA CALL KIYA USKO REFER KRO
LEKIN HMNE WITHOUT OBJECT CALL KIYA TO NO-STRICT MODE NE USE GLOBAL THIS DE DIYA NOW CHECK FOR STRICT MODE
*/
// ya strict maine undefined dega kyu ki wo strict check karege in normal function

// 'use strict'
// function sayhi()
// {
//     console.log(this);
// }
// sayhi();

/*

arrow main this alag act krta hai this apna lexical upper se this leta hai and bs

*/
const obj = {
    name: "Rohit",

    show: function() {
        const arrow = () => {
            console.log(this.name);
        };

        arrow();
    }
};

obj.show();