 function addMovie () {
        var movieTitle = document.getElementById("inputTitle").value;
        if (movieTitle== ""){
            alert ("Movie title cannot be empty");
            return;
        }

         var movieYear = document.getElementById("inputYear").value;
        if (movieYear== ""){
            alert ("Movie title cannot be empty");
            return;
        }

         var movieActors = document.getElementById("inputActors").value;
        if (movieActors == ""){
            alert ("Movie title cannot be empty");
            return;
        }


         var movieTitle = document.getElementById("inputTitle").value;
        if (movieTitle== ""){
            alert ("Movie title cannot be empty");
            return;
        }

        var li = document.createElement("li");
        li.innerHTML = "<input type='checkbox'> " + movieTitle + ", " + movieYear + ", " + movieActors;
 
       document.getElementById("list").appendChild(li);


            console.log("dodalem film");
        }