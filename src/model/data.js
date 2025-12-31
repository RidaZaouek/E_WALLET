    const users=[
    {
        name:"RIDA",
        email:"rida@gmail.com",
        password:"1234",
        balance:12000,
        transactions:[
            {
                type:"debit",
                amount:200,
                date:"2025-01-12",
                description:"Restaurant"
            },
            {
                type:"debit",
                amount:250,
                date:"2025-02-10",
                description:"Restaurant"
            }
        ]
    } ,
    {
        name:"WALID",
        email:"walid@gmail.com",
        password:"4590",
        balance:19000,
        transactions:[
            {
                type:"depit",
                amount:500,
                date:"2025-08-08",
                description:"Achat en ligne"
            },
            {
                type:"credit",
                amount:705,
                date:"2020-09-08",
                description:"Achat en ligne"
            }

        ]
    } 

    ];
    function finduser(email,password){
        let user=null;
        user=users.find((u)=>u.email===email && u.password===password);
        return user;
    }
    function finduserbymail(email){
    const users = JSON.parse(localStorage.getItem("users")) || [];//recupere tableau depuis local storage qui est  update pas comme le tableau statique au dessus 
        const user = users.find(u => u.email === email);
        return user; 
    }
    export{finduser, finduserbymail };
