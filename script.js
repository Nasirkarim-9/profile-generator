function createStudent(
    name = "Not Provided",
    age = "Not Provided",
    course = "Not Provided",
    city = "Not Provided"
) {
    return {
        name,
        age,
        course,
        city
    };
}

function generateCard() {

    const student = createStudent(
        document.getElementById("name").value,
        document.getElementById("age").value,
        document.getElementById("course").value,
        document.getElementById("city").value
    );

    const card = `
        <fieldset>
            <legend><strong>Student Profile Card</strong></legend>

            <h2>${student.name}</h2>

            <table border="1" cellpadding="8">
                <tr>
                   <th>Field</th>
                  <th>Information</th>
                </tr>

              <tr>
            <td>Full Name</td>
                    <td>${student.name}</td>
           </tr>

               <tr>
              <td>Age</td>
               <td>${student.age}</td>
            </tr>

                <tr>
         <td>Course</td>
                <td>${student.course}</td>
     </tr>

                <tr>
                <td>City</td>
               <td>${student.city}</td>
                </tr>
            </table>

            <br>

            <p>
                Student <strong>${student.name}</strong> is enrolled in
           <strong>${student.course}</strong> and lives in
                <strong>${student.city}</strong>.
            </p>

        </fieldset>
    `;

    document.getElementById("cardContainer").innerHTML = card;
}