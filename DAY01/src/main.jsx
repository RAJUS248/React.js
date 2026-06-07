import {createRoot} from "react-dom/client"
import "./index.css"

const root = createRoot(document.getElementById("root"));

root.render(
    <div className="Card">
        <nav>
            <img className = "logo" src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/960px-React-icon.svg.png?_=20220125121207" alt="Logo Not found" />
            <h1 className="heading">Rules of JSX</h1>
        </nav>


        <ul className="listiteams">
            <li>must enclose within one parent</li>
            <li>close the tags properly</li>
            <li>must enclose within one parent</li>
            <li>close the tags properly</li>
            <li>close the tags properly</li>
        </ul>

    </div>
);



// // call or import architect from mumbai or etc
// import {createRoot} from "react-dom/client"
// import "./index.css"

// // Finding the land it is in index.html in that <div> id is present
// // document.getElementById("root")
// // taking arichitect to seeing land
// // createRoot(document.getElementById("root"))

// // store it in variable

// const root = createRoot(document.getElementById("root"));

// // const means that variable not re-utilize

// // Start Building 
// // or rendaring

// // root.render();

// // inside write html but it not html

// let name = "Raj";
// const d = new Date();
// root.render(

//     // only one element is allowed
//     // but use <div> it solves 
//     // parent is <div>
    
//     <div>

//     <h1 className="head">My Name is {name}{12 + 12}</h1>
//     <h1>My Name is {name.toUpperCase()}</h1>
//     <h1>My Name is {name.toLowerCase()}</h1>
//     <h1>Todays date is {d.getUTCDate()}</h1>

//     <h1>Rules of React JS</h1>
    

//     </div> // we use insted of <div> use <> </> als0 and it is called fragmentation
// );



// // import {createRoot} from "react-dom/client"

// // const root = createRoot(document.getElementById("root"));

// // root.render();

// // or it written like this also

// // createRoot(document.getElementById("root")).render();





