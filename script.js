let employee = [
  {id:1, name:"john", age:"18", profession:"developer"},
  {id:2, name:"jack", age:"20", profession:"developer"},
  {id:3, name:"karen", age:"19", profession:"admin"}
];

function PrintDeveloperbyMap() {

    employee.map((emp) => {
        if(emp.profession == "developer") {
            console.log(emp);
        }
    });

}

function PrintDeveloperbyForEach() {

    employee.forEach((emp) => {
        if(emp.profession == "developer") {
            console.log(emp);
        }
    });

}

function addData() {

    employee.push({
        id:4,
        name:"susan",
        age:"20",
        profession:"intern"
    });

    console.log(employee);

}

function removeAdmin() {

    employee = employee.filter((emp) => {
        return emp.profession != "admin";
    });

    console.log(employee);

}

function ConcatenateArray() {

    let employee2 = [
        {id:5, name:"tom", age:"21", profession:"tester"},
        {id:6, name:"harry", age:"22", profession:"manager"},
        {id:7, name:"sam", age:"23", profession:"designer"}
    ];

    let result = employee.concat(employee2);

    console.log(result);

}

PrintDeveloperbyMap();
PrintDeveloperbyForEach();
addData();
removeAdmin();
ConcatenateArray();