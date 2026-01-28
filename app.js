const element=React.createElement("h1",{id:"first",className:"Rahul",style:{backgroundColor:"blue",fontSize:"30px",color:"pink"}},"Hello Coder Army"); 
const element2=React.createElement("h2",{id:"second",className:"Rahul",style:{backgroundColor:"black",fontSize:"30px",color:"pink"}},"Maja aa gya mujhe"); 
const div1=React.createElement('div',{},[element,element2]);

// ReactDOM.render(element,document.getElementById('root'));
const Reactroot=ReactDOM.createRoot(document.getElementById('root'));

//React root container 

// Reactroot.render(element);//previous data hatao naya data rakhdo
// Reactroot.render(element2);
Reactroot.render(div1);
//div create kro and h1 and h2 tag sath rakho to print both element1 and element2 together


 
 //JXS
 //used to convert html code into react elements
//  <div>
//    <div>
//        <h1>
//            <p>aur bhai kaisa hai</p>
//        </h1>
//    </div>
// </div>